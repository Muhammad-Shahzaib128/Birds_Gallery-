import { Link } from 'react-router-dom'
import { useEffect,useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import BirdExplorer from '../components/BirdExplorer'
import { Comparison,DiscoveryQuiz,Favorites,Gallery,GalleryLightbox } from '../components/DiscoveryTools'
import { About,Conservation } from '../components/EditorialSections'
import { birds as birdArchive } from '../data/birds'

export function ExplorePage({birds,categories,favorites,onToggle}){return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / LIVE SPECIES DATABASE</div><h1>Explore the <em>species.</em></h1><p>Search common or scientific names, then narrow the field by collection, habitat, diet or conservation status.</p></div><BirdExplorer birds={birds} categories={categories} favorites={favorites} onToggle={onToggle} initialGroup="All collections"/></main>}

export function GalleryPage({birds}){const [index,setIndex]=useState(null);useEffect(()=>{if(index===null)return;const before=document.body.style.overflow;document.body.style.overflow='hidden';const keys=e=>{if(e.key==='Escape')setIndex(null);if(e.key==='ArrowRight')setIndex(i=>(i+1)%birds.length);if(e.key==='ArrowLeft')setIndex(i=>(i-1+birds.length)%birds.length)};window.addEventListener('keydown',keys);return()=>{document.body.style.overflow=before;window.removeEventListener('keydown',keys)}},[index,birds.length]);return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / VISUAL ARCHIVE</div><h1>Birds, in <em>focus.</em></h1><p>A photographic study of the species in this field guide. Open a frame for the full-screen archive.</p></div><Gallery birds={birds} onSelect={setIndex}/><GalleryLightbox birds={birds} index={index} onClose={()=>setIndex(null)} onIndex={setIndex}/></main>}

export function ComparePage({birds}){return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / COMPARATIVE STUDY</div><h1>Compare <em>species.</em></h1><p>Select up to three birds and compare their measurements, range, diet and flight.</p></div><Comparison birds={birds}/></main>}

export function DiscoverPage(){return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / INTERACTIVE FIELD TEST</div><h1>Test your <em>instinct.</em></h1><p>Three questions about the winged world. See what you notice.</p></div><DiscoveryQuiz/></main>}

export function FavoritesPage({birds,favorites,onToggle}){return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / PERSONAL ARCHIVE</div><h1>Your field <em>notes.</em></h1><p>Species saved in this browser stay here when you return.</p></div><Favorites birds={birds} favorites={favorites} onToggle={onToggle}/></main>}

export function ConservationPage(){return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / PROTECTION & HABITAT</div><h1>Keep the <em>sky alive.</em></h1><p>Learn about species at risk and the habitats that birds depend on.</p></div><Conservation bird={birdArchive.find(b=>b.id==='penguin')} secondBird={birdArchive.find(b=>b.id==='puffin')}/></main>}

export function AboutPage(){return <main className="pageShell"><div className="pageIntro"><Link className="backPage" to="/"><ArrowLeft size={15}/> HOME</Link><div className="sectionKicker">AVIAN FIELD ATLAS / OUR PURPOSE</div><h1>Made for the <em>curious.</em></h1><p>An independent digital field guide for people who pause at birdsong, follow a passing shadow and want to understand more.</p></div><About/></main>}
