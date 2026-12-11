import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer(){return <footer className="footer"><div className="footerTop"><Link className="footerBrand" to="/">AVIAN<span> / FIELD ATLAS</span></Link><p>A signal from the wild.<br/>A reason to look closer.</p><Link className="backTop" to="/">RETURN TO ORIGIN <ArrowUpRight size={15}/></Link></div><div className="footerBottom"><span>© AVIAN FIELD NOTES 2026</span><div><Link to="/explore">SPECIES INDEX</Link><Link to="/categories">COLLECTIONS</Link><Link to="/conservation">CONSERVATION</Link><Link to="/about">ABOUT</Link></div><a href="https://unsplash.com/license" target="_blank" rel="noreferrer">PHOTOGRAPHY / LICENSE ↗</a></div></footer>}
