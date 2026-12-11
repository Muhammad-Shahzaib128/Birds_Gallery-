import { birds } from './birds'

const collectionSpecs=[
  ['Birds of Prey','Precision, patience and power in open air.','eagle'],
  ['Parrots','Brilliant minds and vivid voices of the tropics.','macaw'],
  ['Owls','Night hunters shaped by silence and shadow.','owl'],
  ['Water Birds','Life at the edge of rivers, lakes and seas.','flamingo'],
  ['Songbirds','Small wonders with extraordinary voices.','kingfisher'],
  ['Seabirds','Ocean travellers born to wind and wave.','puffin'],
  ['Flightless Birds','Grounded in form, remarkable in every way.','penguin'],
  ['Wading Birds','Stillness, long legs and a perfect strike.','heron'],
]

export const categories=collectionSpecs.map(([name,description,slug])=>({
  name,
  description,
  image:birds.find(bird=>bird.id===slug).image,
  count:String(birds.filter(bird=>bird.group.toLowerCase()===name.toLowerCase()||bird.categories.some(category=>category.toLowerCase()===name.toLowerCase())).length).padStart(2,'0'),
}))
