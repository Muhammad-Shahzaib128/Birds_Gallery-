import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Hero,Introduction,CategoriesSection,FeaturedSpecies,DailyBird } from '../components/HomeSections'

export default function HomePage({birds,categories,favorites,onToggle}){
  const [daily,setDaily]=useState(()=>Math.floor(Math.random()*birds.length))
  return <>
    <Hero/>
    <Introduction/>
    <CategoriesSection categories={categories}/>
    <FeaturedSpecies birds={birds.slice(0,4)} favorites={favorites} onToggle={onToggle}/>
    <DailyBird bird={birds[daily]} onNext={()=>setDaily(index=>(index+1)%birds.length)}/>
    <section className="homeRouteCards section"><div className="sectionKicker">CONTINUE YOUR FIELD SESSION</div><h2>Go a little <em>further.</em></h2><div><Link to="/explore">Search species <ArrowRight/></Link><Link to="/gallery">Open photo archive <ArrowRight/></Link><Link to="/conservation">Conservation notes <ArrowRight/></Link></div></section>
  </>
}
