/* Crosscut prototype data. Film titles are real; people, outlets, reviews and every count are SAMPLE data. */
const FILMS={
  inarritu:{t:'Iñárritu × Cruise',y:2026,d:'Alejandro G. Iñárritu',type:'film',h:8,crowd:null,g:'New release',cast:['Tom Cruise','Cast TBC'],line:'Iñárritu directs Tom Cruise. Title is a placeholder in this prototype.',w:3400,ph:true},
  inception:{t:'Inception',y:2010,d:'Christopher Nolan',type:'film',h:222,crowd:4.2,g:'Sci-fi · Heist',cast:['Leonardo DiCaprio','Joseph Gordon-Levitt','Elliot Page'],line:'A thief who steals secrets from dreams is offered one last job: plant an idea instead.',w:18200},
  interstellar:{t:'Interstellar',y:2014,d:'Christopher Nolan',type:'film',h:28,crowd:4.1,g:'Sci-fi · Drama',cast:['Matthew McConaughey','Anne Hathaway','Jessica Chastain'],line:'A farmer-turned-pilot leaves a dying Earth through a wormhole to find humanity a new home.',w:15900},
  oppenheimer:{t:'Oppenheimer',y:2023,d:'Christopher Nolan',type:'film',h:18,crowd:4.0,g:'Biopic · Drama',cast:['Cillian Murphy','Emily Blunt','Robert Downey Jr.'],line:'The physicist who led the Manhattan Project, and the hearing that followed.',w:12100},
  dune2:{t:'Dune: Part Two',y:2024,d:'Denis Villeneuve',type:'film',h:35,crowd:4.3,g:'Sci-fi · Epic',cast:['Timothée Chalamet','Zendaya','Rebecca Ferguson'],line:'Paul Atreides joins the Fremen and chooses between love and a war he foresees.',w:14400},
  parasite:{t:'Parasite',y:2019,d:'Bong Joon Ho',type:'film',h:140,crowd:4.5,g:'Thriller · Satire',cast:['Song Kang-ho','Choi Woo-shik','Park So-dam'],line:'A poor family infiltrates a wealthy household one job at a time.',w:16800},
  eeaao:{t:'Everything Everywhere All at Once',y:2022,d:'Daniels',type:'film',h:300,crowd:4.0,g:'Sci-fi · Comedy',cast:['Michelle Yeoh','Ke Huy Quan','Stephanie Hsu'],line:'A tired laundromat owner is pulled across universes to face a version of her daughter.',w:11300},
  br2049:{t:'Blade Runner 2049',y:2017,d:'Denis Villeneuve',type:'film',h:190,crowd:4.0,g:'Sci-fi · Noir',cast:['Ryan Gosling','Harrison Ford','Ana de Armas'],line:'A replicant blade runner uncovers a secret that could erase the line between human and made.',w:9700},
  tdk:{t:'The Dark Knight',y:2008,d:'Christopher Nolan',type:'film',h:210,crowd:4.4,g:'Crime · Superhero',cast:['Christian Bale','Heath Ledger','Aaron Eckhart'],line:'Batman faces the Joker, who wants Gotham to break itself.',w:17600},
  fury:{t:'Mad Max: Fury Road',y:2015,d:'George Miller',type:'film',h:20,crowd:4.2,g:'Action · Epic',cast:['Tom Hardy','Charlize Theron','Nicholas Hoult'],line:'A chase across the wasteland becomes a rescue and a revolt.',w:13800},
  pastlives:{t:'Past Lives',y:2023,d:'Celine Song',type:'film',h:345,crowd:4.2,g:'Romance · Drama',cast:['Greta Lee','Teo Yoo','John Magaro'],line:'Two childhood friends reunite twenty years later, a lifetime apart.',w:7600},
  drive:{t:'Drive',y:2011,d:'Nicolas Winding Refn',type:'film',h:330,crowd:3.8,g:'Crime · Neo-noir',cast:['Ryan Gosling','Carey Mulligan','Bryan Cranston'],line:'A stunt driver who moonlights as a getaway man gets close to the wrong neighbour.',w:9100},
  arrival:{t:'Arrival',y:2016,d:'Denis Villeneuve',type:'film',h:170,crowd:4.0,g:'Sci-fi · Drama',cast:['Amy Adams','Jeremy Renner','Forest Whitaker'],line:'A linguist is asked to talk to visitors whose language bends time.',w:10400},
  whiplash:{t:'Whiplash',y:2014,d:'Damien Chazelle',type:'film',h:8,crowd:4.3,g:'Drama · Music',cast:['Miles Teller','J.K. Simmons','Melissa Benoist'],line:'A young drummer and the teacher who will push him past breaking.',w:9900},
  mulholland:{t:'Mulholland Drive',y:2001,d:'David Lynch',type:'film',h:280,crowd:4.1,g:'Mystery · Surreal',cast:['Naomi Watts','Laura Harring','Justin Theroux'],line:'An actress and an amnesiac in Los Angeles; nothing stays the shape it was.',w:5200},
  heat:{t:'Heat',y:1995,d:'Michael Mann',type:'film',h:5,crowd:4.2,g:'Crime · Drama',cast:['Al Pacino','Robert De Niro','Val Kilmer'],line:'A career thief and a driven detective circle each other across Los Angeles.',w:6400},
  succession:{t:'Succession',y:2018,d:'Created by Jesse Armstrong',type:'tv',h:215,crowd:4.5,g:'Drama · Satire',cast:['Brian Cox','Sarah Snook','Kieran Culkin'],line:'A media dynasty and the children who want the throne.',w:8800},
  bear:{t:'The Bear',y:2022,d:'Created by Christopher Storer',type:'tv',h:15,crowd:4.0,g:'Drama · Comedy',cast:['Jeremy Allen White','Ayo Edebiri','Ebon Moss-Bachrach'],line:'A fine-dining chef takes over his family’s sandwich shop.',w:7300},
  severance:{t:'Severance',y:2022,d:'Created by Dan Erickson',type:'tv',h:160,crowd:4.4,g:'Sci-fi · Thriller',cast:['Adam Scott','Britt Lower','Patricia Arquette'],line:'Employees whose work and home selves are surgically separated start asking why.',w:8100}
};

const U={
  you:{n:'You',h:'you',role:'member',hue:210,bio:'New here. Log ten films to unlock your taste against the crowd.'},
  maya:{n:'Maya Ortiz',h:'maya.reels',role:'member',hue:340,bio:'Projectionist energy. Rewatch evangelist.'},
  dev:{n:'Dev Rao',h:'devrao',role:'member',hue:30,bio:'Here to disagree about endings.'},
  ines:{n:'Ines Lund',h:'ines.cuts',role:'member',hue:170,bio:'Editor by day. Counts the cuts in trailers.'},
  kofi:{n:'Kofi Mensah',h:'kofi.m',role:'member',hue:95,bio:'TV first, films when I can.'},
  lena:{n:'Lena Voss',h:'lenavoss',role:'critic',outlet:'Reel Quarterly',hue:260,bio:'Critic, Reel Quarterly.'},
  marc:{n:'Marc Aubert',h:'marcaubert',role:'critic',outlet:'The Marquee',hue:200,bio:'Critic, The Marquee.'},
  june:{n:'June Park',h:'junepark',role:'critic',outlet:'Cutaway Review',hue:310,bio:'Critic, Cutaway Review.'},
  ana:{n:'Ana Reyes',h:'anareyes',role:'filmmaker',hue:50,bio:'Filmmaker.'},
  teo:{n:'Teo Marsh',h:'teomarsh',role:'actor',hue:140,bio:'Actor.'}
};
const ROLE={critic:'Critic',filmmaker:'Filmmaker',actor:'Actor'};

const REVIEWS=[
  {id:'r1',u:'lena',f:'interstellar',rt:4,voice:'critic',sp:true,claim:'Interstellar’s third act collapses under its own sentiment',txt:'The third act asks us to cry at a bookshelf, and the film has not earned the tears. Ambition outruns argument here, though the docking sequence is cinema at full burn.'},
  {id:'r2',u:'maya',f:'drive',rt:4.5,voice:'casual',rw:true,txt:'rewatch #3. the elevator scene still makes my hands go cold. the quiet is doing all the work. 4.5'},
  {id:'r3',u:'marc',f:'oppenheimer',rt:4,voice:'critic',claim:'Oppenheimer is a courtroom thriller wearing a biopic’s coat',txt:'A courtroom thriller wearing a biopic’s coat. The bomb is the overture; the hearing room is the real symphony.'},
  {id:'r4',u:'dev',f:'parasite',rt:3.5,voice:'casual',txt:'everyone calls the ending a gut-punch. i think the middle hour is the real film and the ending is a very good epilogue. 3.5, fight me'},
  {id:'r5',u:'ines',f:'arrival',rt:4.5,voice:'casual',sp:true,txt:'the cut count is low and every cut lands. the reveal about the language reframes the first ten minutes. 4.5'},
  {id:'r6',u:'kofi',f:'succession',rt:5,voice:'casual',txt:'no show has made me laugh and wince in the same breath this reliably. peak writers room. 5'},
  {id:'r7',u:'june',f:'dune2',rt:4,voice:'critic',txt:'Villeneuve films scale the way other directors film faces: patiently, and as if it were the only thing in the room.'}
];

const DB_BASE=[
  {id:'inarritu',type:'open',film:'inarritu',q:'Iñárritu’s Tom Cruise film: masterpiece or misfire?',A:{l:'Masterpiece',s:'Worth the hype'},B:{l:'Misfire',s:'Lost in its ambition'},base:{A:2140,B:2960},today:6400,left:'Closes in 3 days',hot:true},
  {id:'inc-int',type:'h2h',films:['inception','interstellar'],q:'Which is better?',A:{l:'Inception',s:''},B:{l:'Interstellar',s:''},base:{A:6100,B:5300},today:2900,left:'Closes in 5 days',
    cats:{story:{pA:58,n:3900},visuals:{pA:44,n:3600},score:{pA:38,n:3500},performances:{pA:55,n:3300},rewatchability:{pA:61,n:3100},'emotional punch':{pA:33,n:3400}}},
  {id:'br-arr',type:'h2h',films:['br2049','arrival'],q:'Which is Villeneuve’s best?',A:{l:'Blade Runner 2049',s:''},B:{l:'Arrival',s:''},base:{A:2100,B:2600},today:500,left:'Closes in 6 days',
    cats:{story:{pA:41,n:1500},visuals:{pA:72,n:1400},score:{pA:57,n:1300},performances:{pA:44,n:1200},rewatchability:{pA:48,n:1200},'emotional punch':{pA:36,n:1300}}},
  {id:'rc-interstellar',type:'review',rev:'r1',film:'interstellar',q:'Interstellar’s third act collapses under its own sentiment',A:{l:'Agree with the critic',s:''},B:{l:'Challenge the critic',s:''},base:{A:1480,B:2210},today:1500,left:'Closes in 2 days'},
  {id:'rc-oppen',type:'review',rev:'r3',film:'oppenheimer',q:'Oppenheimer is a courtroom thriller wearing a biopic’s coat',A:{l:'Agree with the critic',s:''},B:{l:'Challenge the critic',s:''},base:{A:940,B:610},today:700,left:'Closes in 4 days'},
  {id:'team-dune',type:'team',films:['dune2','fury'],q:'Best modern action epic?',A:{l:'Team Sandworm',s:'Dune: Part Two'},B:{l:'Team Wasteland',s:'Mad Max: Fury Road'},base:{A:1260,B:1090},members:{A:312,B:287},today:800,left:'Closes in 6 days'},
  {id:'parasite-end',type:'open',film:'parasite',q:'Parasite’s ending: tragedy or the only honest one?',A:{l:'Tragedy',s:'It hurts on purpose'},B:{l:'Honest',s:'The only true ending'},base:{A:3120,B:4380},today:0,ended:true,left:'Ended'}
];

const TH={
  inarritu:[
    {id:'a1',u:'ines',s:'A',t:'Cruise stops performing and starts listening. It is the most exposed I have seen him, and that is the whole point of casting him.',r:{fair:48,sharp:21},ago:'2h'},
    {id:'a2',u:'dev',s:'B',t:'Brave is not the same as good. The film mistakes silence for depth for a long stretch in the middle.',r:{fair:61,sharp:17},ago:'2h'},
    {kind:'mind',u:'kofi',from:'B',to:'A',ago:'1h'},
    {id:'a3',u:'marc',s:'A',t:'Divisive is what ambitious looks like in its first week. Ask me again in ten years.',r:{fair:12,sharp:9},ago:'1h'},
    {id:'a4',u:'maya',s:'B',t:'Ten years is a long time to ask a viewer to wait for the film to start working.',r:{fair:29,sharp:14},ago:'48m'}
  ],
  'inc-int':[
    {id:'b1',u:'dev',s:'A',t:'Inception’s structure is a machine you can rewatch forever. Interstellar is a feeling you only get once.',r:{fair:40,sharp:18},ago:'3h'},
    {id:'b2',u:'maya',s:'B',t:'The organ score alone settles it. Nothing in Inception hits that hard.',r:{fair:33,sharp:7},ago:'2h'},
    {id:'b3',u:'ines',s:'A',t:'Cutting between four dream levels at once and never losing the audience: that is editing at the highest level.',r:{fair:22,sharp:25},ago:'1h'}
  ],
  'rc-interstellar':[
    {id:'c1',u:'maya',s:'B',t:'The bookshelf scene is the film’s thesis. Love as a force you can send across time is the whole argument. Calling it sentiment misses that.',r:{fair:44,sharp:19},ago:'5h'},
    {id:'c2',u:'lena',s:'A',t:'An idea can be the thesis and still be staged as a greeting card. My complaint is the staging, not the idea.',r:{fair:31,sharp:26},ago:'4h'},
    {id:'c3',u:'dev',s:'B',t:'“Greeting card” is doing a lot of work. You wanted restraint in a film about grief across decades.',r:{fair:18,sharp:6},ago:'3h'},
    {id:'c4',u:'kofi',s:'A',t:'I cried and still agree with her. Both can be true.',r:{fair:52,sharp:11},ago:'1h'}
  ],
  'team-dune':[
    {id:'d1',u:'ines',s:'A',t:'Part Two turns scale into character. The ride on the worm is the best single action beat in years.',r:{fair:19,sharp:8},ago:'6h'},
    {id:'d2',u:'dev',s:'B',t:'Fury Road does more with less dialogue and a single location. That is the higher craft.',r:{fair:27,sharp:12},ago:'5h'},
    {id:'d3',u:'maya',s:'B',t:'Every frame of Fury Road is a stunt someone actually did. You can feel it.',r:{fair:35,sharp:5},ago:'3h'},
    {id:'d4',u:'kofi',s:'A',t:'Different jobs. One is an opera, one is a chase. Opera wins on ambition.',r:{fair:9,sharp:3},ago:'2h'}
  ],
  'parasite-end':[
    {id:'e1',u:'maya',s:'A',t:'The basement ending is a tragedy because the plan was never possible, and he still believes it.',r:{fair:57,sharp:23},ago:'2d'},
    {id:'e2',u:'dev',s:'B',t:'Honest is the right word. It refuses to give anyone an escape, and that is rarer than sadness.',r:{fair:88,sharp:41},ago:'2d'},
    {id:'e3',u:'lena',s:'B',t:'A film that ends where its argument ends. Anything kinder would be a lie.',r:{fair:64,sharp:38},ago:'1d'}
  ]
};

const LISTS=[
  {id:'l1',n:'Films that feel like a game',by:'maya',films:['inception','fury','whiplash','severance','tdk']},
  {id:'l2',n:'Slow burns for fast minds',by:'ines',films:['arrival','br2049','pastlives','drive']},
  {id:'l3',n:'Endings worth fighting over',by:'dev',films:['parasite','mulholland','inception','tdk']}
];

const TREND=[
  {f:'inarritu',mv:'new'},{f:'dune2',mv:3},{f:'parasite',mv:1},{f:'severance',mv:0},{f:'interstellar',mv:-2},{f:'oppenheimer',mv:2}
];
const CREW=[
  {n:'Tom Cruise',r:'Actor',mv:'new'},{n:'Alejandro G. Iñárritu',r:'Director',mv:'new'},{n:'Denis Villeneuve',r:'Director',mv:2},{n:'Bong Joon Ho',r:'Director',mv:1},{n:'Florence Pugh',r:'Actor',mv:0}
];
const CREATOR_RECS=[
  {u:'ana',f:'mulholland',q:'Watch it twice. The second time it is a different film.'},
  {u:'teo',f:'whiplash',q:'The best scene partner I never worked with is a drum kit.'},
  {u:'june',f:'pastlives',q:'The quietest film of its year, and the one that stayed.'}
];
const MEMBER_RECS=[{u:'maya',f:'heat'},{u:'ines',f:'mulholland'},{u:'dev',f:'eeaao'},{u:'kofi',f:'bear'}];
const NOWW=[{u:'maya',f:'heat'},{u:'kofi',f:'severance'},{u:'ines',f:'br2049'},{u:'dev',f:'tdk'}];

const CHATS=[
  {id:'maya',m:[{t:'did you watch Drive yet?',me:false},{t:'logged it last week. 3.5, the music carries it',me:true},{t:'3.5!? we need a debate for this',me:false}]},
  {id:'dev',m:[{t:'you voted Challenge on Interstellar, right?',me:false},{t:'yes. the bookshelf scene earns it',me:true}]},
  {id:'ines',m:[{t:'rec: Mulholland Drive, watch it with the lights off',me:false}]}
];

const CATS=['story','visuals','score','performances','rewatchability','emotional punch'];
const RULES='Attack the argument, never the person.';

const RAIL={
  home:['Home','Commitment and consistency','The hero debate hides its split until you pick a side. Having committed, you come back to see how it ended.','Curiosity gap','Spoiler reviews stay blurred; the vote split stays locked.','Variable reward','The feed mixes people who agree with people who challenge you, computed from your own ratings.'],
  films:['Films','Social proof','Every row shows how many debates a film sits in, so you can find where the argument is.','Choice reduction','One row, one tap to open, one to save.'],
  debates:['Debates','Choice reduction','Each card has one decision: pick a side. Open the thread afterwards.','Zeigarnik effect','Debates you joined are pinned as open loops, with a marker when replies arrive.'],
  mine:['My films','Endowed progress','A new profile starts partly complete. Ten logged films unlock the taste-against-the-crowd comparison.'],
  messages:['Messages','Safety','Block and mute work here too. No streaks, no guilt notifications.'],
  profile:['Profile','Identity and tribes','Your record of sides taken shows which team you lean toward. The taste seam compares you with the crowd.'],
  debate:['Debate','Commitment first','Results, category splits and the thread unlock only after you pick. Changing your mind is public.','Peak and end','Every debate ends with a shareable result card.'],
  film:['Film','Authority','Critic and creator takes carry badges and outlet names, so you can weigh who is speaking.'],
  user:['Profile','Follow graph','Following someone changes the Home feed immediately.'],
  chat:['Messages','Safety','Report, block and mute are one tap away.']
};

/* Poster images: Wikipedia film infobox thumbnails (fair-use posters, shown for identification).
   In the real build these come from TMDB (attribution required). Missing ones fall back to grain tiles. */
const POSTERS=new Set(['inception','interstellar','dune2','parasite','eeaao','br2049','tdk','fury','pastlives','drive','arrival','whiplash','mulholland','heat','oppenheimer']);
const TITLECARD=new Set(['succession','bear']); /* Wikipedia only has a title card for these two */
