import { useState } from 'react'
import { Bird } from 'lucide-react'

export default function Photo({ src, alt = '', className = '', ...props }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`photoFallback ${className}`} role="img" aria-label={alt}><Bird/><span>AVIAN / SPECIES ARCHIVE</span></div>
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} {...props}/>
}
