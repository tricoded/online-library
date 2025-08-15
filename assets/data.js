window.BOOKS = {
  bk1:{id:'bk1',title:'Before the Coffee Gets Cold',author:'Toshikazu Kawaguchi',genre:'Magical Realism',mood:['☕ cozy','🌫️ wistful'],status:'read',rating:4,review:'…',month:'2025-08'},
  bk2:{id:'bk2',title:'Tomorrow, and Tomorrow, and Tomorrow',author:'Gabrielle Zevin',genre:'Lit / Games',mood:['🎮 nostalgic','💔 bittersweet'],status:'read',rating:5,review:'…',month:'2025-08'},
  bk3:{id:'bk3',title:'The Song of Achilles',author:'Madeline Miller',genre:'Myth Retelling',mood:['🗡️ tragic','🌊 lyrical'],status:'to-read',month:'2025-08'},
  bk4:{id:'bk4',title:'Project Hail Mary',author:'Andy Weir',genre:'Sci‑Fi',mood:['🚀 inventive','😂 buddy-core'],status:'read',rating:4,review:'…',month:'2025-07'},
  bk5:{id:'bk5',title:'Sea of Tranquility',author:'Emily St. John Mandel',genre:'Speculative',mood:['🌌 quiet','🔁 timey-wimey'],status:'to-read',month:'2025-07'},
  bk6:{id:'bk6',title:'Circe',author:'Madeline Miller',genre:'Myth Retelling',mood:['🪄 witchy','🌊 island-life'],status:'read',rating:4,review:'…',month:'2025-06'}
};

window.MONTHS = [
  {id:'2025-08',label:'Aug 2025',placeId:'cafe_lumen',placeName:'Café Lumen',mood:'☕ slow mornings, rainy afternoons',plan:['Finish Zevin notes','Sketch café map','Record 30s memory clips'],feature:'bk2',books:['bk1','bk2','bk3']},
  {id:'2025-07',label:'Jul 2025',placeId:'seaside_park',placeName:'Seaside Park',mood:'🌬️ breezy, salt-skin',plan:['Write by the water','Theme: Seafaring'],feature:'bk4',books:['bk4','bk5']},
  {id:'2025-06',label:'Jun 2025',placeId:'home_study',placeName:'Home Study',mood:'🕯️ quiet focus',plan:['Organize notes','Rebind notebooks'],feature:'bk6',books:['bk6']},
  {id:'2025-05',label:'May 2025',placeId:'subway_station',placeName:'Subway Station',mood:'⏱️ in transit, focus bursts',plan:['Commute reads','Short chapters only'],feature:'bk1',books:['bk1']},
  {id:'2025-04',label:'Apr 2025',placeId:'mountain_cabin',placeName:'Mountain Cabin',mood:'🔥 hearth-side, slow nights',plan:['Cozy classics','Long sittings'],feature:'bk6',books:['bk6']}
];

window.PLACES = {
  cafe_lumen:{label:'Café Lumen',x:60,y:18,scene:'cafe',bg:'',sound:'',props:[], areas:[
    { id:'shelfA', type:'shelf', label:'Shelf A', x:52, y:34 },
    { id:'shelfB', type:'shelf', label:'Shelf B', x:52, y:62 },
    { id:'table',  type:'table', label:'Table',  x:78, y:40 }
  ]},
  seaside_park:{label:'Seaside Park',x:22,y:46,scene:'park',bg:'',sound:'',props:[], areas:[{id:'shelfA',type:'shelf',label:'Shelf A',x:40,y:40},{id:'shelfB',type:'shelf',label:'Shelf B',x:60,y:40},{id:'table',type:'table',label:'Table',x:75,y:50}]},
  home_study:{label:'Home Study',x:78,y:42,scene:'home',bg:'',sound:'',props:[], areas:[{id:'shelfA',type:'shelf',label:'Shelf A',x:50,y:35},{id:'shelfB',type:'shelf',label:'Shelf B',x:50,y:65},{id:'table',type:'table',label:'Table',x:75,y:50}]},
  subway_station:{label:'Subway Station',x:35,y:12,scene:'subway',bg:'',sound:'',props:[], areas:[{id:'shelfA',type:'shelf',label:'Shelf A',x:48,y:36},{id:'shelfB',type:'shelf',label:'Shelf B',x:48,y:66},{id:'table',type:'table',label:'Table',x:75,y:50}]},
  mountain_cabin:{label:'Mountain Cabin',x:88,y:28,scene:'mountain',bg:'',sound:'',props:[], areas:[{id:'shelfA',type:'shelf',label:'Shelf A',x:50,y:35},{id:'shelfB',type:'shelf',label:'Shelf B',x:50,y:65},{id:'table',type:'table',label:'Table',x:75,y:50}]}
};

window.EXHIBITIONS = [
  {id:'exh_sea',title:'Seafaring Adventures',blurb:'Stories that smell like salt and brass, with maps in the margins.',bookIds:['bk5','bk3']},
  {id:'exh_time',title:'Loops & Lattices',blurb:'Time-bendy tales that fold neatly into themselves.',bookIds:['bk1','bk4','bk5']}
];

