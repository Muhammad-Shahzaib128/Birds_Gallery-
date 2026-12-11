import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react'
import Photo from './Photo'

export default function BirdProfile({bird,favorite,onToggle,birds}){
  const [photoIndex,setPhotoIndex]=useState(0)
  if(!bird)return null
  const birdIndex=birds.findIndex(item=>item.id===bird.id)
  const previous=birds[(birdIndex-1+birds.length)%birds.length]
  const next=birds[(birdIndex+1)%birds.length]
  return <article className="birdProfilePage">
    <div className="profileTop"><Link to="/explore"><ArrowLeft size={15}/> Back to species index</Link><span>SPECIMEN / {String(birdIndex+1).padStart(2,'0')} OF {String(birds.length).padStart(2,'0')}</span></div>
    <div className="profileHero"><div className="profileHeroImage"><Photo src={bird.gallery[photoIndex]||bird.image} alt={`${bird.name} photograph ${photoIndex+1}`}/><span className="imageCredit">{bird.imageAttribution.creator} / {bird.imageAttribution.source}</span></div><div className="profileHeroCopy"><div className="sectionKicker">AVIAN SPECIES FILE / {bird.status.toUpperCase()}</div><p className="eyebrow">{bird.group.toUpperCase()} · CLASS AVES</p><h1>{bird.name}</h1><p className="profileScientific">{bird.scientific}</p><p className="profileSummary">{bird.description}</p><button className={favorite?'button buttonDark profileSave saved':'button buttonDark profileSave'} onClick={()=>onToggle(bird.id)}><Heart size={16} fill={favorite?'currentColor':'none'}/>{favorite?'Saved to field notes':'Save to field notes'}</button><span className="profileLicense">IMAGE LICENSE / {bird.imageAttribution.license.toUpperCase()}</span></div></div>
    {bird.gallery.length>1&&<div className="profileGallery" aria-label={`${bird.name} photographs`}>{bird.gallery.map((src,index)=><button key={src} onClick={()=>setPhotoIndex(index)} className={photoIndex===index?'active':''} aria-label={`View photo ${index+1} of ${bird.name}`}><Photo src={src} alt=""/></button>)}</div>}
    <div className="profileBody"><div className="profileNarrative"><div className="sectionKicker">FIELD NOTES / NATURAL HISTORY</div><h2>Life in its<br/><em>own element.</em></h2><p>{bird.behavior}</p><blockquote>“{bird.fact}”</blockquote><div className="profileNotes"><p><b>BEHAVIOUR</b>{bird.behavior}</p><p><b>BREEDING & NESTING</b>{bird.reproduction}</p></div></div><div className="profileData"><div className="sectionKicker">MEASUREMENTS & RANGE</div><div className="profileStats">{[['TAXONOMIC FAMILY',bird.taxonomy.family],['COLLECTION',bird.taxonomy.collection],['LIFESPAN',bird.lifespan],['LENGTH',bird.length],['WINGSPAN',bird.wingspan],['WEIGHT',bird.weight],['HABITAT',bird.habitat],['DISTRIBUTION',bird.range],['DIET',bird.diet],['FLIGHT',bird.flight],['CONSERVATION',bird.status]].map(([label,value])=><div className="profileStat" key={label}><span>{label}</span><b>{value}</b></div>)}</div></div></div>
    <nav className="speciesPager" aria-label="Other bird profiles"><Link to={`/birds/${previous.id}`}><ArrowLeft size={16}/><span>PREVIOUS SPECIES<b>{previous.name}</b></span></Link><Link to={`/birds/${next.id}`}><span>NEXT SPECIES<b>{next.name}</b></span><ArrowRight size={16}/></Link></nav>
  </article>
}
