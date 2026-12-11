import { useState } from 'react'
import { Link,NavLink } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'

const links=[['Species','/explore'],['Collections','/categories'],['Gallery','/gallery'],['Compare','/compare'],['Discover','/discover'],['Conservation','/conservation']]

export default function Navbar({favoriteCount}){
  const [open,setOpen]=useState(false)
  return <header className="nav"><Link className="wordmark" to="/" aria-label="AVIAN home">AVIAN<span> / FIELD ATLAS</span></Link><button className="menuToggle" onClick={()=>setOpen(v=>!v)} aria-label="Toggle navigation" aria-expanded={open}>{open?<X/>:<Menu/>}</button><nav className={open?'navLinks open':'navLinks'}>{links.map(([label,to])=><NavLink to={to} key={to} onClick={()=>setOpen(false)}>{label}</NavLink>)}<NavLink className="navSaved" to="/favorites" onClick={()=>setOpen(false)}><Heart size={15}/> Saved <span>{String(favoriteCount).padStart(2,'0')}</span></NavLink></nav></header>
}
