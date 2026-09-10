import { CSSProperties } from 'react'

// Static on purpose. This used to scramble every string into random glyphs
// and resolve it on mount/update — a "hacker terminal" tic that ran on every
// paragraph, tagline and label site-wide. Kept as a pass-through component
// (same props, same call sites) so nothing else has to change.
type Props = {
  children: string
  duration?: number
  className?: string
  style?: CSSProperties
}

export default function ScrambleText({ children: text, className, style }: Props) {
  return <span className={className} style={style}>{text}</span>
}
