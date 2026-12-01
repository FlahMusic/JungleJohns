// ---------- brains: every shopper has a vibe, needs, and a little life of their own ----------
// needs fill up while they're in the store (bladder, hunger, boredom, wanting to talk to somebody; booze wears off).
// every time a shopper finishes something they pick what's next: how bad they need it + what their vibe is into + a
// little chaos. the shopping list is just one of the options. about-to-piss-yourself cuts the line.
const rr = (a, b) => a + Math.random() * (b - a);

const VIBES = {
  gymbro: { tag: 'gym bro', rate: { pee: 1.2, hunger: 1.8, bored: 1, social: 1.4 }, likes: { samples: 3, flex: 5, hangout: 2, phone: 1, lurk: 1.5, gawk: 1, hide: 0.5, smoke: 0.3 },
    mutter: ["day 4 of my all meat diet. havent shit since tuesday. this is what greatness feels like", "i could deadlift that lion. not the lion. the whole store. maybe", "every day is chest day if u lie to urself", "protein in this? no? then its not food bro its a snack for losers",
      "my girl says i love the gym more than her. shes right. the gym never cheated on me with a guy named brayden", "i took pre workout to come grocery shopping. my heart is doing a drum solo", "creatine. creatine. where tf is the creatine",
      "if i dont eat 400 grams of protein today i literally shrink. its science. i read it on a forum", "i dont skip leg day. leg day skips me", "my resting heart rate is 190. thats how u know its working"],
    hi: ["yo whats good wizard. u lift? u dont lift. its ok. not everybody can be a god", "bro how much u bench. dont answer. i can see it. its like 95", "bro this store got raw eggs. not cartons. like a bucket", "bro ur hat is mid but ur calves are crazy. skating?"],
    phone: [["yo bro", "no bro", "BRO", "bro listen. listen bro. LISTEN BRO", "...bro", "aight love u bro. no homo. little homo. bye"], ["mom i need u to venmo me for chicken", "its for my GAINS mom", "no i cant get a job its bulking season", "ok love u. send it before 3 or i atrophy"]] },
  winemom: { tag: 'wine mom', rate: { pee: 1.4, hunger: 0.8, bored: 1.2, social: 1.6 }, likes: { drink: 5, hangout: 3, phone: 3, samples: 1, gawk: 1, complain: 1 },
    mutter: ["its noon somewhere. its noon HERE actually. thats the point", "live laugh leave me the fuck alone", "my book club hasnt read a book since 2017. we just drink and talk about deborahs husband",
      "if my kids call im in a tunnel. im always in a tunnel", "this pinot has notes of cherry and i dont care what u think", "mommy is gonna be SO relaxed by soccer practice",
      "i dont have a drinking problem i have a drinking solution. i saw it on a towel", "i deserve this. i deserve ALL of this", "my husband thinks im at pilates. pilates is a wine i made up"],
    hi: ["hiii. which way to the wine. dont say it like that. say it nice", "omg ur so cute in that hat. my ex husband had a hat. he was a piece of shit tho", "do u guys card? please card me. i need this today"],
    phone: [["hi linda. no im not drinking. im at the grocery store. its a coincidence", "she SAID that? at the BAKE SALE?", "well u tell her that her lemon bars taste like a divorce", "...no YOU hang up first", "ok bye love u. ugh. bitch"]] },
  stoner: { tag: 'stoner', rate: { pee: 1, hunger: 2.6, bored: 0.7, social: 1 }, likes: { graze: 4, gawk: 4, samples: 2, nap: 1.5, hangout: 2, smoke: 2, theater: 2 },
    mutter: ["dude what if the lion is the real customer and we're the animatronics", "im not high im just really into this cereal box rn", "how much for the whole bulk bin. like the bin too", "the snacks are looking at me bro. the snacks KNOW",
      "i came here for one thing and i forgot what it was but i bet its in snacks", "the lights in here are so loud", "a grocery store is just a museum u can eat if u think about it", "is it weird im having an emotional moment with this mango",
      "what if cereal is just soup. what if im soup", "i been in this aisle for 20 minutes and its been the best 20 minutes of my life"],
    hi: ["duuude. wizard. ur hat is so sick. can i touch it. i wont touch it. i might touch it", "yo do u ever think about how cheese is just milk that gave up", "hey man where do u keep the... uh... the thing. the snack. the main one"],
    phone: [["yo", "yo", "...", "wait who called who", "haha. haha. yeah", "ok im gonna go now. or are u gonna go. wait. are u still there. hello"]] },
  doomer: { tag: 'doomer', rate: { pee: 0.9, hunger: 0.8, bored: 1.5, social: 0.5 }, likes: { mope: 5, nap: 2, theater: 2, smoke: 2, phone: 1 },
    mutter: ["we're all gonna die and i still have to buy paper towels", "the planet is on fire and they still wrap one cucumber in four layers of plastic", "i make 31k a year. this cheese is 19 bucks. im gonna buy it and eat it in my car and dissociate",
      "my rent went up 400 bucks. my landlord bought a boat. i saw him in it. he waved", "every year the cereal box gets smaller and the sadness gets bigger", "they say its the best time to be alive. who is they. i want names",
      "im not depressed im just accurate", "ate a whole rotisserie chicken in the parking lot yesterday. felt nothing", "my retirement plan is a car accident"],
    hi: ["oh. a wizard. cool. can u make me not exist. no? whatever", "hey. dont ask how im doing. u know how im doing", "nice store. shame about everything else"],
    phone: [["hi mom", "no im not getting out there", "the job market is a hostage situation mom", "i KNOW tyler bought a house. tylers dad is a dentist", "ok. love u too. bye"]] },
  goblin: { tag: 'sample goblin', rate: { pee: 1, hunger: 2.2, bored: 1, social: 0.6 }, likes: { samples: 8, graze: 3, lurk: 0.5 }, max: 7,
    mutter: ["free is my favorite flavor", "one more cube of gouda and i break even on gas", "i wore the big pockets today. the sample pockets", "this is my lunch. this is my dinner. this is my retirement plan",
      "banned from two costcos. this is my costco now", "sample number fourteen. somebody write this down", "if u dont want me to take nine then dont put out nine"],
    hi: ["are u giving out samples. u look like u give out samples", "hey wizard. whats free today. dont lie to me", "im not here to buy anything. im here to graze. like a deer with a coupon"],
    phone: [["cant talk. sample lady just came out", "the PRETZEL dip, carol", "i'm going in. if i dont come back tell my kids i died doing what i loved. stealing"]] },
  conspiracy: { tag: 'conspiracy guy', rate: { pee: 1, hunger: 1, bored: 1.2, social: 1.3 }, likes: { lurk: 3, hangout: 2, complain: 2, gawk: 2, phone: 2, theater: 2 },
    mutter: ["the fluoride is in the cheese now. thats why its orange", "birds arent real and neither is the deli guy", "every barcode is 666 if u add it right. i add it right", "the lion is a fed. ive seen the antenna",
      "they put microchips in the gacha capsules. i ate one to check. im fine. im FINE", "chemtrails taste like ranch. dont ask how i know", "they put the milk in the back so u walk past the lizard propaganda",
      "the moon landing was faked but the moon is real. the moon is a cop"],
    hi: ["dont look at the camera. look at me. no. look at the cheese", "u work here? who do u REALLY work for", "wizard. good. ur one of us. the hat blocks the signals"],
    phone: [["they're listening right now", "HI GUYS. FUCK YOU GUYS", "no i didnt take my meds. the meds are the PLAN, todd", "meet me at the big cheese. come alone. bring chips"]] },
  influencer: { tag: 'influencer', rate: { pee: 1, hunger: 0.6, bored: 2, social: 2 }, likes: { film: 6, gawk: 2, hangout: 2, phone: 2, samples: 0.5 },
    mutter: ["this lighting is so mid. this lighting is gonna cost me followers", "if i dont post today i literally dont exist", "i have 900 followers and like 600 are bots and 2 are my mom",
      "this sauce is gonna be my brand deal i can feel it", "my therapist says i perform my life. thats why i filmed the session", "everyone here is so ugly. its perfect content", "i havent eaten since my last ad read"],
    hi: ["omg can u be in my video? do a funny wizard thing. no. funnier", "hiii im kind of a big deal on tiktok. like 900 followers. dont be weird", "do u guys pay influencers? ill post ur lion for 40 bucks and a cheese"],
    phone: [["babe im at the grocery store doing a collab", "a collab with the STORE. obviously", "no they dont know yet", "babe u ruined my aura. bye"]] },
  divorcedad: { tag: 'divorced dad', rate: { pee: 1.2, hunger: 1.2, bored: 1, social: 1.3 }, likes: { hide: 4, drink: 3, phone: 3, hangout: 2, samples: 1.5, lurk: 1 },
    mutter: ["weekend dad. got em till sunday at 6. im taking em to the store. that counts", "my ex wife got the house, the dog, and the guy who fixed our gutters", "put a ninja blender on my credit card at 2am. i am a changed man",
      "my lawyer says dont say anything in public so im just thinking really loud", "gonna make a cheese board and eat it alone watching dateline", "my apartment has one fork. im buying a second fork. we're dating again baby",
      "she says i was emotionally unavailable. i was at the bar. emotionally", "got a new truck. its huge. it doesnt fix anything but its huge"],
    hi: ["hey chief. u married? dont. trust me. dont", "boss man. wheres the beer cave. i need to stand in it and think", "hows it going? me? great. GREAT. i live in an extended stay now. free waffles"],
    phone: [["its DAVE", "yes i got the kids. no theyre not here. theyre in the CAR", "the windows are DOWN, linda", "well u married me so whose fault is that", "tell ur mom she still owes me a crockpot. bye"]] },
  karen: { tag: 'karen', rate: { pee: 1.1, hunger: 0.8, bored: 1.3, social: 1 }, likes: { complain: 6, lurk: 3, phone: 2, samples: 1 },
    mutter: ["this whole store is a lawsuit waiting to happen and im gonna be the lawsuit", "ive left 400 one star reviews this year. im on a roll", "i have a coupon from 2009 and i WILL be using it",
      "they moved the layout again just to hurt me specifically", "my essential oils are wearing off. i can feel the toxins coming back", "i need everyone in this aisle to stop breathing so loud", "i dont need help. i need someone to BLAME"],
    hi: ["finally. someone. ive been standing here for TWO minutes", "are u the manager? u look like a kids drawing of a manager", "i want to speak to whoever designed this floor plan and then i want them arrested"],
    phone: [["im at that STUPID jungle store", "they dont carry my kombucha. the GINGER one", "i told the boy in the hat. he just STARED at me", "im emailing corporate. im emailing ALL the corporates", "no i will NOT calm down, mother"]] },
  nerd: { tag: 'nerd', rate: { pee: 1, hunger: 1.3, bored: 1.4, social: 0.8 }, likes: { cards: 5, gacha: 4, gawk: 2, hangout: 2, theater: 1, phone: 1 },
    mutter: ["ive beaten dark souls 40 times and i still cant figure out this parking lot", "this store layout is worse than the water temple", "if this was a zelda dungeon the boss key is in the beer cave",
      "my cart wheel sounds exactly like an n64 rumble pak", "ill fight anyone here in melee. fox only. final destination. no items", "peaked at the halo 2 lan party in 2005. everything since has been dlc",
      "the tony hawk 2 soundtrack raised me better than my dad did", "im not lost. im exploring. like the first 6 hours of a bethesda game", "they took the gamecube out of the kiosk at kmart and i never recovered"],
    hi: ["nice hat. +2 int? or are u a strength build with a hat for drip", "do u guys sell a guitar hero controller. i need to prove something to myself", "dont talk to me about the new star wars. im not ready. ill never be ready"],
    phone: [["no YOU listen. the wii u was ahead of its time", "the gamepad was a TABLET in 2012, kevin", "u wanna talk about the virtual boy? u wanna GO there?", "ok fine. we raid at 8. bring snacks. not the spicy ones"]] },
  oldtimer: { tag: 'old timer', old: true, rate: { pee: 2.2, hunger: 0.8, bored: 0.8, social: 1.4 }, likes: { nap: 4, complain: 2, samples: 2, gawk: 2, hangout: 2, theater: 2 },
    mutter: ["my bladder is the size of a walnut and twice as wrinkled", "back in my day we didnt have a lion. we had a man named earl who barked", "everyones on their phone. in my day we ignored each other with NEWSPAPERS",
      "i was at woodstock. i dont remember it but i was there. i have the rash to prove it", "they keep saying the cloud. where is it. whos got my photos", "84 years old and i still dont trust bananas",
      "doctor told me to cut back on salt. doctors dead now. im in the salt aisle", "i have outlived three husbands and a parrot. the parrot was the worst"],
    hi: ["you there. boy. what are you, a magician? do a trick. make my wife come back", "wheres the bathroom. this is urgent. this is the most urgent thing thats ever happened", "i fought in a war, young man. dont remember which. but i won"],
    phone: [["HELLO?", "HELLO???", "i cant hear u, im in a STORE", "no i didnt buy the gift cards. i bought FOUR gift cards", "the nice man from microsoft said it was fine"]] },
  barfly: { tag: 'barfly', rate: { pee: 1.8, hunger: 1, bored: 1.2, social: 1.8 }, likes: { drink: 7, hangout: 3, smoke: 2, lurk: 1 }, max: 6,
    mutter: ["im not drunk im just friendly with gravity", "thats my 4th tasting. im basically a sommelier. im basically french", "i love everybody in this store. except that guy. especially that guy actually",
      "is the floor moving or is that a feature", "drinking alone is sad, thats why i do it in public", "i came here to buy eggs. i have had nine drinks. i have zero eggs", "i aint driving. my sister is. shes also drunk"],
    hi: ["WIZARD. my favorite wizard. my only wizard. lemme buy u a drink. its a grocery store. lemme buy u a ham", "beer is just bread u can drink. i think about it every day", "shhh. im not here. im at work"],
    phone: [["babe im at the store", "the STORE store", "no i only had like three", "three is a NUMBER, babe", "...ok its eleven"]] },
  creep: { tag: 'weird guy', rate: { pee: 1, hunger: 1, bored: 1, social: 1.2 }, likes: { sniff: 5, gawk: 3, lurk: 3, hide: 2, mope: 1 },
    mutter: ["i like to smell the melons. its not weird if u do it with confidence", "the lobsters know my name. i told them. i whispered it", "ive been standing here an hour. nobody noticed. im basically a ghost. a ghost who likes soup",
      "i collect twist ties. i have 4000. im gonna build a man", "i come here for the cold air from the freezers on my neck. its my spa", "every cucumber has a personality. this ones a pervert"],
    hi: ["oh. hello. im not doing anything. im just smelling", "do u ever think the penguins are judging u. they judge me. i deserve it", "u have a very touchable hat"],
    phone: [["hi mom", "im at the store", "yes im wearing the shirt", "no mom i dont want to talk about the incident", "it was ONE lobster"]] },
  crypto: { tag: 'crypto bro', rate: { pee: 1, hunger: 1, bored: 1.4, social: 1.6 }, likes: { phone: 5, smoke: 3, hangout: 3, lurk: 2 },
    mutter: ["down 80 percent this week. its fine. long game. im gonna buy the cheapest cheese", "grocery stores are a ponzi scheme. u buy food then u get hungry AGAIN", "bought a picture of a monkey for 40 grand. now im buying ramen. same energy",
      "web3 is gonna fix grocery stores. dont ask how. ill tell u for 49.99", "i could buy this whole store if my coins didnt go to zero in that one specific hour", "every time i check my wallet a little bird dies"],
    hi: ["yo u take crypto? 4000 jungle tokens for a sandwich. worth nothing today but tomorrow? baby", "u ever think about tokenizing ur lion. fractional lion ownership. im so serious", "u look like a guy who needs passive income"],
    phone: [["sell. SELL", "no dont sell", "ok sell a little", "WHO SOLD", "its fine its fine its fine", "bro can i borrow 200 bucks"]] },
  truecrime: { tag: 'true crime mom', rate: { pee: 1.2, hunger: 0.9, bored: 1, social: 1.4 }, likes: { lurk: 3, phone: 4, hangout: 2, gawk: 1, complain: 1 },
    mutter: ["this is exactly the kind of store where they find a body in the freezer. ive heard 40 podcasts about it", "that man has been in the cereal aisle too long. taking a mental photo", "i know 9 ways to get rid of a body and zero ways to make friends",
      "i fall asleep to murder podcasts. sleep like a baby. a scared baby", "the deli guy has serial killer forearms. im just SAYING", "if i go missing it was the guy smelling melons. write that down"],
    hi: ["hi. just so u know ive memorized ur face. for safety", "do u guys have cameras in the beer cave? asking for a podcast", "u seem nice. thats how they get u"],
    phone: [["im at the jungle store. if i dont call by 3 its the deli guy", "no hes nice. thats how they GET u", "did u hear the new episode? it was the dentist. its ALWAYS the dentist", "ok im in the cereal aisle. remember that. CEREAL AISLE"]] },
  metalhead: { tag: 'music snob', rate: { pee: 1.2, hunger: 1.2, bored: 1.3, social: 1.2 }, likes: { gawk: 2, hangout: 3, smoke: 3, drink: 2, cards: 1, complain: 1 },
    mutter: ["the music in here is a war crime. play slayer. play ANYTHING with a blast beat", "saw tool in 2001. still havent recovered. still dont know what the song was about", "was in a ska band in high school. i have trauma. the trombone guy owes me 60 bucks",
      "in the aeroplane over the sea ruined my life in a good way. cried on a greyhound", "this cart wheel squeaks in drop d. respect", "my band is called goat mortgage. weve played 3 shows. 2 were in my cousins garage",
      "the mars volta is just jazz for guys who got sad in a mall", "if they play a coffeehouse cover of creep one more time im burning this place down"],
    hi: ["yo who picked the store playlist. i wanna talk to that person outside", "u like metal? doesnt matter. ur hat is metal as fuck", "this place is a guitar center for food. everyones touching shit they cant afford"],
    phone: [["dude we need a drummer by friday", "the last one joined a megachurch", "no not THAT church band. a WORSE one", "put a flyer up at guitar center. say no ska no christian rock no dads", "...ok fine dads"]] },
};
const VIBE_W = { adult: { gymbro: 3, winemom: 3, stoner: 3, doomer: 3, goblin: 2, conspiracy: 2, influencer: 2, divorcedad: 3, karen: 2, nerd: 3, barfly: 2, creep: 1.2, crypto: 1.5, truecrime: 2, metalhead: 2.5 },
  old: { oldtimer: 7, karen: 2, conspiracy: 1.5, barfly: 1, goblin: 2.5, creep: 0.6, doomer: 0.6 } };
function pickVibe(type) { const w = VIBE_W[type] || VIBE_W.adult; let tot = 0; for (const k in w) tot += w[k]; let r = Math.random() * tot; for (const k in w) { r -= w[k]; if (r <= 0) return k; } return 'doomer'; }
function brainInit(c) {
  if (c.n || c.type === 'kid') return; const old = c.type === 'old';
  c.vibe = pickVibe(c.type); const V = VIBES[c.vibe]; if (c.p) c.p.vibe = c.vibe;
  c.n = { pee: rr(0, 50) + (old ? 15 : 0), hunger: rr(5, 55), bored: rr(0, 35), social: rr(0, 55), buzz: c.vibe === 'barfly' ? rr(30, 60) : 0 };
  c.lifeN = 0; c.lifeMax = V.max || (1 + Math.floor(Math.random() * 3)); c.mutT = rr(4, 26);
}
function vibeOf(c) { return c && c.vibe && VIBES[c.vibe]; }

// ---------- lines for the needs ----------
const NEED_LINES = {
  pee: ["i gotta piss so bad my eyes are turning yellow", "if i sneeze its over. its all over", "wheres the bathroom. WHERES THE BATHROOM", "im holding it like a hostage", "i shouldnt have had the big gulp. i shouldnt have had the SECOND big gulp", "bladder at 99 percent. this is not a drill"],
  hunger: ["im so hungry i could eat the lion. raw. while its singing", "my stomach just said something in latin", "im gonna eat something off the shelf and act like i didnt", "i could eat a whole ham. like a cartoon dog", "if i dont eat in 5 minutes im gonna start a war"],
  bored: ["this is the most boring adventure of my life and ive been to a timeshare pitch", "somebody start a fight. please. anything", "im so bored im reading the ingredients on a candle", "i need something to happen. anything. a fire. a small one"],
  buzz: ["i love this store. i love this STORE. im gonna marry this store", "who moved the floor", "*hic*", "everybody in here is so beautiful. except u. ur ok", "i can see the music"],
};
const PEE_RUN = ["GOTTA PISS GOTTA PISS GOTTA PISS", "MOVE. MOVE. EMERGENCY", "OUTTA THE WAY IM NOT GONNA MAKE IT", "*speedwalking like a cartoon*", "dont talk to me. dont look at me. im holding the dam"];
const PEE_KNOCK = ["HURRY UP IN THERE", "*bangs on the door* ITS AN EMERGENCY", "what are u doing in there, writing a NOVEL?", "im gonna pee in a cereal box. i swear to god", "*potty dance intensifies*"];
const PEE_BUSY = ["OCCUPIED", "GO AWAY IM HAVING A MOMENT", "five more minutes. maybe ten. maybe a lifetime", "theres someone in here. its me. im someone"];
const PEE_INSIDE = ["*the sound of a man losing a war*", "oh god. oh GOD", "theres no toilet paper. theres a menu. im using the menu", "who wrote gus was here on the wall. gus. GUS",
  "this porta potty is nicer than my apartment", "*flush* *flush* *flush* ...*flush*", "ok who brought a phone in here. oh its me. hi mom", "*grunting like a tennis player*", "i can hear the lion singing from in here. this is my church now"];
const PEE_OUT = ["dont go in there. i mean it. give it an hour", "that was a religious experience", "i left a review. on the wall", "im a new man. a lighter man", "i forgot to wash my hands. anyway. sample time", "somebody light a match. light the whole store"];
const PEE_ACCIDENT = ["oh no", "...dont look at me", "this never happened", "it's sweat. its leg sweat", "im gonna go live in the woods now", "i didnt make it. tell my kids i tried"];
const PEE_CROWD = ["did he just piss himself", "DUDE", "oh he's FUCKING DONE", "somebody get a mop. and a priest", "thats a puddle with a STORY", "i saw nothing. i saw EVERYTHING"];

// ---------- landmarks people stop and stare at ----------
const GAWK = {
  elvis: { lines: ["hes singing to me. specifically me", "ive seen this lion more than ive seen my own dad", "the lion has better pipes than the last three guys i dated", "if that lion was a man id leave my husband"], emo: 'note' },
  bigcheese: { lines: ["thats a lot of cheese for one cheese", "i wanna lay on it", "i would let that cheese ruin my life", "imagine the fart that cheese could make", "thats bigger than my apartment and it smells better"], emo: 'heart' },
  penguin: { lines: ["those penguins have seen things", "a penguin in ohio is the most ohio thing ive ever seen", "i asked the penguin out. it said no. it didnt say anything. same thing", "that penguin looks like my divorce lawyer"], emo: 'eyes' },
  pond: { lines: ["the hippo looks like my uncle at a pool party", "is that water real. im gonna drink it. im not gonna drink it. i might", "this jungle scene is more nature than ive seen all year", "i threw a penny in. i wished for a different life"], emo: 'q' },
  rhino: { lines: ["the rhino has a better body than me and its fiberglass", "i would die for that rhino", "why is there a rhino. dont tell me. i dont want to know"], emo: 'shock' },
  tank: { lines: ["free them. FREE THEM", "that lobster has seen some shit", "im gonna name that one gary and then eat him", "the fish are judging me. they have no eyelids. they judge 24 7", "that lobster looks like it wants to fight me. lets go buddy"], emo: 'eyes' },
  giraffe: { lines: ["theres a fake giraffe in the parking lot and its the most relatable thing in ohio", "giraffe. why. why giraffe"], emo: 'q' },
  monorail: { lines: ["a monorail. in a grocery store. this is the dumbest thing ive ever loved", "i wanna ride it naked. not naked. a little naked"], emo: 'bulb' },
};
function gawkTargets() {
  const out = []; const add = (key, x, y) => out.push({ key, x, y });
  if (W.spots.elvis) add('elvis', W.spots.elvis[0], W.spots.elvis[1] + 0.4); if (W.spots.bigcheese) add('bigcheese', W.spots.bigcheese[0], W.spots.bigcheese[1] + 0.4);
  for (const o of W.objs) { if (o.type === 'penguin' || o.type === 'rhino' || o.type === 'giraffe') add(o.type, o.x, o.y + 1.2); else if (o.type === 'pond') add('pond', o.x + 2, o.y + o.h + 0.2); }
  for (const t of W.tanks || []) if (Math.random() < 0.25) add('tank', t.x, t.y + 1.2);
  return out.filter(t => t.x < SW - 1); // not the secret rooms past the east wall
}
function openNear(x, y, rad = 3, outdoorOk = true) { // nearest walkable tile to a point
  let best = null, bd = 1e9; const fx = Math.floor(x), fy = Math.floor(y);
  for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) { const tx = fx + dx, ty = fy + dy; if (!inb(tx, ty) || W.solid[idx(tx, ty)]) continue; if (!outdoorOk && W.outdoor[idx(tx, ty)]) continue; const d = Math.hypot(dx, dy) + (dy < 0 ? 0.3 : 0); if (d < bd) { bd = d; best = [tx, ty]; } }
  return best;
}
function smokeSpots() { // out in the lot, near a door
  if (W._smokeFor === W.objs && W._smoke) return W._smoke; const out = [];
  for (const d of [W.spots.mainDoorIn, W.spots.exitIn, W.spots.sideDoorIn]) { if (!d) continue; for (let dy = -7; dy <= 7; dy++) for (let dx = -7; dx <= 7; dx++) { const tx = Math.floor(d[0]) + dx, ty = Math.floor(d[1]) + dy, r = Math.hypot(dx, dy); if (r < 2.5 || r > 7 || !inb(tx, ty) || W.solid[idx(tx, ty)] || !W.outdoor[idx(tx, ty)]) continue; out.push([tx, ty]); } }
  W._smoke = out; W._smokeFor = W.objs; return out;
}
function restrooms() { return W.objs.filter(o => o.type === 'restroom' && o.x < SW); }
function nearestRestroom(c) { let best = null, bd = 1e9; for (const o of restrooms()) { const d = Math.hypot(o.x * T - c.x, o.y * T - c.y) + (o.occ && alive(o.occ) ? 6 * T : 0); if (d < bd) { bd = d; best = o; } } return best; }

// ---------- what a shopper can do besides shop ----------
const SAMPLE_GIVE = {
  Gus: ["one cube. ONE. this isnt a buffet, its a temple", "here. its a 3 year cheddar. older than ur last relationship", "eat it slow. that cheese has a family"],
  Rosa: ["here baby. eat. ur too skinny. ur too fat. eat", "fresh bread. if u tell me its dry ill hit u with a baguette", "take two. i dont care. sal hates when i give two"],
  Sal: ["mortadella. it means death meat. i made that up. its delicious", "here. if u like it tell rosa its from MY nonna", "one slice. dont stand there chewing at me"],
  Marlene: ["shrimp. dont ask how long its been out", "here hon. it was alive this morning. it had dreams", "smoked salmon. like my second husband. salty and gone"],
  Hank: ["here. a grape. ONE grape. thats a sample", "eat this peach and tell me god aint real", "i grew this. not really. but i stared at it a lot"],
  Trixie: ["sour belt! itll strip the enamel right off ur teeth! enjoy!", "candy for the big kid! u look like u need it! u look like shit!"],
  'Diablo Dave': ["ghost pepper on a cracker. sign this waiver first. kidding. theres no waiver. theres no god", "carolina reaper. its called the reaper for a REASON, sweetheart", "the one with the skull. go on. be a man. or a woman. either way u'll be crying"],
  Philippe: ["a little tasting pour. sip it. dont SHOOT it. this isnt a frat house", "notes of oak and regret. like me"],
};
const GOBLIN_NAG = ["thats ur sixth one. get a job", "i KNOW u were here 5 minutes ago. i remember the shirt", "im cutting u off. ur cut off. go home", "do u have a family? go eat with THEM", "sir this is a sample. not a lifestyle", "i'm calling security. we dont have security. im calling hank"];
const HOT_REACT = ["MY MOUTH IS A CRIME SCENE", "OH GOD OH FUCK OH GOD", "i can see my ancestors. theyre disappointed", "MY ASSHOLE IS GONNA REMEMBER THIS", "MILK. MILK. SOMEBODY GIVE ME A COW", "i can taste colors. the color is pain"];
const SMOKE_LINES = ["*vapes a cloud the size of a minivan*", "my vape tastes like blue. just blue", "6th smoke break and i dont even work here", "dont tell my kids i smoke. they think i just stand outside and cough", "*hits the vape like its an oxygen mask*", "i quit smoking. i quit like 40 times"];
const DRINK_LINES = ["one mai tai-tanic please. make it sink", "whats ur strongest drink. no. stronger. what about that one. whats that. ok that", "*downs it in one gulp*", "this is my dinner. and breakfast. its a brunch situation", "put it on my tab. i dont have a tab. start one. call it a tab"];
const DRUNK_LINES = ["I LOVE U ALL", "*sings don't stop believin very badly*", "who wants to fight. nobody? COWARDS", "im gonna call my ex. im calling my ex. somebody stop me. dont stop me", "i can do a backflip. watch. dont watch", "THIS IS THE BEST GROCERY STORE IN THE WORLD AND IM GONNA PUKE"];
const NAP_LINES = ["*snores like a leaf blower*", "zzz... no mom i dont wanna go to school...", "*sleep talking* the cheese... the cheese knows...", "*drools on the seat*", "zzz... five more minutes... five more years..."];
const THEATER_LINES = ["this movie is just a guy talking about pickles for 40 minutes and im riveted", "best movie ive seen all year and ive seen dune", "i came in here to sit down and now im emotionally invested in jungle john", "*farts in the dark theater and acts like it was the movie*"];
const MOPE_LINES = ["im just gonna stand here in the cold till i feel something", "the freezer door fogged up and i drew a sad face. its me", "frozen peas. same as me. frozen. peas", "i wonder if i could live in the ice cream case", "nobody would notice if i climbed in here. thats the sad part"];
const HIDE_LINES = ["im not hiding. im cooling down. emotionally", "the beer cave is the only place nobody asks me for anything", "this is my man cave now. a man cave inside a beer cave", "if my wife calls im in a meeting. with beer"];
const FLEX_LINES = ["*flexes at his reflection in the freezer door*", "look at that. LOOK at it. thats art", "rate my pump 1 to 10. its a 10. dont answer", "*kisses his own bicep*", "bro i'm so swole the cereal is intimidated"];
const SNIFF_LINES = ["*smells a melon for way too long*", "*sniffs a cucumber with his eyes closed*", "these peaches smell like 1997", "*caresses an eggplant and makes eye contact with you*"];
const SNIFF_HANK = ["HEY. that melon has a FAMILY", "sir. stop. smelling. my. produce", "if u lick it u bought it, freak", "i see u. i ALWAYS see u, melon man"];
const FILM_LINES = ["hey guys welcome back to my channel", "*does a dance that was popular 3 weeks ago*", "jungle vibes!! JUNGLE VIBES!! ok one more take", "*films herself eating a raw lemon for content*", "smash that like or i swear to god"];
const FILM_CROWD = ["get out of the way, bitch, im shopping", "nobody cares", "is she ok", "she's been doing that dance for 20 minutes", "ill smash something"];
const CARD_LINES = ["that card is BANNED, kyle", "i didnt pay 400 bucks for this deck to lose to a guy who smells like doritos", "my deck is called 'divorce'. its very aggressive", "i judge u. i judge ur deck. i judge ur MOM", "this is the most important moment of my life"];
const GACHA_LINES = [["*gets the rare one* YES. YES. MOM, I DID IT", 'cash'], ["*gets the same duck for the 9th time* FUCK THIS DUCK", 'swear'], ["*feeds in $40 in quarters* i can stop whenever i want", 'sweat'], ["i got a little sushi with a face. i love him. hes my son now", 'heart']];
const GRAZE_LINES = ["*eats gummy bears out of the bin with his bare hand*", "*grabs a fistful of trail mix and eats it like popcorn*", "*eats a grape. eats another grape. eats the whole bunch*", "its not stealing if its in my stomach. thats the law"];
const COMPLAIN = [
  ["i want to return this yogurt. i ate it but i didnt LIKE it", "ma'am thats an empty cup", "and whose fault is that"],
  ["ur lion sang at my son and now he wants to be a singer. i want compensation", "lady, the lion's been singing since 1982", "well hes ruined my son's future in accounting"],
  ["somebody threw a tomato at me in the cheese shop", "was it the guy in the wizard hat?", "...yes", "yeah he does that"],
  ["i want a refund on my emotional damages", "we dont do that", "u should START doing that"],
  ["ur bathrooms are porta potties", "they're FAMOUS porta potties", "i dont care how famous they are. they have a PERSONALITY"],
  ["this cheese smells like feet", "its a washed rind. its SUPPOSED to", "well SO ARE MY FEET and nobody charges $19 a pound for those"],
];
const LURK_FAN = ["ur the wizard from the commercial right?", "can i get a pic. no flash. ok flash", "my kid thinks ur magic. are u magic? prove it", "how fast can u go on those. go fast. go faster", "ur my favorite employee and i dont even know ur name"];
const LURK_HATE = ["im gonna follow u until u give me a coupon", "i saw u throw a tomato at a guy. im building a case", "u skate like a guy who peaked in 6th grade", "i know where u live. its here. u live here", "walk slower. i have bad knees and a grudge"];
const LURK_DONE = ["fine. ill leave u alone. for now", "...hes so fast. like a disappointing rocket", "ok im tired. ill stalk u tomorrow", "this isnt over, gandalf"];

const LIFE = {
  pee: { busy: ["CANT TALK. GOTTA PISS", "not now. NOT NOW", "im gonna pee on u if u keep talking"],
    pick: c => { const o = nearestRestroom(c); if (!o) return null; return { tgt: openNear(o.x, o.y + 1, 2), o }; },
    dur: [6, 11],
    start(c, d) { const o = d.o; if (o.occ && o.occ !== c && alive(o.occ) && o.occ.hidden) { d.wait = true; c.timer = 25; c.x += 13; c.y += 6; c.dir = 'left'; bubble(c, bagPick('pee_knock', PEE_KNOCK), 2.5, 'mad'); emote(c, 'sweat', 3); c.hopT = 1.2; return; } this.enter(c, d); },
    enter(c, d) { d.wait = false; d.o.occ = c; c.hidden = true; c.timer = rr(6, 11); c.rush = false; d.next = 1.5; },
    tick(c, dt, d) {
      if (d.wait) { if (!(d.o.occ && alive(d.o.occ) && d.o.occ.hidden)) return this.enter(c, d); if ((d.knock = (d.knock || 0) - dt) <= 0) { d.knock = 3.5; bubble(c, bagPick('pee_knock', PEE_KNOCK), 2.6, 'mad'); c.hopT = 0.8; if (Math.random() < 0.5) bubble(d.o.occ, bagPick('pee_busy', PEE_BUSY), 2.4); } c.n.pee = Math.min(c.n.pee + dt * 0.5, d.knock > 3 && Math.random() < 0.004 ? 100 : 99.9); if (c.n.pee >= 100) { peeAccident(c); c.timer = 0; } return; }
      if ((d.next -= dt) <= 0) { d.next = rr(2.5, 4); if (Math.random() < 0.55) bubble(c, bagPick('pee_inside', PEE_INSIDE), 2.6); }
    },
    end(c, d) { if (d.o.occ === c) d.o.occ = null; c.hidden = false; if (!d.wait) { c.n.pee = 0; if (Math.random() < 0.45) bubble(c, bagPick('pee_out', PEE_OUT), 3); if (Math.random() < 0.3) { emote(c, 'stink', 4); crowdNear(c.x, c.y, 5 * T, 2).forEach(o => { if (o !== c) { emote(o, Math.random() < 0.3 ? 'puke' : 'stink', 2.5); moodHit(o, -3); } }); } } },
  },
  samples: { busy: ["mouth full. mmf. MMF", "hold on im sampling", "back of the line, wizard"],
    pick: c => { const gs = (W.givers || []).filter(g => SAMPLE_GIVE[g.gv.name] && DEPT[g.gv.dept] && deptOpen(DEPT[g.gv.dept]) && !(c.sampledFrom || {})[g.gv.name]); const g = gs.length && pick(Math.random, gs); if (!g) return null; const fr = (W.fronts[g.gv.dept] || []).slice().sort((a, b) => Math.hypot(a[0] - g.o.x, a[1] - g.o.y) - Math.hypot(b[0] - g.o.x, b[1] - g.o.y))[0]; const t = fr || openNear(g.o.x, g.o.y + 1, 2); return t && { tgt: [t[0], t[1]], g }; },
    dur: [3, 5],
    start(c, d) { const g = d.g, nm = g.gv.name; c.sampledFrom = c.sampledFrom || {}; c.sampledFrom[nm] = 1; RT.goblinN = RT.goblinN || {}; const k = c.id; const n = (c.samples = (c.samples || 0) + 1);
      sayStaff(g.o, c.vibe === 'goblin' && n >= 3 ? bagPick('goblin_nag', GOBLIN_NAG) : pick(Math.random, SAMPLE_GIVE[nm]), 3); c.n.hunger = Math.max(0, c.n.hunger - 22); moodHit(c, 4);
      if (nm === 'Diablo Dave') { d.hot = true; RT.timers = RT.timers || []; RT.timers.push({ t: 1.4, f: () => { if (!alive(c)) return; emote(c, 'fire', 3); bubble(c, bagPick('hot_react', HOT_REACT), 3, 'mad'); c.hopT = 1.5; c.n.pee = Math.max(c.n.pee, 88); } }); }
      else if (Math.random() < 0.4) RT.timers.push({ t: 1.5, f: () => alive(c) && bubble(c, pick(Math.random, ["mmm. thats the stuff", "oh thats good. thats SO good", "*chews with his mouth open at you*", "i'll take nine", "tastes like free"]), 2.6) });
      if (nm === 'Philippe') c.n.buzz += 15; },
  },
  smoke: { busy: ["*blows vape in ur face* sup", "on break. i dont work here. still on break", "gimme a sec. im nicotining"],
    pick: c => { const s = smokeSpots(); return s.length ? { tgt: pick(Math.random, s) } : null; }, dur: [9, 15],
    start(c) { c.dir = pick(Math.random, ['down', 'left', 'right']); bubble(c, bagPick('smoke_lines', SMOKE_LINES), 3); emote(c, 'cloud', 3); },
    tick(c, dt, d) { if ((d.puff = (d.puff || 1.5) - dt) <= 0) { d.puff = rr(2.5, 4); emote(c, 'cloud', 2.4); if (Math.random() < 0.3) bubble(c, pick(Math.random, SMOKE_LINES.concat(vibeOf(c).mutter)), 3); } },
    end(c) { c.n.bored = Math.max(0, c.n.bored - 30); },
  },
  phone: { busy: ["IM ON THE PHONE", "*holds up one finger at you for 40 seconds*", "can u not see im on a call?"],
    pick: c => { const V = vibeOf(c); if (!V.phone) return null; return { tgt: null, script: pick(Math.random, V.phone) }; },
    dur: [1, 1],
    start(c, d) { c.timer = d.script.length * 2.6 + 0.6; d.i = 0; d.next = 0; c.dir = 'down'; crowdNear(c.x, c.y, 5 * T, 2).forEach(o => { if (o !== c && Math.random() < 0.6) emote(o, 'eyes', 2); }); },
    tick(c, dt, d) { if ((d.next -= dt) <= 0 && d.i < d.script.length) { d.next = 2.6; bubble(c, d.script[d.i++], 2.5, /[A-Z]{3}/.test(d.script[d.i - 1]) ? 'mad' : 'say'); c.dir = pick(Math.random, ['down', 'left', 'right', 'down']); } },
    end(c) { c.n.social = Math.max(0, c.n.social - 40); },
  },
  gawk: { busy: ["shh. im looking", "dont block my view", "can u believe this place"],
    pick: c => { const ts = gawkTargets().filter(t => !(c.gawked || {})[t.key]); const t = ts.length && pick(Math.random, ts); if (!t) return null; const tile = openNear(t.x, t.y, 2); return tile && { tgt: tile, key: t.key }; },
    dur: [4, 7],
    start(c, d) { (c.gawked = c.gawked || {})[d.key] = 1; const G = GAWK[d.key]; c.dir = 'up'; emote(c, G.emo, 2.5); if (Math.random() < 0.7) bubble(c, pick(Math.random, G.lines), 3.2); if (d.key === 'elvis') startElvis(false) || 0; c.n.bored = Math.max(0, c.n.bored - 35); moodHit(c, 3);
      if (d.key === 'bigcheese' && (c.vibe === 'creep' || c.vibe === 'stoner') && Math.random() < 0.5) RT.timers.push({ t: 2, f: () => { if (!alive(c)) return; bubble(c, '*licks the big cheese*', 2.5); emote(c, 'heart', 2); const g = (W.givers || []).find(g => g.gv.name === 'Gus'); if (g) sayStaff(g.o, pick(Math.random, ["HEY. HEY. NO LICKING THE CHEESE", "SIR. that cheese is older than YOU", "im gonna kill him. boss hold my apron"]), 3); } }); },
  },
  drink: { busy: ["*hiccup* hey buddy", "lemme finish my drink. its my 4th. its my FIRST", "im busy getting drunk at a grocery store. respect the process"],
    pick: c => { const t = randomZoneTile(['tiki', 'tasting'].filter(z => DEPT[z])); return t && { tgt: t }; }, dur: [6, 10],
    start(c) { c.dir = 'up'; bubble(c, bagPick('drink_lines', DRINK_LINES), 3); const p = 9; addMoney(p, c.x, c.y - 26); RT.day.extra += p; c.n.buzz += rr(25, 40); emote(c, 'note', 2); },
    end(c) { c.n.bored = Math.max(0, c.n.bored - 25); if (c.n.buzz > 75 && Math.random() < 0.5) { bubble(c, bagPick('drunk_lines', DRUNK_LINES), 3); emote(c, 'dizzy', 2.5); } },
  },
  graze: { busy: ["*mouth full of gummy bears* whuh", "im eating. go away. im eating ur inventory", "dont tell nobody"],
    pick: c => { const z = ['bulk', 'candy', 'produce', 'olive'].filter(z => DEPT[z] && deptOpen(DEPT[z])); const t = z.length && randomZoneTile(z); return t && { tgt: t }; }, dur: [4, 7],
    start(c, d) { bubble(c, bagPick('graze_lines', GRAZE_LINES), 3); c.n.hunger = Math.max(0, c.n.hunger - 40); const zn = custZone(c), g = (W.givers || []).find(g => g.gv.dept === zn);
      if (g && Math.random() < 0.7) RT.timers.push({ t: 2, f: () => { if (!alive(c)) return; sayStaff(g.o, pick(Math.random, ["HEY. are u gonna PAY for those?", "thats not a buffet, its a BIN", "i see u eating my inventory, raccoon", "every handful is a dollar. i'm counting. i have a notebook"]), 3); emote(c, 'sweat', 2); if (Math.random() < 0.4) RT.timers.push({ t: 1.6, f: () => alive(c) && bubble(c, pick(Math.random, ["sue me", "its a SAMPLE", "i'll pay for it later. i wont", "*keeps eating while making eye contact*"]), 2.6) }); } }); },
  },
  nap: { busy: ["zzz... *swats at u*", "...wha. who. mom?", "*snores louder at u*"],
    pick: c => { const seats = W.objs.filter(o => (o.type === 'seat' || o.type === 'chair') && !o.napper && o.x < SW); const s = seats.length && pick(Math.random, seats); if (s) return { tgt: [s.x, s.y], seat: s }; const ch = (W.chairs || []).filter(x => !x.cust); const h = ch.length && pick(Math.random, ch); return h && { tgt: [h.x, h.y], chair: h }; },
    dur: [14, 24],
    start(c, d) { if (d.seat) d.seat.napper = c; if (d.chair) d.chair.cust = c; c.dir = 'up'; emote(c, 'zzz', 3); },
    tick(c, dt, d) { if ((d.z = (d.z || 2) - dt) <= 0) { d.z = rr(3, 5); emote(c, 'zzz', 3); if (Math.random() < 0.35) bubble(c, bagPick('nap_lines', NAP_LINES), 2.8); } },
    end(c, d) { if (d.seat) d.seat.napper = null; if (d.chair && d.chair.cust === c) d.chair.cust = null; c.n.bored = 0; if (Math.random() < 0.4) bubble(c, pick(Math.random, ["...where am i", "how long was i out. what year is it", "i had a dream the lion was my dad", "best sleep ive had since the divorce"]), 3); },
  },
  theater: { busy: ["shhh. its the good part", "the movies on. have some respect", "this is my church"],
    pick: c => { if (!DEPT.theater) return null; const seats = W.objs.filter(o => o.type === 'seat' && !o.napper && W.zone[idx(o.x, o.y)] === DEPTS.indexOf(DEPT.theater)); const s = seats.length && pick(Math.random, seats); return s && { tgt: [s.x, s.y], seat: s }; },
    dur: [10, 16],
    start(c, d) { d.seat.napper = c; c.dir = 'up'; },
    tick(c, dt, d) { if ((d.z = (d.z || 2.5) - dt) <= 0) { d.z = rr(4, 6); const r = Math.random(); if (r < 0.3) { bubble(c, bagPick('theater_lines', THEATER_LINES), 3); } else if (r < 0.45) { emote(c, 'stink', 3); crowdNear(c.x, c.y, 4 * T, 2).forEach(o => o !== c && emote(o, 'puke', 2)); } else if (r < 0.65) emote(c, pick(Math.random, ['tears', 'shock', 'zzz', 'heart']), 2.5); } },
    end(c, d) { d.seat.napper = null; c.n.bored = 0; moodHit(c, 5); },
  },
  mope: { busy: ["leave me alone. im being cold", "im having a moment with the peas", "go away. let me be sad in the freezer light"],
    pick: c => { const t = randomZoneTile(['frozen', 'dairy'].filter(z => DEPT[z])); return t && { tgt: t }; }, dur: [7, 12],
    start(c) { c.dir = 'left'; bubble(c, bagPick('mope_lines', MOPE_LINES), 3.4); emote(c, 'tears', 2.5); },
    tick(c, dt, d) { if ((d.z = (d.z || 3) - dt) <= 0) { d.z = rr(3.5, 5); emote(c, pick(Math.random, ['tears', 'dots', 'cloud']), 2.4); } },
  },
  hide: { busy: ["shh. im not here", "i'm hiding from my family. u didnt see me", "close the door. what door. CLOSE IT"],
    pick: c => { const t = randomZoneTile(['beer'].filter(z => DEPT[z])); return t && { tgt: t }; }, dur: [8, 13],
    start(c) { bubble(c, bagPick('hide_lines', HIDE_LINES), 3); emote(c, 'eyes', 2.5); c.n.buzz += 10; },
  },
  flex: { busy: ["bro im mid set", "dont talk to me while im pumping", "spot me bro. no. dont touch me"],
    pick: c => { const t = randomZoneTile(['frozen', 'dairy', 'beer', 'meat'].filter(z => DEPT[z])); return t && { tgt: t }; }, dur: [5, 8],
    start(c) { bubble(c, bagPick('flex_lines', FLEX_LINES), 3); emote(c, 'fire', 2.5); c.hopT = 0.8; crowdNear(c.x, c.y, 5 * T, 2).forEach(o => { if (o !== c) { emote(o, Math.random() < 0.3 ? 'heart' : 'eyes', 2.5); if (Math.random() < 0.35) bubble(o, pick(Math.random, ["sir this is a grocery store", "he's gonna pop", "i'm gonna throw up", "...he kissed it. he kissed his own arm"]), 2.6); } }); },
  },
  sniff: { busy: ["im smelling. its a free country", "this melon and i are having a conversation", "*sniffs u*"],
    pick: c => { const t = randomZoneTile(['produce', 'intlproduce'].filter(z => DEPT[z])); return t && { tgt: t }; }, dur: [5, 8],
    start(c) { bubble(c, bagPick('sniff_lines', SNIFF_LINES), 3); emote(c, 'heart', 2); RT.timers.push({ t: 2.2, f: () => { if (!alive(c)) return; const g = (W.givers || []).find(g => g.gv.name === 'Hank'); if (g && Math.hypot(g.px - c.x, g.py - c.y) < 16 * T) { sayStaff(g.o, bagPick('sniff_hank', SNIFF_HANK), 3); emote(c, 'sweat', 2); } crowdNear(c.x, c.y, 5 * T, 2).forEach(o => o !== c && emote(o, 'eyes', 2)); } }); },
  },
  film: { busy: ["UR IN MY SHOT", "dont talk im live. hi guys. this is the guy", "can u move? ur blocking my light. ur hat is blocking my light"],
    pick: c => { const t = W.spots.ringlight && Math.random() < 0.5 ? openNear(W.spots.ringlight[0], W.spots.ringlight[1] + 1, 2) : W.spots.bigcheese ? openNear(W.spots.bigcheese[0], W.spots.bigcheese[1] + 0.5, 2) : null; return t && { tgt: t }; },
    dur: [8, 12],
    start(c, d) { c.dir = 'down'; bubble(c, bagPick('film_lines', FILM_LINES), 3); emote(c, 'note', 2.5); d.n = 0; },
    tick(c, dt, d) { if ((d.z = (d.z || 2) - dt) <= 0) { d.z = rr(2.5, 3.5); c.hopT = 0.7; d.n++; if (d.n === 2) { const o = crowdNear(c.x, c.y, 6 * T, 3).find(o => o !== c && !o.hidden); if (o) { const r = Math.random(); if (r < 0.35) { throwAt(o, c, pick(Math.random, ['tomato', 'egg', 'pickle']), { onHit: () => { bubble(c, pick(Math.random, ["MY RING LIGHT", "THAT WAS ON LIVE", "...this is actually gonna do numbers"]), 3, 'mad'); } }); bubble(o, bagPick('film_crowd', FILM_CROWD), 2.6, 'mad'); } else if (r < 0.7) { bubble(o, bagPick('film_crowd', FILM_CROWD), 2.6, 'mad'); emote(o, 'eyes', 2); } else { o.hopT = 1; bubble(o, '*photobombs with both middle fingers*', 2.6); emote(o, 'lol', 2); } } } else if (Math.random() < 0.5) bubble(c, bagPick('film_lines', FILM_LINES), 2.6); } },
    end(c) { c.n.bored = 0; c.n.social = 0; },
  },
  cards: { busy: ["im in the middle of a TURN", "do not touch my deck. ur hands are greasy. everyones hands are greasy", "this is a tournament. kind of. its me and kyle"],
    pick: c => { const t = W.spots.cardtable && openNear(W.spots.cardtable[0], W.spots.cardtable[1], 2); return t && DEPT.cards && { tgt: t }; }, dur: [8, 13],
    start(c) { bubble(c, bagPick('card_lines', CARD_LINES), 3); emote(c, 'fire', 2); },
    tick(c, dt, d) { if ((d.z = (d.z || 3) - dt) <= 0) { d.z = rr(3, 4.5); const o = RT.custs.find(o => o !== c && o.doing && o.doing.id === 'cards'); if (o && Math.random() < 0.6) { bubble(c, bagPick('card_lines', CARD_LINES), 2.8, 'mad'); RT.timers.push({ t: 1.6, f: () => { if (alive(o)) { bubble(o, pick(Math.random, ["shut up kyle", "ur deck is a crime", "i'm calling a judge. my mom's the judge", "*flips the table. its bolted down. hurts his wrist*"]), 2.6, 'mad'); emote(o, 'swear', 2); } } }); } else emote(c, pick(Math.random, ['sweat', 'bulb', 'swear']), 2); } },
    end(c) { c.n.bored = 0; },
  },
  gacha: { busy: ["one more pull. one more pull", "dont jinx it", "i'm in the zone, wizard"],
    pick: c => { const t = DEPT.gacha && deptOpen(DEPT.gacha) && randomZoneTile(['gacha']); return t && { tgt: t }; }, dur: [5, 8],
    start(c) { const [ln, em] = bagPick('gacha_lines', GACHA_LINES); RT.timers.push({ t: 1.8, f: () => { if (!alive(c)) return; bubble(c, ln, 3, em === 'swear' ? 'mad' : 'say'); emote(c, em, 2.5); if (em === 'swear') c.hopT = 1; } }); ST.stock.gacha = Math.max(0, (ST.stock.gacha || 0) - 1); addMoney(3, c.x, c.y - 26); RT.day.extra += 3; },
    end(c) { c.n.bored = 0; },
  },
  complain: { busy: ["im in the middle of COMPLAINING", "get in line. i'm the line", "u'll be next. ur ALWAYS next"],
    pick: c => { const g = (W.givers || []).find(g => g.gv.name === 'Deb'); if (!g) return null; const fr = (W.fronts.custserv || [])[0]; const t = fr || openNear(g.o.x, g.o.y + 1, 2); return t && { tgt: [t[0], t[1]], g }; },
    dur: [1, 1],
    start(c, d) { const conv = bagPick('complain', COMPLAIN); c.timer = conv.length * 2.4 + 1; c.dir = 'up'; emote(c, 'steam', 2.5); conv.forEach((ln, i) => RT.timers.push({ t: i * 2.4 + 0.1, f: () => { if (!alive(c)) return; if (i % 2) sayStaff(d.g.o, ln, 2.6); else bubble(c, ln, 2.6, 'mad'); } })); },
    end(c) { moodHit(c, 5); c.n.bored = Math.max(0, c.n.bored - 30); },
  },
  lurk: { busy: null,
    pick: c => (Math.hypot(PL.x - c.x, PL.y - c.y) < 18 * T && !PL.hidden ? { tgt: null, fan: c.vibe === 'gymbro' || c.vibe === 'stoner' || c.vibe === 'barfly' || c.vibe === 'goblin' || (c.vibe !== 'karen' && Math.random() < 0.4) } : null),
    dur: [12, 18], walks: true,
    start(c, d) { d.next = 0.5; emote(c, d.fan ? 'heart' : 'eyes', 2.5); },
    tick(c, dt, d) {
      const dx = PL.x - c.x, dy = PL.y - c.y, dist = Math.hypot(dx, dy); if (dist > 20 * T) { bubble(c, bagPick('lurk_done', LURK_DONE), 3); c.timer = 0; return; }
      if (dist > 26) { if (!c.path || c.pi >= c.path.length || (d.rp = (d.rp || 0) - dt) <= 0) { d.rp = 0.7; goTo(c, PL.x / T, PL.y / T + 0.6); } stepPath(c, dt, c.speed * 1.3); } else { c.frame = 0; c.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
      if ((d.next -= dt) <= 0 && dist < 6 * T) { d.next = rr(3, 4.5); bubble(c, pick(Math.random, d.fan ? LURK_FAN : LURK_HATE), 2.8, d.fan ? 'say' : 'mad'); }
    },
    end(c, d) { if (Math.random() < 0.5) bubble(c, bagPick('lurk_done', LURK_DONE), 2.6); c.n.social = 0; },
  },
  hangout: { busy: ["were TALKING", "do u mind? this is a private conversation", "wizard. not now. adults are talking"],
    pick: c => { const p = RT.custs.filter(o => o !== c && o.n && freeish(o) && !o.lane && !custOutside(o) && !o.hold && Math.hypot(o.x - c.x, o.y - c.y) < 14 * T).sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0]; if (!p) return null;
      const t = openNear(p.x / T + (p.x > c.x ? -1 : 1), p.y / T, 2); if (!t) return null; holdFor(p, c); return { tgt: t, with: p }; },
    dur: [1, 1],
    start(c, d) { const p = d.with; if (!alive(p) || !p.doing || p.doing.id !== 'hangwait') { bubble(c, pick(Math.random, ["...and theyre gone. story of my life", "ok bye i guess", "nobody wants to talk to me. cool. cool cool cool"]), 2.6); c.timer = 1.5; d.flop = true; return; }
      const cv = pickConvo(c, p); d.cv = cv; c.timer = cv.l.length * 2.1 + 1.2; p.timer = c.timer + 1; c.dir = p.x > c.x ? 'right' : 'left'; p.dir = p.x > c.x ? 'left' : 'right';
      cv.l.forEach((ln, i) => RT.timers.push({ t: i * 2.1 + 0.1, f: () => { const who = i % 2 ? p : c; if (alive(who)) { bubble(who, ln, 2.4, /[A-Z]{4}/.test(ln) ? 'mad' : 'say'); if (Math.random() < 0.3) emote(who, pick(Math.random, ['dots', 'q', 'lol', 'shock', 'eyes', 'bulb']), 1.8); } } })); },
    end(c, d) { const p = d.with; c.n.social = 0; if (p && p.n) p.n.social = 0; if (d.flop) return; const done = () => { if (alive(p) && p.doing && p.doing.id === 'hangwait') { p.doing = null; p.state = 'walk'; p.then = null; nextTask(p); } };
      const out = d.cv.o || pickOutcome(c, p); hangOutcome(c, p, out, done); return out === 'hookup'; },
  },
  hangwait: { busy: ["one sec, im talking to this guy", "were having a moment, go away"], pick: () => null, dur: [20, 20], tick(c, dt, d) { if (!alive(d.with) || !d.with.doing || d.with.doing.id !== 'hangout') c.timer = Math.min(c.timer, 0.3); else { const w = d.with; c.dir = w.x > c.x ? 'right' : 'left'; } } },
};
function holdFor(p, c) { if (p.then === 'browse' && p.cur) p.list.unshift(p.cur); p.state = 'doing'; p.doing = { id: 'hangwait', with: c }; p.timer = 22; p.path = null; p.frame = 0; }

// ---------- shoppers talking to shoppers ----------
const HANG = {
  gymbro: [{ l: ["bro", "bro", "BRO", "BROOOO", "*they chest bump so hard a jar of salsa falls off the shelf*"], o: 'hug' }, { l: ["what u benching", "315", "bro thats my warmup", "bro ur warmup is a lie and ur traps are fake", "say that again", "UR TRAPS ARE FAKE"], o: 'fight' }],
  winemom: [{ l: ["is that... JENNIFER?", "oh my GOD hiiii", "u look AMAZING. did u get work done", "just a little botox and a divorce", "iconic. wine?", "its 10am", "thats a yes"], o: 'hug' }, { l: ["did u hear about karen's husband", "the dentist?", "the DENTIST", "no", "YES", "with the HYGIENIST?", "with the hygienist's MOM"], o: 'nod' }],
  stoner: [{ l: ["dude", "dude", "ur eyes are so red", "so are urs", "we should get chips", "we should get ALL the chips", "*they hold hands and walk away like a romcom*"], o: 'hug' }],
  doomer: [{ l: ["how u doing", "bad", "same", "cool", "...wanna get married", "might as well"], o: 'hug' }],
  nerd: [{ l: ["nice zelda shirt. name every dungeon in ocarina", "deku dodongo jabu forest fire water shadow spirit", "...ok ur legit", "water temple tho", "DONT. dont say it. i have ptsd"], o: 'hug' }, { l: ["wii sports was the best console launch ever", "dreamcast", "the dreamcast is a coffin with a modem", "TAKE THAT BACK", "*they slap each other like two wet noodles*"], o: 'fight' }, { l: ["ff7 or ff6", "ff6", "...", "...", "ok ur right. i hate that ur right"], o: 'nod' }],
  metalhead: [{ l: ["nice slayer shirt. name 3 songs", "raining blood, angel of death, and go fuck urself", "...fair"], o: 'hug' }, { l: ["is that a ska patch", "it was a dark time", "we dont talk about it", "pick it up pick it up", "PICK IT UP"], o: 'hug' }],
  conspiracy: [{ l: ["they know", "they KNOW", "about the cheese?", "about EVERYTHING", "*they nod slowly at each other for way too long*"], o: 'nod' }],
  karen: [{ l: ["excuse me, thats MY cart", "no, this is MY cart", "i will call the manager", "I will call the manager FIRST", "MANAGER!!", "MANAGERRRR!!"], o: 'fight' }],
  oldtimer: [{ l: ["did u hear marjorie died", "which marjorie", "the fat one", "theyre all fat now", "god thats true", "...wanna get a sample", "id kill for a sample"], o: 'nod' }, { l: ["whats ur name again", "harold", "my name's harold", "...are u me", "i might be. i dont remember"], o: 'hug' }],
  crypto: [{ l: ["what are u holding", "doge, pepe, and a coin i made up called WIZ", "bullish", "its down 99 percent", "VERY bullish"], o: 'hug' }],
  truecrime: [{ l: ["did u hear the new episode", "the dentist?", "it's always the dentist", "my husband is a dentist", "...", "...run, girl"], o: 'nod' }],
  divorcedad: [{ l: ["u divorced?", "yep", "she get the house?", "house, dog, boat", "u had a boat?", "she has a boat"], o: 'hug' }],
  influencer: [{ l: ["omg ur THE lexxi", "omg ur THE brayleigh", "collab?", "collab", "*they film each other filming each other for 4 minutes*"], o: 'hug' }],
  barfly: [{ l: ["i love u man", "i love u too man", "i mean it", "i mean it MORE", "*they hug and fall into a display of pringles*"], o: 'hug' }],
  goblin: [{ l: ["sal's putting out mortadella in 2 minutes", "how do u know", "i KNOW", "...partners?", "partners"], o: 'nod' }],
};
const HANG_X = { // mixed vibes, key is sorted 'a|b'
  'gymbro|nerd': [{ l: ["bro u look like u need to eat 9 chickens", "i look like a man whos beaten every souls game", "whats a souls game", "*the nerd starts explaining dark souls. the gym bro ages 40 years*"], o: 'bail' }],
  'divorcedad|winemom': [{ l: ["come here often?", "only when my kids are with their dad", "my kids are with their mom", "huh", "huh", "*they make eye contact for a dangerously long time*"], o: 'hookup' }],
  'barfly|winemom': [{ l: ["u wanna get outta here", "we're at a grocery store", "u wanna get outta here and into the bathroom", "...the famous bathrooms?", "the famous bathrooms"], o: 'hookup' }],
  'barfly|divorcedad': [{ l: ["how long u been divorced", "6 months", "rookie", "how long u been drinking", "6 hours", "rookie"], o: 'hug' }],
  'creep|truecrime': [{ l: ["why are u smelling that melon", "why are u watching me smell this melon", "because thats what a killer would do", "u think a killer smells melons?", "the dentist did"], o: 'bail' }],
  'conspiracy|stoner': [{ l: ["what if the moon is the back of a really big lion", "they dont want u to know that", "oh shit", "oh SHIT", "*they both stare at the ceiling in silence*"], o: 'hug' }],
  'doomer|gymbro': [{ l: ["bro u should lift", "whats the point", "the point is the pump bro", "the pump ends. everything ends", "...bro thats deep. wanna lift", "no"], o: 'bail' }],
  'metalhead|nerd': [{ l: ["tony hawk 2 had the best soundtrack ever made", "no it was 3. thps3 had motorhead", "thps2 had GUERRILLA RADIO", "and a goldfinger song. disgusting", "...we cant be friends", "we were never friends"], o: 'fight' }, { l: ["guitar hero 2 freebird on expert", "100 percent?", "97", "pathetic", "*they argue about the solo for 6 minutes*"], o: 'nod' }],
  'crypto|doomer': [{ l: ["u ever heard of passive income", "i barely have active income", "thats why u need PASSIVE", "i will kill u and then myself", "bearish"], o: 'bail' }],
  'influencer|karen': [{ l: ["omg can u be in my video", "are u FILMING me", "its for content", "i'll sue u for content", "ur so iconic. say that again", "I'LL SUE YOU"], o: 'fight' }],
  'gymbro|winemom': [{ l: ["hey big guy", "hey", "u ever do pilates", "i do pilates", "i do pilates TOO", "*she squeezes his bicep and walks away. he is changed forever*"], o: 'hug' }],
  'karen|oldtimer': [{ l: ["excuse me u were in front of me in line", "i was in front of u in LIFE, sweetheart", "i will call the manager", "i dated the manager in 1971", "...", "*the old man wins*"], o: 'bail' }],
  'conspiracy|karen': [{ l: ["the cheese is listening", "i dont care. ur in my way", "they put the price tags on wrong ON PURPOSE", "...WAIT. they DO", "ITS ALL CONNECTED", "I WANT TO SPEAK TO THE CHEESE"], o: 'hug' }],
};
const HANG_ANY = [
  { l: ["is that ur cart or mine", "they all look the same", "like people", "deep", "i'm taking it"], o: 'bail' },
  { l: ["u look familiar", "i was on the news", "for what", "dont worry about it", "...", "dont WORRY about it"], o: 'bail' },
  { l: ["excuse me ur blocking the salsa", "im LOOKING at the salsa", "look faster, bitch", "say bitch again", "BITCH"], o: 'fight' },
  { l: ["do u know where the bathroom is", "the porta potties", "the PORTA POTTIES?", "theyre famous", "why are they FAMOUS"], o: 'nod' },
  { l: ["hey arent u my ex's new girlfriend", "...arent u the guy who cried at olive garden", "THAT WAS ONE TIME", "it was a birthday party, steven"], o: 'fight' },
  { l: ["nice shirt", "thanks its my dads", "where's ur dad", "dont ask", "ok", "he's at applebees. he lives there now"], o: 'nod' },
  { l: ["have u tried the hot sauce guy's samples", "yeah", "how was it", "i shit fire for three days", "...worth it?", "absolutely"], o: 'hug' },
  { l: ["u ever think this store is a fever dream", "every day", "like who builds a monorail in a grocery store", "a genius", "a lunatic", "same thing"], o: 'nod' },
  { l: ["i've been here 4 hours", "why", "i lost my wife", "like she died?", "no like i cant find her. shes somewhere by the wine", "oh shes definitely by the wine"], o: 'nod' },
  { l: ["did u see the guy pelt that clown with tomatoes", "the BOSS did that", "the wizard?", "the WIZARD", "this place has no rules", "i love it here"], o: 'hug' },
  { l: ["hey u got a dollar", "no", "u got a dollar for a ham", "...ok yeah for a ham", "*he does not buy a ham*"], o: 'bail' },
  { l: ["ur cart smells like fish", "i AM fish", "what", "i work at the seafood counter at a DIFFERENT store. this is espionage"], o: 'bail' },
  { l: ["dont buy the sushi", "why", "just trust me", "what happened", "i dont wanna talk about it. i lost 9 pounds in a night"], o: 'nod' },
  { l: ["are u following me", "are U following ME", "i asked first", "i asked SECOND which is LOUDER"], o: 'fight' },
  { l: ["remember when stores were boring", "they still are. this ones just haunted", "haunted by what", "joy", "ew"], o: 'nod' },
];
function pickConvo(a, b) {
  const k = [a.vibe, b.vibe].sort().join('|'); if (HANG_X[k] && Math.random() < 0.85) return pick(Math.random, HANG_X[k]);
  if (a.vibe === b.vibe && HANG[a.vibe] && Math.random() < 0.85) return pick(Math.random, HANG[a.vibe]);
  if (Math.random() < 0.3 && HANG[a.vibe]) return pick(Math.random, HANG[a.vibe]);
  return bagPick('hangany', HANG_ANY);
}
function pickOutcome() { return pick(Math.random, ['nod', 'nod', 'hug', 'bail', 'fight']); }
const FIGHT_CROWD = ["WORLDSTAR", "FIGHT FIGHT FIGHT", "oh shit not in the salsa aisle", "somebody get the wizard", "my money's on the fat one", "they're both the fat one", "this is better than wrestlemania"];
const HOOK_CROWD = ["are they... in the porta potty TOGETHER", "thats two people in one porta potty. thats a crime scene", "i can hear it. i can hear EVERYTHING", "the whole thing is rocking", "get a room. they did. its a porta potty", "god bless america"];
function hangOutcome(a, b, out, done) {
  if (out === 'fight' && alive(b)) { emote(a, 'anger', 2.5); emote(b, 'swear', 2.5); moodHit(a, -8); moodHit(b, -8); a.stunT = 6; b.stunT = 6; const cr = crowdNear(a.x, a.y, 7 * T, 3).filter(o => o !== a && o !== b); cr.forEach((o, i) => RT.timers.push({ t: 0.6 + i * 0.7, f: () => { if (alive(o)) { bubble(o, bagPick('fight_crowd', FIGHT_CROWD), 2.4); emote(o, pick(Math.random, ['shock', 'lol', 'fire']), 2); } } }));
    act([['volley', a, b, 2 + Math.floor(Math.random() * 3)], ['fn', () => { a.stunT = 0; b.stunT = 0; if (alive(b)) bubble(b, pick(Math.random, ["this isnt over", "ur dead to me", "i'm telling my mom", "see u in hell, salsa boy"]), 2.6, 'mad'); done(); }]], null, false); return; }
  if (out === 'hookup' && alive(b)) { const o = nearestRestroom(a); const t = o && openNear(o.x, o.y + 1, 2); if (!t || (o.occ && alive(o.occ))) { emote(a, 'heart', 3); emote(b, 'heart', 3); bubble(a, pick(Math.random, ['*they start making out right here in the aisle*', '*they make out against the fish tank. the lobsters watch*', '*full tongue. in front of god and the deli*']), 3); a.stunT = 4; b.stunT = 4; crowdNear(a.x, a.y, 7 * T, 3).forEach((o, i) => { if (o !== a && o !== b) RT.timers.push({ t: 0.8 + i * 0.7, f: () => { if (alive(o)) { bubble(o, pick(Math.random, ['get a ROOM', 'theres CHILDREN here', 'is that... tongue?', 'my eyes. MY EYES', 'god bless america']), 2.4); emote(o, pick(Math.random, ['shock', 'wtf', 'eyes']), 2); } } }); }); done(); return; }
    emote(a, 'heart', 3); emote(b, 'heart', 3); b.doing = null; b.state = 'tagalong'; b.tagOf = a; goDo(a, 'romp', t, { o, with: b }); return; }
  if (out === 'hug') { emote(a, 'heart', 2.2); if (alive(b)) emote(b, 'heart', 2.2); moodHit(a, 6); moodHit(b, 6); }
  if (out === 'bail' && alive(b)) { emote(b, pick(Math.random, ['dots', 'skull', 'eyes']), 2.2); bubble(b, pick(Math.random, ["anyway", "ok bye forever", "im gonna go stand somewhere else", "this was a mistake. talking was a mistake"]), 2.4); }
  if (out === 'nod') { emote(a, 'dots', 1.6); }
  done();
}
LIFE.romp = { busy: ["GO AWAY WE'RE BUSY", "OCCUPIED. VERY OCCUPIED", "*muffled* not now wizard"],
  pick: () => null, dur: [10, 14],
  start(c, d) { const o = d.o, b = d.with; if (o.occ && alive(o.occ)) { c.timer = 0; return; } o.occ = c; c.hidden = true; if (alive(b)) { b.hidden = true; b.state = 'doing'; b.doing = { id: 'romped', with: c }; b.timer = 30; b.x = c.x; b.y = c.y; b.path = null; } d.z = 1; },
  tick(c, dt, d) { if ((d.z -= dt) <= 0) { d.z = rr(2.2, 3.4); emote(c, pick(Math.random, ['heart', 'heart', 'fire', 'note']), 2); const cr = crowdNear(c.x, c.y, 7 * T, 2); cr.forEach(o => { if (o !== c && o !== d.with && Math.random() < 0.6) { bubble(o, bagPick('hook_crowd', HOOK_CROWD), 2.6); emote(o, pick(Math.random, ['shock', 'wtf', 'lol']), 2); } }); } },
  end(c, d) { const o = d.o, b = d.with; if (o.occ === c) o.occ = null; c.hidden = false; c.n.pee = 0; moodHit(c, 20); bubble(c, pick(Math.random, ["dont tell my husband", "that was a mistake. a great mistake", "i need a cigarette and a lawyer", "we will never speak of this"]), 3);
    if (alive(b)) { b.hidden = false; b.x = c.x + 10; b.doing = null; b.state = 'walk'; b.then = null; moodHit(b, 20); RT.timers.push({ t: 1.8, f: () => alive(b) && bubble(b, pick(Math.random, ["dont tell my wife", "i dont even know ur name", "same time next week?", "i'm gonna go buy a lot of gum"]), 3) }); nextTask(b); } },
};
LIFE.romped = { pick: () => null, dur: [30, 30], tick(c, dt, d) { if (!alive(d.with) || !d.with.doing || d.with.doing.id !== 'romp') { c.hidden = false; c.timer = 0; } } };

// ---------- the engine ----------
function goDo(c, id, tgt, extra) {
  c.doing = Object.assign({ id }, extra || {}); c.then = 'do'; c.state = 'walk'; c.lifeN = (c.lifeN || 0) + 1;
  if (tgt && !goTo(c, tgt[0] + 0.5, tgt[1] + 0.7)) { c.doing = null; c.rush = false; c.then = null; c.lifeN--; c.path = null; return false; } if (!tgt) c.path = null; return true;
}
function startDoing(c) {
  const d = c.doing, L = d && LIFE[d.id]; if (!L) { c.doing = null; return nextTask(c); }
  RT.timers = RT.timers || []; c.state = 'doing'; c.frame = 0; c.timer = rr(L.dur[0], L.dur[1]); c.rush = false; if (L.start) L.start.call(L, c, d);
}
function tickDoing(c, dt) {
  const d = c.doing, L = d && LIFE[d.id]; if (!L) { c.doing = null; c.hidden = false; return nextTask(c); }
  if (!L.walks) c.frame = 0; c.timer -= dt; if (!isOpen() && d.id !== 'romped' && d.id !== 'hangwait') c.timer = Math.min(c.timer, 0.5);
  if (L.tick) L.tick.call(L, c, dt, d); if (c.doing !== d) return;
  if (c.timer <= 0) endDoing(c);
}
function endDoing(c) {
  const d = c.doing, L = d && LIFE[d.id]; let keep = false; if (L && L.end) keep = L.end.call(L, c, d); if (c.doing === d) c.doing = null; if (d && d.id !== 'romp') c.hidden = false;
  if (keep && c.doing) return; if (c.state === 'doing' || c.state === 'walk') { c.state = 'walk'; c.then = null; c.path = null; nextTask(c); }
}
// called from nextTask: maybe do something that isn't shopping
function brainPick(c) {
  if (c.type === 'kid' || !c.n || !isOpen() || c.lane || custOutside(c)) return false;
  const V = vibeOf(c); if (!V) return false; const n = c.n, urgent = n.pee >= 82; if (c.hold && !urgent) return false;
  if (!urgent && c.lifeN >= c.lifeMax) return false;
  const scores = []; const add = (id, s) => { if (s > 0) scores.push([id, s + Math.random() * 1.6]); };
  add('pee', n.pee > 55 ? (n.pee - 45) / 9 : 0); if (urgent) add('pee', 30);
  if (n.hunger > 60) { add('graze', (n.hunger - 50) / 12 * ((V.likes.graze || 0.4) + 0.4)); add('samples', (n.hunger - 50) / 14); }
  const fun = Math.max(0, (n.bored - 35) / 30), soc = Math.max(0, (n.social - 35) / 25);
  for (const id in V.likes) { if (id === 'graze') continue; let s = V.likes[id] * 0.55; if (['gawk', 'film', 'gacha', 'cards', 'theater', 'nap', 'mope', 'flex', 'sniff', 'drink', 'smoke', 'hide'].includes(id)) s += fun * Math.min(2, V.likes[id]); if (['hangout', 'phone', 'lurk', 'complain'].includes(id)) s += soc * Math.min(2, V.likes[id]); add(id, s); }
  add('gawk', 0.6 + fun); if (n.buzz > 40) add('drink', (V.likes.drink || 0.3) * 0.6);
  const shop = (c.list.length ? 3.8 : 1.4) + (c.lifeN || 0) * 1.1 + Math.random() * 1.6; scores.sort((a, b) => b[1] - a[1]);
  for (const [id, s] of scores) { if (s < shop && !(id === 'pee' && urgent)) break; const L = LIFE[id]; if (!L || !L.pick) continue; if (id === 'lurk' && RT.custs.some(o => o !== c && o.doing && o.doing.id === 'lurk')) continue;
    const r = L.pick(c); if (!r) continue; const { tgt, ...rest } = r; if (tgt && tgt[0] >= SW) continue; if (id === 'pee' && urgent) { c.hold = null; c.rush = true; if (Math.random() < 0.15) RT.timers.push({ t: rr(2, 5), f: () => { if (alive(c) && c.rush && c.doing && c.doing.id === 'pee' && c.state === 'walk') { c.n.pee = 100; c.rollPee = true; } } }); bubble(c, bagPick('pee_run', PEE_RUN), 2.6, 'mad'); emote(c, 'sweat', 3); } if (goDo(c, id, tgt, rest)) return true; }
  return false;
}
function peeAccident(c) {
  if (c.peed) return; RT.timers = RT.timers || []; c.peed = true; c.n.pee = 0; c.rush = false; const s0 = RT.spills.length; makeSpill(c, 'pee'); bubble(c, bagPick('pee_accident', PEE_ACCIDENT), 3.4, 'mad'); emote(c, 'tears', 3.5); moodHit(c, -25); sfx('bump');
  crowdNear(c.x, c.y, 8 * T, 3).forEach((o, i) => { if (o === c) return; RT.timers.push({ t: 0.7 + i * 0.6, f: () => { if (alive(o)) { bubble(o, bagPick('pee_crowd', PEE_CROWD), 2.6); emote(o, pick(Math.random, ['lol', 'shock', 'wtf', 'skull']), 2.2); } } }); });
  RT.timers.push({ t: 3.5, f: () => { if (alive(c) && !c.lane && (c.state === 'walk' || c.state === 'doing')) { if (c.doing) { const d = c.doing; if (d.o && d.o.occ === c) d.o.occ = null; c.doing = null; c.hidden = false; } c.list = []; bubble(c, pick(Math.random, ["im going home. im moving. im changing my name", "i live in my car now", "nobody follow me"]), 3); leaveStore(c); } } });
}
function updateBrains(dt) {
  if (ST.phase !== 'day') return;
  for (const c of RT.custs) {
    if (!c.n) continue; const V = vibeOf(c), r = V.rate, n = c.n; const inside = !custOutside(c);
    if (inside) { n.pee = Math.min(100, n.pee + dt * 0.3 * r.pee); n.hunger = Math.min(100, n.hunger + dt * 0.35 * r.hunger); n.social = Math.min(100, n.social + dt * 0.45 * r.social); if (c.state === 'browse' || c.state === 'queue' || c.state === 'walk') n.bored = Math.min(100, n.bored + dt * 0.5 * r.bored); }
    n.buzz = Math.max(0, n.buzz - dt * 0.35);
    // bladder emergency: drop everything
    const rushing = c.doing && c.doing.id === 'pee' && c.state === 'walk';
    if (n.pee >= 88 && c.state === 'doing' && c.doing && ['gawk', 'mope', 'hide', 'flex', 'sniff', 'nap', 'theater', 'drink', 'phone', 'cards', 'gacha', 'smoke', 'lurk', 'graze'].includes(c.doing.id)) { bubble(c, pick(Math.random, ["oh no. OH NO. gotta go", "hold that thought. i gotta piss like a racehorse", "BRB BLADDER"]), 2.4, 'mad'); endDoing(c); }
    if (rushing && n.pee >= 99.5) { n.pee = 99.5; if (!c.rollPee) { c.rollPee = true; if (Math.random() < 0.2) n.pee = 100; } }
    if (n.pee >= 86 && !c.peed && !c.lane && !c.stunT && (c.state === 'walk' || c.state === 'browse' || c.state === 'loiter' || c.state === 'elvis') && c.then !== 'exit' && !(c.doing && c.doing.id === 'pee') && c.state !== 'favor') { if (c.then === 'browse' && c.cur && c.state === 'walk') c.list.unshift(c.cur); c.doing = null; if (!brainPick(c)) c.rush = false; }
    if (n.pee >= 100 && !['walk', 'browse', 'loiter', 'doing', 'elvis', 'queue', 'waitLane'].includes(c.state)) n.pee = 99;
    if (n.pee >= 100 && !c.hidden && !c.peed && c.then !== 'exit' && !custOutside(c) && !(c.doing && c.doing.id === 'pee' && c.state === 'doing' && !c.doing.wait) && (!rushing || c.rollPee)) { if (c.lane) { n.pee = 99; if (!c.qPee) { c.qPee = true; bubble(c, pick(Math.random, ["HURRY UP I GOTTA PISS", "can i go first? i'm about to piss on the gum rack", "SCAN FASTER, IM DYING"]), 3, 'mad'); emote(c, 'sweat', 3); } } else peeAccident(c); }
    // drunk: wobble, stumble, sometimes puke
    if (n.buzz > 70 && !c.hidden && c.state !== 'doing' && Math.random() < dt * 0.04) { if (Math.random() < 0.5) { c.fallT = 1.4; c.stunT = 1.5; bubble(c, pick(Math.random, ["whoops", "WHO PUT THAT FLOOR THERE", "im ok. im ok. im not ok"]), 2.4); emote(c, 'dizzy', 2); } else { emote(c, 'puke', 2.5); makeSpill(c, 'puke'); n.buzz -= 25; bubble(c, pick(Math.random, ["*BLEHHH*", "thats... thats on me", "i'm good. i'm good now. i'm GREAT now"]), 2.4); crowdNear(c.x, c.y, 5 * T, 2).forEach(o => o !== c && emote(o, 'puke', 2)); } }
    // muttering to themselves
    if ((c.mutT -= dt) <= 0) { c.mutT = rr(14, 34); if (!c.bubble && !c.hidden && onScreen(c.x, c.y) && c.state !== 'queue' && c.state !== 'doing' && !c.stunT) {
      let ln = null; if (n.pee > 75) ln = pick(Math.random, NEED_LINES.pee); else if (n.buzz > 55) ln = pick(Math.random, NEED_LINES.buzz); else if (n.hunger > 82) ln = pick(Math.random, NEED_LINES.hunger); else if (n.bored > 85) ln = pick(Math.random, NEED_LINES.bored); else ln = pick(Math.random, V.mutter);
      bubble(c, ln, 3.4); if (n.pee > 75) emote(c, 'sweat', 2); } }
  }
  updateStaffLife(dt);
}

// ---------- staff take breaks, smoke, nap, shit, and slack off when there's nothing to do ----------
const BREAKS = {
  smoke: { where: () => { const s = smokeSpots(); return s.length && pick(Math.random, s); }, dur: [8, 14], emo: 'cloud', lines: ["smoke break. dont @ me", "i dont even smoke. i just need to stand outside and scream internally", "*vapes a cloud that smells like birthday cake and despair*", "this is the only 8 minutes of the day that belong to me"] },
  pee: { where: s => { const o = nearestRestroom(s); return o && !(o.occ && alive(o.occ)) && (s._rr = o) && openNear(o.x, o.y + 1, 2); }, dur: [6, 10], hide: true, lines: ["*disappears into the porta potty with his phone*", "bathroom break. its gonna be a long one. i brought a snack"], inside: ["*scrolling tiktok on the toilet*", "im on the clock. getting paid to shit. capitalism works", "*plays candy crush for 11 minutes*"] },
  nap: { where: () => openNear(48, 14, 2), dur: [10, 16], emo: 'zzz', lines: ["five minute power nap. dont wake me. dont tell the boss. oh hi boss", "*passes out on the office couch in full uniform*"] },
  snack: { where: () => { const z = ['bulk', 'candy', 'bakery'].filter(z => DEPT[z] && deptOpen(DEPT[z])); return z.length && randomZoneTile(z); }, dur: [5, 8], emo: 'heart', lines: ["*eats a handful of gummy bears out of the bin. eye contact the whole time*", "employee discount. the discount is 100 percent. its called stealing", "this is lunch. this is my third lunch"] },
  phone: { where: s => [Math.floor(s.x / T), Math.floor(s.y / T)], dur: [7, 11], emo: 'dots', lines: ["*leans on a shelf texting*", "babe i'm AT work. this is what work looks like", "*watches a 40 minute video essay about a video game he's never played*", "*plays clash of clans in the aisle like no one can see him*"] },
};
function staffBreak(s) {
  if (!isOpen() || s.kind === 'cashier' || (s.brkT || 0) > RT.dayT || Math.random() < 0.35) return false; s.brkT = RT.dayT + rr(45, 100);
  const k = pick(Math.random, ['smoke', 'smoke', 'pee', 'snack', 'phone', 'nap']), B = BREAKS[k], t = B.where(s); if (!t) return false;
  s.state = 'walk'; goTo(s, t[0] + 0.5, t[1] + 0.7); const rm = s._rr; s._rr = null;
  s.onArrive = () => { s.state = 'work'; s.timer = rr(B.dur[0], B.dur[1]); s.brk = k; s.brkNext = 1.5; sayStaff(s, pick(Math.random, B.lines), 3); if (B.emo) emote(s, B.emo, 3); if (B.hide && rm && !(rm.occ && alive(rm.occ))) { rm.occ = s; s.hidden = true; s.brkRoom = rm; }
    s.done = () => { s.brk = null; if (s.brkRoom) { if (s.brkRoom.occ === s) s.brkRoom.occ = null; s.brkRoom = null; } s.hidden = false; if (Math.random() < 0.4) sayStaff(s, pick(Math.random, ["ok. back to the grind. the grind is killing me", "break's over. my will to live is not back", "anybody need anything? no? perfect", "smells like a raise in here. kidding. nothing smells like a raise"]), 2.6); s.timer = 2; }; };
  return true;
}
function updateStaffLife(dt) {
  for (const s of RT.staff) { if (!s.brk || s.state !== 'work') continue; if ((s.brkNext -= dt) > 0) continue; s.brkNext = rr(3, 5); const B = BREAKS[s.brk];
    if (B.emo) emote(s, B.emo, 2.5); if (Math.random() < 0.4) sayStaff(s, pick(Math.random, B.inside || B.lines), 2.8); }
}
function tagAlong(c, dt) { // following your new friend to the porta potty
  const a = c.tagOf; if (!alive(a) || !a.doing || a.doing.id !== 'romp') { c.tagOf = null; c.state = 'walk'; c.then = null; c.path = null; nextTask(c); return; }
  const h = a.hist, tgt = h.length > 8 ? h[h.length - 8] : [a.x - 10, a.y]; const dx = tgt[0] - c.x, dy = tgt[1] - c.y, d = Math.hypot(dx, dy);
  if (d > 1) { const s = Math.min(d, Math.max(30, d * 3) * dt); c.x += dx / d * s; c.y += dy / d * s; c.anim += s; c.frame = Math.floor(c.anim / 5) % 4; c.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); } else c.frame = 0;
}
