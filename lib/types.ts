export type TemplateType =
  | "pricing-card"
  | "feature-list"
  | "hero-section"
  | "cta-block"
  | "faq-block"
  | "testimonials"
  | "team-cards"

export type DeviceType = "desktop" | "tablet" | "mobile"
export type BackgroundType = "solid" | "gradient" | "image"
export type ButtonStyle = "primary" | "secondary" | "outline"
export type LayoutType = "vertical" | "horizontal"

export interface ColorStop {
  color: string
  position: number
}

export interface BoxShadow {
  x: number
  y: number
  blur: number
  spread: number
  color: string
  inset: boolean
}

export interface ContentConfig {
  title: string
  description: string
  price?: string
  currency?: string
  period?: string
  showDiscount?: boolean
  discountPercent?: number
  buttonText: string
  buttonStyle: ButtonStyle
  buttonUrl: string
  showBadge: boolean
  badgeText: string
  badgeColor: string
  badgePosition: "top-left" | "top-right"
  imageUrl?: string
}

export interface StyleConfig {
  colorScheme: string
  backgroundColor: string
  textColor: string
  accentColor: string
  buttonColor: string
  fontFamily: string
  fontWeightHeading: number
  fontWeightBody: number
  headingSize: number
  bodySize: number
  borderRadius: number
  borderWidth: number
  borderColor: string
  borderStyle: "solid" | "dashed" | "dotted"
  opacity: number
}

export interface ListItem {
  id: string
  text: string
  icon: string
  iconColor: string
}

export interface ListsConfig {
  items: ListItem[]
  layout: LayoutType
  spacing: number
  alignment: "left" | "center" | "right"
}

export interface BackgroundConfig {
  type: BackgroundType
  solidColor: string
  gradientColors: ColorStop[]
  gradientAngle: number
  gradientType: "linear" | "radial"
  imageUrl?: string
  imagePosition: string
  imageRepeat: string
  imageSize: string
  overlayColor?: string
  overlayOpacity: number
}

export interface SpacingConfig {
  paddingTop: number
  paddingRight: number
  paddingBottom: number
  paddingLeft: number
  marginTop: number
  marginRight: number
  marginBottom: number
  marginLeft: number
}

export interface EffectsConfig {
  boxShadow?: BoxShadow
  hoverScale: number
  hoverRotate: number
  transitionDuration: number
}

export interface BlockConfiguration {
  content: ContentConfig
  style: StyleConfig
  lists: ListsConfig
  background: BackgroundConfig
  spacing: SpacingConfig
  effects: EffectsConfig
}

export interface HistoryEntry {
  id: string
  timestamp: number
  config: BlockConfiguration
  label: string
}

export interface PreviewSettings {
  device: DeviceType
  zoom: number
  showGuides: boolean
}

export interface Template {
  id: TemplateType
  name: string
  description: string
  category: string
  config: BlockConfiguration
}
