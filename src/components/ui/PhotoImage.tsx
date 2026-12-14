import { useState, type ImgHTMLAttributes } from 'react'
import { fallbackSrc } from '@/data/images'

interface PhotoImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  seed: string
}

export default function PhotoImage({ src, seed, alt, className = '', ...rest }: PhotoImageProps) {
  const [current, setCurrent] = useState(src)

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setCurrent(fallbackSrc(seed))}
      {...rest}
    />
  )
}
