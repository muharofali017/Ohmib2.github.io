/* =========================================================
   BIMA. Portfolio — data.js
   Edit daftar karya di sini. Untuk mengganti gambar placeholder
   dengan karyamu: taruh file di folder yang sama, lalu ganti
   baris  image: art(...)  menjadi  image: 'nama-file.jpg'
   ========================================================= */

/* ---------- placeholder art (swap any `image` below for your own file or data URI) ---------- */
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const svgURI=(body,w=800,h=1000)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'">'+body+'</svg>');
const PAL={
  night:['#0C0B0A','#E2A81E','#D6167F','#FBF7EF','#F7CB4D'],
  sun:['#E2A81E','#0C0B0A','#D6167F','#FBF7EF','#B97A10'],
  pink:['#D6167F','#0C0B0A','#F7CB4D','#FBF7EF','#FF3FA0'],
  bone:['#FBF7EF','#0C0B0A','#D6167F','#E2A81E','#B97A10'],
  hot:['#0C0B0A','#FF3FA0','#F7CB4D','#FBF7EF','#D6167F'],
  amber:['#B97A10','#0C0B0A','#FBF7EF','#D6167F','#F7CB4D']
};
const BF='font-family="Arial Black,Impact,sans-serif" font-weight="900"';
const ART={
  painting(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/>';
    for(let i=0;i<16;i++){const x=R()*800,y=R()*1000,w=260+R()*480,h=34+R()*100;s+='<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(h/2)+'" fill="'+c[1+Math.floor(R()*3)]+'" opacity=".88" transform="rotate('+(-24+R()*48)+' '+x+' '+y+')"/>'}
    s+='<circle cx="'+(220+R()*360)+'" cy="'+(240+R()*120)+'" r="120" fill="'+c[4]+'"/>';
    for(let i=0;i<46;i++){const x=R()*800,y=R()*1000;s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x-26)+'" y2="'+(y+110)+'" stroke="'+c[3]+'" stroke-width="4" stroke-linecap="round" opacity=".55"/>'}
    return s},
  mountains(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/><circle cx="540" cy="330" r="180" fill="'+c[2]+'"/>';
    [[520,c[1]],[660,c[4]],[800,c[3]]].forEach(function(l){let d='M0 1000 L0 '+l[0];for(let x=0;x<800;x+=80){d+=' L'+(x+40)+' '+(l[0]-60-R()*170)+' L'+(x+80)+' '+(l[0]+R()*40)}d+=' L800 1000Z';s+='<path d="'+d+'" fill="'+l[1]+'" stroke="'+c[0]+'" stroke-width="6"/>'});
    for(let i=0;i<24;i++)s+='<circle cx="'+R()*800+'" cy="'+R()*260+'" r="3" fill="'+c[3]+'"/>';
    return s},
  brand(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/><circle cx="400" cy="400" r="290" fill="'+c[1]+'"/>';
    for(let i=0;i<9;i++){const x=110+(i%3)*290,y=760+Math.floor(i/3)*0;s+=i<3?'<rect x="'+x+'" y="800" width="170" height="110" rx="'+(i*28)+'" fill="'+c[2+(i%3===2?1:0)]+'"/>':''}
    s+='<text x="400" y="520" text-anchor="middle" '+BF+' font-size="360" fill="'+c[3]+'">B.</text><rect x="60" y="60" width="680" height="880" rx="30" fill="none" stroke="'+c[3]+'" stroke-width="6"/>';
    return s},
  poster(c,R,w){let s='<rect width="800" height="1000" fill="'+c[0]+'"/>';
    for(let i=0;i<7;i++)s+='<rect x="0" y="'+(i*150)+'" width="800" height="60" fill="'+c[1+(i%2)]+'" opacity=".9"/>';
    s+='<circle cx="560" cy="300" r="190" fill="'+c[4]+'"/><text x="40" y="640" '+BF+' font-size="300" fill="'+c[3]+'" stroke="'+c[1]+'" stroke-width="8" paint-order="stroke">'+(w||'JAZZ')+'</text>';
    s+='<rect x="40" y="800" width="720" height="150" fill="'+c[1]+'"/><text x="70" y="900" '+BF+' font-size="64" fill="'+c[3]+'">LIVE · SAT 21.00</text>';
    return s},
  glitch(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/>';
    for(let i=0;i<34;i++){const y=R()*980,h=8+R()*70,x=R()*400,w=200+R()*600;s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c[1+Math.floor(R()*4)]+'" opacity=".9"/>'}
    s+='<circle cx="400" cy="500" r="210" fill="none" stroke="'+c[3]+'" stroke-width="14"/><rect x="0" y="470" width="800" height="22" fill="'+c[0]+'"/>';
    return s},
  collage(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/>';
    s+='<defs><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="6" fill="'+c[2]+'"/></pattern></defs><rect x="60" y="80" width="460" height="520" fill="url(#d)"/>';
    s+='<polygon points="300,380 760,300 700,820 260,900" fill="'+c[1]+'" transform="rotate(-4 400 600)"/><circle cx="250" cy="760" r="150" fill="'+c[4]+'"/>';
    s+='<text x="330" y="640" '+BF+' font-size="150" fill="'+c[3]+'" transform="rotate(-8 400 600)">PULANG</text>';
    return s},
  social(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/>';
    for(let i=0;i<9;i++){const x=30+(i%3)*250,y=130+Math.floor(i/3)*250;s+='<rect x="'+x+'" y="'+y+'" width="230" height="230" rx="18" fill="'+c[1+(i%4)]+'"/>';
      s+=i%2?'<circle cx="'+(x+115)+'" cy="'+(y+115)+'" r="'+(40+R()*40)+'" fill="'+c[0]+'"/>':'<rect x="'+(x+40)+'" y="'+(y+40)+'" width="150" height="40" rx="20" fill="'+c[3]+'"/>'}
    return s},
  typo(c,R,g){return '<rect width="800" height="1000" fill="'+c[0]+'"/><text x="-20" y="760" '+BF+' font-size="760" fill="'+c[1]+'" letter-spacing="-30">'+(g||'Aa')+'</text><text x="30" y="740" '+BF+' font-size="760" fill="none" stroke="'+c[2]+'" stroke-width="6" letter-spacing="-30">'+(g||'Aa')+'</text><rect x="40" y="860" width="720" height="8" fill="'+c[3]+'"/>'},
  figure(c,R){let s='<rect width="800" height="1000" fill="'+c[0]+'"/><defs><filter id="b"><feGaussianBlur stdDeviation="14"/></filter></defs>';
    s+='<g filter="url(#b)"><ellipse cx="400" cy="300" rx="120" ry="150" fill="'+c[1]+'" opacity=".85"/><path d="M200 1000 C220 640 580 640 600 1000Z" fill="'+c[1]+'" opacity=".8"/></g>';
    for(let i=0;i<40;i++){const x=150+R()*500,y=100+R()*880;s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+60+R()*100)+'" y2="'+(y+R()*50-25)+'" stroke="'+c[1]+'" stroke-width="'+(2+R()*5)+'" stroke-linecap="round" opacity=".5"/>'}
    s+='<rect x="0" y="940" width="800" height="60" fill="'+c[2]+'"/>';return s}
};
const art=(kind,pal,seed,extra)=>svgURI(ART[kind](PAL[pal],rng(seed||1),extra));

/* ---------- editable content ---------- */
const WORKS=[
 {id:'w1',title:'Hujan di Kayutangan',category:'Fine Arts',year:2025,medium:'Oil on canvas, 80 × 100 cm',description:'A rain-soaked street study built from broad, overlapping strokes. The heritage lamps turn into soft discs of light and the wet road carries the colour.',image:art('painting','night',11),alt:'Abstract oil painting with rain streaks, magenta and mustard strokes'},
 {id:'w2',title:'Arjuno, Last Light',category:'Digital Illustration',year:2026,medium:'Digital, 4000 × 5000 px',description:'Layered mountain ridges at dusk, drawn in flat shapes under a loud magenta sun. A study in reducing a landscape to a handful of colours.',image:art('mountains','night',22),alt:'Flat illustration of layered mountain ridges under a magenta sun'},
 {id:'w3',title:'Warung Senja Identity',category:'Graphic Design',year:2025,medium:'Logo, palette and sticker packaging',description:'Identity for a small evening food stall: a circular mark, a four-colour palette and stickers that double as the packaging seal.',image:art('brand','pink',33),alt:'Brand identity board with a large circle mark and colour swatches'},
 {id:'w4',title:'Malam Jazz',category:'Poster Design',year:2026,medium:'A2 print, two-colour riso look',description:'Gig poster for a campus jazz night. Stacked stripes, a hot sun and type that is cropped on purpose so it reads from across a hallway.',image:art('poster','sun',44,'JAZZ'),alt:'Gig poster with horizontal stripes, a circle and the word JAZZ'},
 {id:'w5',title:'Static Sunday',category:'Experimental Art',year:2025,medium:'Scanned drawing, corrupted and re-printed',description:'A drawing scanned, glitched and printed again until the errors became the composition. Part of an ongoing series on accidents.',image:art('glitch','hot',55),alt:'Glitched horizontal bars in pink and gold with a ring'},
 {id:'w6',title:'Zine: Pulang',category:'Creative Projects',year:2024,medium:'Risograph zine, 32 pages',description:'A small zine about going home, made of halftone collage, handwritten captions and one fold-out spread.',image:art('collage','bone',66),alt:'Collage with halftone dots, a gold shape and the word PULANG'}
];
const GALLERY=[
 {id:'g1',title:'Pasar Malam Identity',category:'Graphic Design',year:2026,medium:'Logo and signage system',description:'Night-market identity built on a lantern circle and a loud palette, applied to signs, tickets and tote bags.',image:art('brand','sun',71),alt:'Brand board in mustard with a black circle'},
 {id:'g2',title:'Kampus Fest Lineup',category:'Event Poster',year:2026,medium:'A3 poster and story format',description:'Lineup poster for a campus festival, with a type-led layout that scales down to a phone story without losing the hierarchy.',image:art('poster','pink',72,'FEST'),alt:'Festival poster in pink and black with the word FEST'},
 {id:'g3',title:'Ramadan Series Feed',category:'Social Media',year:2026,medium:'9-post Instagram grid',description:'A nine-tile feed where each square works alone and the full grid forms one pattern.',image:art('social','night',73),alt:'Nine-tile social media grid in mustard, magenta and bone'},
 {id:'g4',title:'Wayang Remix',category:'Illustration',year:2025,medium:'Digital, flat colour',description:'Shadow-puppet silhouettes redrawn as flat colour shapes. Tradition as source material, not as costume.',image:art('mountains','hot',74),alt:'Illustration with layered shapes in pink and gold'},
 {id:'g5',title:'Type Specimen No. 4',category:'Typography',year:2026,medium:'Poster, hand-drawn letterforms',description:'A specimen sheet for a hand-drawn display face, tested at enormous scale to see where the curves break.',image:art('typo','amber',75,'Aa'),alt:'Giant letters Aa in black and magenta on amber'},
 {id:'g6',title:'Figure Study, Charcoal',category:'Art Assignment',year:2025,medium:'Charcoal on paper, 50 × 70 cm',description:'Studio assignment on gesture and weight. Twenty-minute poses, blurred with a thumb and cut back with an eraser.',image:art('figure','bone',76),alt:'Charcoal-style figure study on a light ground'},
 {id:'g7',title:'Gigs of March',category:'Event Poster',year:2025,medium:'Poster series, three colours',description:'A month of small gigs, one poster each, sharing a stripe system so the wall reads as a set.',image:art('poster','night',77,'LIVE'),alt:'Poster in black and mustard with the word LIVE'},
 {id:'g8',title:'Batik Lettering',category:'Typography',year:2025,medium:'Lettering study, ink and digital',description:'Letterforms borrowing the rhythm of batik fills. Each glyph carries a different motif.',image:art('typo','pink',78,'Bt'),alt:'Giant letters Bt in black and gold on pink'}
];

/* Link & kontak. Ubah sesuai akunmu. */
const SITE={
  instagram:'https://instagram.com/ohmib_',
  behance:'https://behance.net/yourname',
  email:'hello@bima.example'
};

/* Teks yang muncul saat tombol Creative Process diklik */
const PROCESS=[
  {label:'Fine Arts',note:'Charcoal, oil and ink. I start on paper and canvas before anything touches a screen.'},
  {label:'Illustration',note:'Flat shapes, loud suns and quiet skies. Drawing is how I test whether an idea can hold.'},
  {label:'Graphic Design',note:'Posters, identities and layouts built on a grid, then bent on purpose.'},
  {label:'Visual Experiment',note:'Scanning, corrupting, overprinting. I keep the mistakes that look better than the plan.'},
  {label:'Visual Storytelling',note:'Zines and series where the order of the images carries the idea.'}
];
