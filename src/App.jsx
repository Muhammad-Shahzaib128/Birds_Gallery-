import { useEffect,useRef } from 'react'
import { BrowserRouter,Link,Route,Routes,useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BirdProfile from './components/BirdProfile'
import HomePage from './pages/HomePage'
import { CategoryDetailPage,CategoryIndexPage } from './pages/CollectionPages'
import { AboutPage,ComparePage,ConservationPage,DiscoverPage,ExplorePage,FavoritesPage,GalleryPage } from './pages/FeaturePages'
import useFavorites from './hooks/useFavorites'
import { birds } from './data/birds'
import { categories } from './data/categories'
import './App.css'
import './styles/future.css'

gsap.registerPlugin(ScrollTrigger)

function NotFound(){return <main className="pageShell notFound"><div className="sectionKicker">AVIAN FIELD ATLAS / 404</div><h1>That trail <em>ends here.</em></h1><p>This page isn’t in the field guide.</p><div><Link className="button buttonLight" to="/"><ArrowLeft size={15}/> Return home</Link><Link className="underLink" to="/explore">Open the species index</Link></div></main>}

function RouteContent(){
  const location=useLocation(),scope=useRef(null),{favorites,toggle}=useFavorites()
  const birdSlug=location.pathname.match(/^\/birds\/([^/]+)\/?$/)?.[1]
  const selectedBird=birds.find(bird=>bird.id===birdSlug)
  const categorySlug=location.pathname.match(/^\/categories\/([^/]+)\/?$/)?.[1]
  const selectedCategory=categories.find(category=>category.name.toLowerCase().replaceAll(' ','-')===categorySlug)

  useEffect(()=>{
    window.scrollTo({top:0,left:0,behavior:'instant'})
    const title=selectedBird?`${selectedBird.name} | AVIAN`:selectedCategory?`${selectedCategory.name} | AVIAN`:location.pathname==='/'?'AVIAN — Field notes for the curious':`${location.pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-',' ')||'Field Atlas'} | AVIAN`
    document.title=title
    if(selectedBird){try{const recent=JSON.parse(localStorage.getItem('avian-recent')||'[]');localStorage.setItem('avian-recent',JSON.stringify([selectedBird.id,...recent.filter(id=>id!==selectedBird.id)].slice(0,5)))}catch{return}}
  },[location.pathname,selectedBird,selectedCategory])

  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const lenis=new Lenis({duration:1.08,smoothWheel:true})
    lenis.on('scroll',ScrollTrigger.update)
    const tick=time=>lenis.raf(time*1000)
    gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)
    return()=>{gsap.ticker.remove(tick);lenis.destroy()}
  },[])
  useGSAP(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const page=scope.current?.querySelector('.pageShell, .birdProfilePage, .hero')
    if(page)gsap.fromTo(page,{opacity:0,y:10},{opacity:1,y:0,duration:.38,ease:'power2.out',clearProps:'transform'})
    const intro=gsap.utils.toArray('.heroCopy > *, .profileHeroCopy > *')
    if(intro.length)gsap.from(intro,{y:22,opacity:0,duration:.78,stagger:.08,ease:'power3.out'})
    gsap.utils.toArray('.reveal').forEach(element=>gsap.from(element,{y:24,opacity:0,duration:.65,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 88%',once:true}}))
    if(document.querySelector('.heroImage'))gsap.to('.heroImage',{yPercent:9,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
    ScrollTrigger.refresh()
  },{scope,dependencies:[location.pathname],revertOnUpdate:true})

  return <div className="avianApp" ref={scope}><div className="scrollProgress"/><Navbar favoriteCount={favorites.length}/><Routes>
    <Route path="/" element={<HomePage birds={birds} categories={categories} favorites={favorites} onToggle={toggle}/>}/>
    <Route path="/explore" element={<ExplorePage birds={birds} categories={categories} favorites={favorites} onToggle={toggle}/>}/>
    <Route path="/categories" element={<CategoryIndexPage categories={categories}/>}/>
    <Route path="/categories/:slug" element={selectedCategory?<CategoryDetailPage category={selectedCategory} birds={birds} categories={categories}/>:<NotFound/>}/>
    <Route path="/birds/:id" element={selectedBird?<BirdProfile key={selectedBird.id} bird={selectedBird} birds={birds} favorite={favorites.includes(selectedBird.id)} onToggle={toggle}/>:<NotFound/>}/>
    <Route path="/gallery" element={<GalleryPage birds={birds}/>}/>
    <Route path="/compare" element={<ComparePage birds={birds}/>}/>
    <Route path="/discover" element={<DiscoverPage/>}/>
    <Route path="/favorites" element={<FavoritesPage birds={birds} favorites={favorites} onToggle={toggle}/>}/>
    <Route path="/conservation" element={<ConservationPage/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes><Footer/></div>
}

export default function App(){return <BrowserRouter><RouteContent/></BrowserRouter>}
