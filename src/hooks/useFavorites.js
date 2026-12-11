import { useCallback, useEffect, useState } from 'react'

export default function useFavorites(){
  const [favorites,setFavorites]=useState(()=>{try{return JSON.parse(localStorage.getItem('avian-favorites')||'[]')}catch{return []}})
  useEffect(()=>{localStorage.setItem('avian-favorites',JSON.stringify(favorites))},[favorites])
  const toggle=useCallback(id=>setFavorites(items=>items.includes(id)?items.filter(item=>item!==id):[...items,id]),[])
  return {favorites,toggle}
}
