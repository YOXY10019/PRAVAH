declare module 'lucide-react' {
  import { FC, SVGProps } from 'react'
  
  export interface IconProps extends SVGProps<SVGSVGElement> {
    size?: number | string
    color?: string
    strokeWidth?: number | string
  }
  
  export const Home: FC<IconProps>
  export const TrendingUp: FC<IconProps>
  export const IndianRupee: FC<IconProps>
  export const MapPin: FC<IconProps>
}
