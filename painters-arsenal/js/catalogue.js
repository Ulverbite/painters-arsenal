// Titles follow the physical cards.
const BASE = `Alien Blue Armor
Asphalt
Basic Eyes
Basic Fire
Basic Fur
Blonde Hair
Blue Armor
Blue Cloak
Blue Crystal
Blue Jeans
Blue Spandex
Bronzed Skin
Camouflage
Colourful Leather
Dark Cloak
Dark Skin
Detailed Skull
Dirty Cloak
Fireball
Green Cloth
Green Lenses
Makeup Eyes
Manga Face
Metal Armor
Metal Blade
Monster Eyes
Mossy Stone
NMM Blade
NMM Bronze
NMM Gold
NMM Golden Armor
NMM Sword
Orc Skin
Purple Cloak
Purple Cloth
Purple Skin
Quick Pale Gold
Quick Pale Skin
Quick Purple Skin
Quick Zombie Skin
Red Cloak
Red Fabric
Red Spandex
Reptilian Eyes
Stone Floor (3D Rocks)
Tan Leather
Textured Cloth
TMM Gold
TMM Silver
Water Base
Watery Eyes
White Cloth
White Wolf Hair
Wood
Wooden Shield
Worn Armor
Worn Leather
Yellow Armor
Yellow Cloth
Yellow Skin`.split('\n');
// Artist-to-title factual index from the official page (2026-12-13) and collector-confirmed physical cards (2026-12-19).
const ARTISTS = [
 ['Angel Giraldez','Basic Eyes|Monster Eyes|Dark Skin|Green Lenses|Orc Skin|Quick Pale Skin|Quick Purple Skin|Reptilian Eyes|White Cloth|Wood|Green Cloth|Purple Cloth'],
 ['Mb_shizune','Blue Crystal|Stone Floor (3D Rocks)|Detailed Skull'],
 ['Redgrassgames','Dirty Cloak|Mossy Stone|Quick Pale Gold'],
 ['Wavecolors.tabletopart','Wooden Shield'],
 ['CHK Minis','Yellow Cloth|Basic Fire'],
 ['Don Suratos','Watery Eyes|Worn Armor|Colourful Leather'],
 ['Droidena','Water Base'],
 ['Durgin Paint Forge','Metal Armor|Purple Skin|Textured Cloth|Yellow Skin'],
 ['Elminiaturista','Yellow Armor|NMM Blade'],
 ['Hendarion','Camouflage|Purple Cloak|Makeup Eyes|NMM Sword'],
 ['javilozano_miniatures','Alien Blue Armor'],
 ['Mejers.nerdcave','Blue Jeans|Tan Leather|Fireball'],
 ['Mamikonpaints','Red Cloak|TMM Silver'],
 ['Flameonminiatures','NMM Golden Armor'],
 ['Lillegend_studio','NMM Gold|Quick Zombie Skin|Blue Armor'],
 ['The Painting Coach','Red Fabric|TMM Gold'],
 ['Matt.Paint13','Red Spandex|Blue Spandex'],
 ['Mihausz','NMM Bronze'],
 ['Nrmpaint','Dark Cloak|Blue Cloak'],
 ['Oscar Lars','Blonde Hair|Worn Leather|Metal Blade'],
 ['Pintandominiatures','Bronzed Skin'],
 ['Pintureando.miniatures','Manga Face'],
 ['Trained to Paint','Asphalt|White Wolf Hair|Basic Fur']
];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// Published IDs are permanent keys in browser storage, backups and trade JSON.
const legacySlugs=new Map([
 ['Alien Blue Armor','alien-blue-armour'],
 ['Metal Armor','metal-armour'],
 ['NMM Golden Armor','nmm-golden-armour'],
 ['Worn Armor','worn-armour'],
 ['Yellow Armor','yellow-armour']
]);
const records=new Map(), byTitle=new Map();
const artistGroups=ARTISTS.map(([artist,titles])=>({id:'artist-'+slug(artist),name:artist,slots:titles.split('|').map(name=>{
 // Keep the previous stable ID for the corrected Angel Giraldez card.
 const id=(artist==='Angel Giraldez'&&name==='Quick Purple Skin')?'purple-skin--angel-giraldez':(artist==='Angel Giraldez'&&name==='Quick Pale Skin')?'pale-skin--angel-giraldez':(legacySlugs.get(name)||slug(name))+'--'+slug(artist), card={id,name,artist,verified:true};
 records.set(id,card); if(!byTitle.has(name))byTitle.set(name,[]); byTitle.get(name).push(id); return [id];
})}));
const baseGroup={id:'base',name:'Base set',slots:BASE.map(name=>{
 if(byTitle.has(name))return byTitle.get(name).slice();
 const id=slug(name)+'--unverified';records.set(id,{id,name,artist:null,verified:false});return [id];
})};
const groups=[baseGroup,...artistGroups];
const compareCards=(a,b)=>a.name.localeCompare(b.name,'en')||(a.artist||'').localeCompare(b.artist||'','en');
const cards=[...records.values()].sort(compareCards);
const indexById=new Map(cards.map((card,i)=>[card.id,i+1]));
const label=card=>card.name+(card.artist?' — '+card.artist:' — Artist not listed');
const tradeLabel=card=>card.name+(card.artist?' by '+card.artist:' (artist not listed)');

// Legacy exported collection IDs resolve to the original stable catalogue IDs.
function resolveLegacyCardId(oldId){return oldId==='quick-purple-skin--unverified'?'purple-skin--angel-giraldez':oldId==='quick-pale-skin--unverified'?'pale-skin--angel-giraldez':oldId;}
function statusMatch(id,status,count){const n=count(id);return status==='all'||(status==='owned'&&n>0)||(status==='missing'&&n===0)||(status==='duplicate'&&n>1);}
// Search aliases only. Keep the original text for partial queries and artist names.
function searchSpelling(text){return text.replace(/armou(?:r|$)/g,'armor').replace(/colou(?:r|$)/g,'color');}
function filterCatalogue({query,selected,status,count}){
 const term=query.trim().toLowerCase(),alias=searchSpelling(term);
 function matches(card){
  return [card.name,card.artist].some(value=>{
   const text=(value||'').toLowerCase();
   return text.includes(term)||searchSpelling(text).includes(alias);
  });
 }
 const g=groups.find(x=>x.id===selected)||baseGroup;
 const ids=g.slots.flat(),matching=ids.map(id=>records.get(id)).filter(c=>matches(c)&&statusMatch(c.id,status,count)).sort(compareCards);
 return {matching,filtered:!!term||status!=='all'||g.id!=='base'};
}
export {cards,records,groups,baseGroup,compareCards,indexById,label,tradeLabel,resolveLegacyCardId,filterCatalogue};
