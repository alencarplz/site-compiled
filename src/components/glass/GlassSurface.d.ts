import type { CSSProperties, FC, ReactNode } from 'react'

declare const GlassSurface: FC<{
  children?: ReactNode
  width?: number | string
  height?: number | string
  borderRadius?: number
  borderWidth?: number
  brightness?: number
  opacity?: number
  blur?: number
  displace?: number
  backgroundOpacity?: number
  saturation?: number
  distortionScale?: number
  redOffset?: number
  greenOffset?: number
  blueOffset?: number
  refraction?: boolean
  className?: string
  style?: CSSProperties
}>
export default GlassSurface
