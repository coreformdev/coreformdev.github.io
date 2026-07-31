"use client"

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react"

// Monochrome pixel effect adapted from React Bits' PixelCard, styled for
// coreform's black & white palette and driven imperatively on hover.

class Pixel {
  width: number
  height: number
  ctx: CanvasRenderingContext2D
  x: number
  y: number
  color: string
  speed: number
  size: number
  sizeStep: number
  minSize: number
  maxSizeInteger: number
  maxSize: number
  delay: number
  counter: number
  counterStep: number
  isIdle: boolean
  isReverse: boolean
  isShimmer: boolean

  constructor(
    canvas: HTMLCanvasElement,
    context: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    speed: number,
    delay: number,
  ) {
    this.width = canvas.width
    this.height = canvas.height
    this.ctx = context
    this.x = x
    this.y = y
    this.color = color
    this.speed = this.getRandomValue(0.1, 0.9) * speed
    this.size = 0
    this.sizeStep = Math.random() * 0.4
    this.minSize = 0.5
    this.maxSizeInteger = 2
    this.maxSize = this.getRandomValue(this.minSize, this.maxSizeInteger)
    this.delay = delay
    this.counter = 0
    this.counterStep = Math.random() * 4 + (this.width + this.height) * 0.01
    this.isIdle = false
    this.isReverse = false
    this.isShimmer = false
  }

  getRandomValue(min: number, max: number) {
    return Math.random() * (max - min) + min
  }

  draw() {
    const centerOffset = this.maxSizeInteger * 0.5 - this.size * 0.5
    this.ctx.fillStyle = this.color
    this.ctx.fillRect(this.x + centerOffset, this.y + centerOffset, this.size, this.size)
  }

  appear() {
    this.isIdle = false
    if (this.counter <= this.delay) {
      this.counter += this.counterStep
      return
    }
    if (this.size >= this.maxSize) {
      this.isShimmer = true
    }
    if (this.isShimmer) {
      this.shimmer()
    } else {
      this.size += this.sizeStep
    }
    this.draw()
  }

  disappear() {
    this.isShimmer = false
    this.counter = 0
    if (this.size <= 0) {
      this.isIdle = true
      return
    } else {
      this.size -= 0.1
    }
    this.draw()
  }

  shimmer() {
    if (this.size >= this.maxSize) {
      this.isReverse = true
    } else if (this.size <= this.minSize) {
      this.isReverse = false
    }
    if (this.isReverse) {
      this.size -= this.speed
    } else {
      this.size += this.speed
    }
  }
}

function getEffectiveSpeed(value: number, reducedMotion: boolean) {
  const min = 0
  const max = 100
  const throttle = 0.001
  if (value <= min || reducedMotion) return min
  if (value >= max) return max * throttle
  return value * throttle
}

// Monochrome greys tuned for the dark background.
const COLORS = "#fafafa,#a3a3a3,#525252"
const GAP = 6
const SPEED = 40

export interface PixelCanvasHandle {
  appear: () => void
  disappear: () => void
}

export const PixelCanvas = forwardRef<PixelCanvasHandle, { className?: string }>(
  function PixelCanvas({ className = "" }, ref) {
    const containerRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const pixelsRef = useRef<Pixel[]>([])
    const animationRef = useRef<number>(0)
    const timePreviousRef = useRef<number>(typeof performance !== "undefined" ? performance.now() : 0)
    const reducedMotionRef = useRef<boolean>(false)

    const initPixels = () => {
      if (!containerRef.current || !canvasRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const width = Math.floor(rect.width)
      const height = Math.floor(rect.height)
      if (width === 0 || height === 0) return
      const ctx = canvasRef.current.getContext("2d")
      if (!ctx) return

      canvasRef.current.width = width
      canvasRef.current.height = height
      canvasRef.current.style.width = `${width}px`
      canvasRef.current.style.height = `${height}px`

      const colorsArray = COLORS.split(",")
      const pxs: Pixel[] = []
      for (let x = 0; x < width; x += GAP) {
        for (let y = 0; y < height; y += GAP) {
          const color = colorsArray[Math.floor(Math.random() * colorsArray.length)]
          const dx = x - width / 2
          const dy = y - height / 2
          const distance = Math.sqrt(dx * dx + dy * dy)
          const delay = reducedMotionRef.current ? 0 : distance
          pxs.push(
            new Pixel(
              canvasRef.current,
              ctx,
              x,
              y,
              color,
              getEffectiveSpeed(SPEED, reducedMotionRef.current),
              delay,
            ),
          )
        }
      }
      pixelsRef.current = pxs
    }

    const doAnimate = (fnName: "appear" | "disappear") => {
      animationRef.current = requestAnimationFrame(() => doAnimate(fnName))
      const timeNow = performance.now()
      const timePassed = timeNow - timePreviousRef.current
      const timeInterval = 1000 / 60
      if (timePassed < timeInterval) return
      timePreviousRef.current = timeNow - (timePassed % timeInterval)

      const ctx = canvasRef.current?.getContext("2d")
      if (!ctx || !canvasRef.current) return
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)

      let allIdle = true
      for (let i = 0; i < pixelsRef.current.length; i++) {
        const pixel = pixelsRef.current[i]
        pixel[fnName]()
        if (!pixel.isIdle) allIdle = false
      }
      if (allIdle) cancelAnimationFrame(animationRef.current)
    }

    const handleAnimation = (name: "appear" | "disappear") => {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = requestAnimationFrame(() => doAnimate(name))
    }

    useImperativeHandle(ref, () => ({
      appear: () => handleAnimation("appear"),
      disappear: () => handleAnimation("disappear"),
    }))

    useEffect(() => {
      reducedMotionRef.current =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      initPixels()
      const observer = new ResizeObserver(() => initPixels())
      if (containerRef.current) observer.observe(containerRef.current)
      return () => {
        observer.disconnect()
        cancelAnimationFrame(animationRef.current)
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
      <div ref={containerRef} className={className} aria-hidden="true">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    )
  },
)
