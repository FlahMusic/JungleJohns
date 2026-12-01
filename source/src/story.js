// ===== story: the main quest that runs across two work weeks, the Big Cheese heist, and favors =====
// a quest line is a list of chapters; a chapter is a morning huddle, steps (talk / inspect / mop / fix / goal / chase /
// inspection / stakeout / pa / goto) and gossip the workers trade while it's going on. the main line moves one chapter a
// day at most; anything unfinished carries over to tomorrow.

// ---------- the people the story brings in ----------
const SNPC_LOOKS = {
  chad: { skin: '#f2c9a0', hair: '#3a2a1a', style: 'short', shirt: '#26304e', pants: '#26304e', shoes: '#1a1a1a', pattern: 'logo', pc: '#c8282a', key: 'snpc_chad' },
  brent: { skin: '#e9b48a', hair: '#d8b050', style: 'cap', hat: '#3d6fd1', shirt: '#3d6fd1', pants: '#3a3a42', shoes: '#f4f4f4', key: 'snpc_brent' },
  pruitt: { skin: '#a86f45', hair: '#2a1a12', style: 'bun', shirt: '#f4f4f4', pants: '#4a4f58', shoes: '#2a2a2a', glasses: '#2a2a2a', tote: '#8a5a2a', key: 'snpc_pruitt' },
  moose: { skin: '#f0c49a', hair: '#8a5a2a', style: 'beanie', hat: '#2e7d3b', shirt: '#a82a2a', pattern: 'stripe', pc: '#2a2a2a', pants: '#4a6a8a', shoes: '#7a4a22', beard: true, key: 'snpc_moose' },
  hood: { skin: '#e9b48a', hair: '#1e1e24', style: 'beanie', hat: '#1e1e24', shirt: '#1e1e24', pants: '#1e1e24', shoes: '#1e1e24', key: 'snpc_hood' },
};
const SNPC_NAMES = { chad: 'Chad Sterling', brent: 'Brent', pruitt: 'Inspector Pruitt', moose: 'Moose LaRue', hood: 'The Hooded Figure' };
function storyFace(name) { const id = Object.keys(SNPC_NAMES).find(k => SNPC_NAMES[k] === name); return id ? { look: SNPC_LOOKS[id] } : null; }

// ---------- the main story: The Buyout ----------
// huddle: [speaker, line] said in the break room in the morning. steps: what you have to do today.
// gossip: little exchanges workers have about it during the day ({a}/{b} = their names). picked without repeats.
const MAIN = [
  { title: 'The Suit', huddle: [['Dolores', "morning boss. some freak in a suit was out in the lot at 6am taking pictures of our dumpster. close-ups. like the dumpster owed him money."], ['Gus', "i'd take pictures of our dumpster. that dumpster's seen more action than me. there's two raccoons in there that are married."], ['Deb', "hon, he had a lanyard. VALUMAX. the big-box chain. they buy stores like ours, fire everybody, and paint the whole place the color of a hospital fart."], ['Hank', "i heard they make the employees sing a song every morning. like a cult. a cult with a rewards card."], ['Dolores', "if you see the suit, find out what the hell he wants. and make today's money. we are not getting bought by a company whose mascot is a thumbs up."]],
    steps: [{ t: 'npc', npc: 'chad', zones: ['produce', 'bakery', 'deli'], say: "well hey there, chief! chad sterling, valumax regional acquisitions. love the hat. is that a costume or a medical thing? listen. this store is a goddamn fever dream and i want to buy it, gut it, and put a self-checkout where that lion is.", after: "he hands you a business card made of brushed steel. it's heavier than a brick. on the back he wrote LET'S CIRCLE BACK. it smells like a cologne called something like VENGEANCE.", text: 'Find the man in the suit and talk to him' },
      { t: 'talk', who: 'Deb', say: "valumax?? hon, they bought the store in dayton. now it's beige. the floor's beige. the bananas are beige. a man walked in there and came out beige. you are NOT selling to those soulless khaki bastards.", text: 'Tell Deb at Customer Service about the offer' },
      { t: 'goal', text: 'Make today\'s money goal' }],
    gossip: [[['a', 'you see the suit guy?'], ['b', 'he asked me what the lion weighs. why the fuck does he need that']], [['a', 'valumax wants to buy us.'], ['b', 'over my dead body.'], ['a', 'he said that works for him actually']], [['a', 'he smelled like a vape that went to college'], ['b', 'he smelled like a divorce']], [['a', 'his name is CHAD.'], ['b', 'his parents knew. they looked at that baby and knew.']], [['a', 'the boss is wearing a wizard hat.'], ['b', "don't say anything. it's load-bearing."]], [['a', 'he gave me a card made of metal'], ['b', "i'm gonna scrape gum off the floor with mine"]]],
    tease: 'Overheard in the break room: "the freezers all opened at 3am. nobody was here. well. SOMEBODY was here."' },
  { title: 'Meltdown', huddle: [['Gus', "boss. somebody left every freezer in Frozen wide open last night. it's an ice cream lake back there. it's like the titanic but sticky."], ['Hank', "i slipped on rocky road and did the splits. i haven't done the splits since 1991. something in there tore. i'm not gonna say what."], ['Dolores', "also, meet brent. new seasonal stocker. 24 years old. nice boy. very polite."], ['Brent', "hi everybody!! so happy to be here!! i love freezers! i mean groceries! i love groceries a normal amount!"], ['Gus', "that kid has not blinked once. i've been watching. zero blinks."]],
    steps: [{ t: 'mop', n: 3, zone: 'frozen', kind: 'froyo', text: 'Mop up the melted ice cream in Frozen' },
      { t: 'inspect', clue: 'pen', zone: 'frozen', say: "one freezer door was propped open with a pen. a fancy one. it says VALUMAX on the side. it's been chewed to hell. somebody chews their pens like a fuckin beaver.", text: 'Look at the freezer that was propped open (the sparkle in Frozen)' },
      { t: 'npc', npc: 'brent', zones: ['frozen', 'dairy', 'produce'], say: "oh no, the freezers?! that's crazy! who'd do that? not me! i was home! in bed! sleeping! with my eyes closed! like a normal guy! why are you looking at me like that? is it the hat? i love the hat.", text: 'Ask the new guy, Brent, if he saw anything' }],
    gossip: [[['a', 'a valumax pen. in OUR freezer.'], ['b', "that's like finding a cop badge in your toilet"]], [['a', 'the new kid brent is SO nice.'], ['b', "too nice. nobody's that nice at 7am unless they did a crime"]], [['a', 'hank did the splits on rocky road'], ['b', 'i heard it. sounded like a turkey getting stepped on']], [['a', "there's ice cream in the floor drains"], ['b', "we're gonna have the fattest rats in ohio"]], [['a', 'brent asked me where the master keys are'], ['b', 'for what'], ['a', "he said 'fun'"]], [['a', 'you think it was the suit?'], ['b', "that guy's never touched a freezer. he has a guy for that."]]],
    tease: 'Overheard in the break room: "elvis didn\'t do his closing song last night. that lion ALWAYS does his closing song. even on christmas."' },
  { title: 'The Lion Sleeps', huddle: [['Trixie', "BOSS. ELVIS IS BROKEN. somebody cut his wires. he's slumped over the candy like a drunk uncle at a wedding."], ['Gus', "first the freezers, now the lion. this is a campaign. this is psychological warfare. against a grocery store."], ['Hank', "i saw a flashlight in candy at 2am. i was here late, uh. stacking melons. personal reasons. thought it was the lion's ghost and i peed a little."], ['Dolores', "hank. why were you here at 2am."], ['Hank', "melons."], ['Dolores', "fix the lion, boss. then find out which son of a bitch did this."]],
    steps: [{ t: 'fix', anim: 'elvis', text: 'Fix Elvis (wrench, tool 3)' },
      { t: 'inspect', clue: 'cutters', zone: 'candy', say: "the wires were cut clean. somebody brought cutters. there's a scuff on the floor. a skate wheel? no. a dolly wheel. a stocker's dolly. and a gum wrapper. spearmint. psychopath gum.", text: 'Look around Elvis\'s stage (the sparkle in Candy)' },
      { t: 'talk', who: 'Trixie', say: "a DOLLY? only stockers use dollies. and dustin. and dustin's been with the carts all week. he talks to them. they'd tell me. ...i know how that sounds. the carts are very honest.", text: 'Tell Trixie what you found' },
      { t: 'goal', text: 'Make today\'s money goal' }],
    gossip: [[['a', "somebody cut the lion's wires"], ['b', 'who hurts a lion? a SINGING one?'], ['a', 'a sick fuck, that\'s who']], [['a', 'it was a stocker dolly.'], ['b', 'we got three stockers and one of them never blinks']], [['a', 'hank was here at 2am stacking melons'], ['b', "nobody stacks melons at 2am. that is NOT what he was doing with those melons."]], [['a', 'elvis is back up'], ['b', "his first song back was real slow. he's traumatized."]], [['a', 'trixie says the carts are honest'], ['b', 'trixie talks to the carts. i checked. the carts say nothing.']]],
    tease: 'Overheard in the break room: "a health inspector\'s coming. a surprise one. except somebody already tipped her off."' },
  { title: 'The Inspector', huddle: [['Deb', "hon, a health inspector called. she's coming TODAY. surprise inspection. except she called. so it's a regular inspection with extra steps."], ['Gus', "surprise inspections don't call ahead. somebody SENT her. somebody in a suit that cost more than my car."], ['Hank', "your car is a 2003 saturn with a garbage bag for a window."], ['Gus', "and it's PAID OFF, hank."], ['Dolores', "she checks three things: no shit on the floor, the big cheese cold, and no empty aisles. don't fuck this up, boss."]],
    steps: [{ t: 'npc', npc: 'pruitt', zones: ['registers'], say: "inspector pruitt, county health. i got a 'concerned tip' about this place. quote: 'the lion is a health code violation and the cheese is a war crime.' i'll be looking around. floors. cheese. shelves. carry on. the hat is not allowed in food prep.", text: 'Meet the inspector by the registers' },
      { t: 'inspection', secs: 150, text: 'Pass the inspection: no spills, Big Cheese 40°F or under, no empty aisles' },
      { t: 'npc', npc: 'pruitt', zones: ['registers', 'cheese'], say: "well. this store is... aggressively clean. the cheese is cold. the lion is, i assume, legal. you pass. between you and me? the 'tip' was an email signed chad sterling, valumax. sent from his iphone. what an absolute dumbass.", text: 'Get the inspector\'s verdict' }],
    gossip: [[['a', 'did we pass?'], ['b', "we passed. she smelled the big cheese and went 'hm'. good hm."]], [['a', 'valumax called the health department on us'], ['b', "that's low. that's parking-lot-puddle low."]], [['a', 'the inspector stared at me for ten seconds'], ['b', "she's checking if you wash your hands"], ['a', "i don't"], ['b', 'she knows']], [['a', 'deb hid the break room microwave'], ['b', "what's wrong with it"], ['a', "there's something growing in it with a face"]], [['a', 'gus wiped down the big cheese with a warm towel'], ['b', 'like a racehorse?'], ['a', "like a LOVER, he said. i didn't ask."]]],
    tease: 'Overheard in the break room: "the suit\'s coming back friday. with a bigger number. and a worse attitude."' },
  { title: 'Final Offer', huddle: [['Dolores', "it's friday. the suit's back. he's been standing in the cheese shop since we opened. just staring at the big cheese. not blinking. he's got the same thing brent has."], ['Gus', "he's standing way too close to her. i want him gone. i'll fight him. i'll lose. but i'll fight him."], ['Philippe', "he asked me for 'the cheapest wine you have, for a celebration.' he is celebrating early. i gave him the box wine we use to clean the drains."]],
    steps: [{ t: 'npc', npc: 'chad', zones: ['cheese'], say: "FRIDAY, baby! okay. new number. it has so many zeroes it looks like bubble wrap. sign this and you retire on a beach. don't sign it and... well. stuff keeps breaking, huh? freezers. lions. stores are fragile, chief. like eggs. or my dad.", after: "you hand it back unsigned. chad smiles like a shark at a golden corral and says 'that's fine. that's totally fine.' it is clearly not fine. a vein on his forehead is doing the cha-cha.", text: 'Talk to Chad in the Cheese Shop' },
      { t: 'inspect', clue: 'note', zone: 'stock', say: "a note on the stock room desk in block letters: 'SELL. OR THE CHEESE GETS IT.' with a little smiley face under it. somebody got in here. somebody with keys. and a stupid little pen.", text: 'Check the stock room (the sparkle by the desk)' },
      { t: 'goal', text: 'Make Friday\'s money goal' }],
    gossip: [[['a', 'he threatened the CHEESE?'], ['b', 'the cheese never did anything to anybody'], ['a', "she's done plenty to my colon"]], [['a', 'whoever left that note has keys'], ['b', 'so it\'s one of us. love a murder mystery for $14 an hour']], [['a', 'philippe gave chad the drain wine'], ['b', "chad said it had 'notes of oak'"], ['a', 'it has notes of drain']], [['a', 'chad said stores are fragile like his dad'], ['b', 'what happened to his dad'], ['a', "i didn't ask. i didn't want to know."]], [['a', 'gus tried to fight chad'], ['b', 'chad held him back with one hand like a cartoon'], ['a', 'gus kept swinging for a full minute']]],
    tease: 'Overheard in the break room: "deb found the security tapes. somebody just has to figure out the VCR."' },
  { title: 'The Tape', huddle: [['Deb', "week two, hon. i dug out the security tapes. the system's from 1998. it's a VCR. the last thing it recorded on purpose was a pay-per-view boxing match."], ['Dolores', "i know how to work a VCR. i'm not touching it. last time i touched one it ate my wedding video. honestly? good."], ['Gary', '...'], ['Hank', "gary's being quiet."], ['Dolores', "gary's always quiet."], ['Hank', "this is a GUILTY quiet. i know a guilty quiet. i'm married."]],
    steps: [{ t: 'talk', who: 'Deb', say: "the TV's on the stock room desk. press play. if it eats the tape, we never speak of it. if there's anything on there from the christmas party, we ALSO never speak of it.", text: 'Get the security tape from Deb' },
      { t: 'inspect', clue: 'tape', zone: 'stock', say: "grainy footage, 2:14 am: a guy in a hoodie pushing a stocker's dolly toward the freezers, doing a little dance. then 6 am in the lot: gary. talking to the suit. gary LAUGHS at something. gary has never laughed.", text: 'Watch the tape on the stock room desk' },
      { t: 'talk', who: 'Gary', say: "...okay. yes. i talked to him. he offered me a manager job at valumax. dental. a parking spot with my name on it. i said no. i swear to god i said no. i just thought about the dental for a while. my teeth are fucked, boss.", text: 'Ask Gary about the parking lot' },
      { t: 'goal', text: 'Make today\'s money goal' }],
    gossip: [[['a', 'gary met the suit?'], ['b', "gary says he said no. gary can't lie. his ears go red. they're red RIGHT NOW."]], [['a', 'a guy in a hoodie with a dolly'], ['b', 'that narrows it down to every stocker in ohio']], [['a', 'the hoodie guy did a little dance on the tape'], ['b', 'a victory jig. what a piece of shit.']], [['a', 'gary laughed on the tape'], ['b', "what's gary's laugh like"], ['a', 'like a door opening in a haunted house']], [['a', "what's on the christmas party tape"], ['b', 'deb. on the copier.'], ['a', 'ON the copier??'], ['b', 'we never speak of it']]],
    tease: 'Overheard in the break room: "gary heard chad on the phone. \'my guy\'s new. nobody suspects him.\' gee. who\'s new."' },
  { title: 'Three Clues', huddle: [['Gary', "boss. i heard chad on the phone in the lot. 'my guy has keys. he's new. nobody suspects him.' then he said 'love you mom' and hung up. that's all i got."], ['Hank', "somebody new. with keys. HMM. hmmmmm. HMMMMMMMM."], ['Brent', "wow that's so scary!! i'm gonna go stock something!! far away!! in a different part of the building!! bye!!"], ['Dolores', "whoever it is leaves crap behind. check the food court trash, the deals rack, the beer cave. go dig, boss."]],
    steps: [{ t: 'inspect', clue: 'receipt', zone: 'foodcourt', say: "a receipt in the food court trash: VALUMAX GAS STATION, 1:48 am. 1 energy drink, 1 pair of wire cutters, 1 'big boy' beef stick, 1 lottery ticket (loser). the profile of a criminal.", text: 'Search the food court (the sparkle)' },
      { t: 'inspect', clue: 'keys', zone: 'deals', say: "tucked behind the dented cans: a key-cutting receipt. '3 copies, STOCK ROOM.' paid in cash. signed with a little smiley face. who signs for cash? a sociopath, that's who.", text: 'Search the Deals rack (the sparkle)' },
      { t: 'inspect', clue: 'badge', zone: 'beer', say: "on the floor of the beer cave, half under a cooler: a name badge. SEASONAL STOCKER. the name's scratched off. but there's a smiley face on it. in glitter pen. GLITTER pen.", text: 'Search the beer cave (the sparkle)' },
      { t: 'goal', text: 'Make today\'s money goal' }],
    gossip: [[['a', 'a smiley face. on EVERYTHING.'], ['b', 'who draws a smiley face on a crime?'], ['a', 'a happy little criminal']], [['a', 'seasonal badge. we have ONE seasonal guy.'], ['b', "don't say it"], ['a', 'b-'], ['b', "DON'T say it out loud yet"]], [['a', 'he bought a beef stick with the wire cutters'], ['b', 'a snack for the crime'], ['a', 'you gotta keep your energy up when you\'re doing evil']], [['a', 'brent ran out of the huddle'], ['b', "he said 'far away' twice. guilty people say 'far away'. that's science."]], [['a', "chad said 'love you mom' on the phone"], ['b', 'chad has a mom?'], ['a', 'she must be so disappointed. like so so disappointed']]],
    tease: 'Overheard in the break room: "dolores wants to stake out the store tonight. she brought snacks. a suspicious amount of snacks."' },
  { title: 'Stakeout', huddle: [['Dolores', "tonight we stay late. you hide, lights off, and we see who shows up. bring a flashlight. and maybe a bat. i didn't say that."], ['Gus', "i'm staying too. if anybody touches the big cheese i'll scream so loud the cops come. then i'll scream at the cops."], ['Trixie', "can i bring elvis? he's a great lookout. he never blinks. ...that's two now. elvis and brent. huh."], ['Hank', "i'll be here anyway."], ['Dolores', "melons?"], ['Hank', "melons."]],
    steps: [{ t: 'goal', text: 'Make today\'s money goal' },
      { t: 'stakeout', text: 'Close up, hide in the store, and catch whoever shows up' },
      { t: 'inspect', clue: 'hoodie', zone: 'cheese', say: "he got away, but you've got his hoodie. inside: a stocker's cap. blue. a smiley face on the brim. it smells like body spray and fear.", text: 'Look at what he dropped (the sparkle in the Cheese Shop)' }],
    gossip: [[['a', 'are we really staking out the store?'], ['b', "dolores got night vision goggles from the toy aisle. they're pink. ages 4 to 7."]], [['a', 'i hope it\'s nobody we like'], ['b', "it's always somebody you like. that's how they got my uncle."]], [['a', 'what snacks did dolores bring'], ['b', 'four rotisserie chickens'], ['a', 'for a STAKEOUT?'], ['b', "she said it's gonna be a long night"]], [['a', 'the boss is gonna hide in that hat?'], ['b', "you can see that hat from space"], ['a', "it's fine. he'll think it's a lamp."]]],
    tease: 'Overheard in the break room: "brent didn\'t clock out last night. but he clocked in this morning. smiling. like a fucking psycho."' },
  { title: 'Brent', huddle: [['Gus', "a blue cap with a smiley face. we all know whose cap that is."], ['Dolores', "brent's on the floor right now. stocking. smiling. whistling. go talk to him, boss. carefully. he's like a raccoon. he'll bolt."], ['Hank', "and he's FAST. i saw him chase down a rolling cantaloupe. he caught it. looked at it. then let it go so he could catch it again."]],
    steps: [{ t: 'npc', npc: 'brent', zones: ['grocery', 'snacks', 'natural'], say: "oh hey boss!! is that... my cap? haha. no. i can explain. no i can't. i have literally nothing. BYE.", text: 'Confront Brent' },
      { t: 'chase', npc: 'brent', text: 'Catch Brent!' },
      { t: 'npc', npc: 'brent', zones: [], say: "okay okay okay okay. chad's my uncle. he said if i 'made the store look bad' he'd get me a car. i didn't even want a car. i wanted him to say he's proud of me. he's never said it. not once. he says it to his boat.", after: "tomorrow's the festival. he's bringing a bus of fake inspectors and a fake recall notice for the big cheese. i'm so sorry. i think i'm gonna throw up. not on you. near you.", text: 'Hear Brent out' },
      { t: 'talk', who: 'Dolores', say: "so it's the festival. fine. let that khaki prick come. we'll have the biggest day this store's ever had, and when he shows, you get on the PA and tell everybody the truth. brent's helping. right brent? ...he's crying. good.", text: 'Tell Dolores' }],
    gossip: [[['a', 'BRENT?'], ['b', "the nice ones. it's always the nice ones."]], [['a', "chad's his UNCLE."], ['b', 'imagine thanksgiving at that house'], ['a', 'they say grace to the stock market']], [['a', 'brent ran through the bakery and grabbed a croissant'], ['b', 'he left a dollar. mid-chase. that\'s what\'s so weird about him.']], [['a', "his uncle's proud of his boat but not him"], ['b', "that's the saddest shit i ever heard and i worked at a funeral home"]], [['a', 'brent threw up near the boss'], ['b', 'near. not on. he kept his word.'], ['a', 'integrity. in a weird way.']]],
    tease: 'Overheard in the break room: "tomorrow\'s the festival. tomorrow we end this khaki son of a bitch."' },
  { title: 'Showdown', huddle: [['Dolores', "festival day. biggest crowd of the year. chad's coming. let's have the best goddamn day this store's ever had."], ['Brent', "i'll tell everyone the truth on the mic. if my voice cracks, ignore it. if i cry, ignore it. if i shit my pants... honestly it's 50/50."], ['Gus', "the big cheese is ready. i talked to her last night. we had a long talk. she's ready."], ['Trixie', "elvis is ready too! i gave him extra honey! he's SO jacked up!"], ['Hank', "i brought melons."], ['Dolores', "why."], ['Hank', "festival."]],
    steps: [{ t: 'goal', text: 'Make the festival money goal' },
      { t: 'npc', npc: 'chad', zones: ['registers', 'custserv'], say: "big crowd! PERFECT. my 'inspectors' are in the lot with the 'recall notice'. they're my cousins. one's in a doctor costume from a halloween store. sign now and i send them home. last chance, merlin.", text: 'Face Chad by the entrance' },
      { t: 'pa', text: 'Get on the PA at Customer Service and tell everyone the truth' }],
    gossip: [[['a', "it's happening"], ['b', "i've never been this excited at work. usually i'm just here."], ['a', 'physically here. spiritually in a hot tub.']], [['a', "chad's cousins are in the lot in costumes"], ['b', 'the doctor one is wearing a stethoscope and no shirt']], [['a', 'i got forty bucks on the boss'], ['b', "who's the other side"], ['a', 'the shirtless doctor']]],
    ending: [['Chad Sterling', "you can't PROVE— ...they're booing me. why is everybody booing me. is that LION booing me? is the lion allowed to boo me??"], ['Brent', "sorry, uncle chad. i like it here. they have a lion. you have a boat."], ['Chad Sterling', "this isn't over! ...it's pretty over. corporate's gonna make me run the valumax in dayton. the beige one. oh god. oh god, the beige."], ['Dolores', "and STAY out, you khaki piece of shit. boss. you did it. the store's ours."], ['Gus', "the big cheese is crying. i'm crying. hank's crying."], ['Hank', "i'm not crying. i'm sweating out my eyes. it's the melons."], ['Dolores', "brent stays, by the way. on probation. with a smaller dolly. and gary gets dental. on me."], ['Gary', "...thank you."], ['Dolores', "gary spoke. everybody, gary spoke. what a goddamn day."]],
    tease: 'Overheard in the break room: "best festival ever. somebody should make a video game about this place. a dumb one."' },
];
// ---------- side quest: the Big Cheese heist (starts when you mess with the Big Cheese) ----------
const HEIST = { title: 'The Big Cheese Heist', huddle: [['Gus', "BOSS. THE BIG CHEESE. SHE'S GONE. the case is EMPTY. 800 pounds of cheese. kidnapped. cheesenapped. i'm gonna be sick."], ['Hank', "who steals 800 pounds of cheese? HOW do you steal 800 pounds of cheese? what do you do with it after? you can't fence a cheese."], ['Gus', "there's a trail. crumbs. the sick bastard's been NIBBLING on her. follow the crumbs, boss."]],
  steps: [{ t: 'inspect', clue: 'crumb1', zone: 'cheese', say: "a crumb trail. aged cheddar. somebody was snacking on her while they rolled her out. like eating your own hostage. it heads out of the cheese shop.", text: 'Follow the crumbs (sparkle in the Cheese Shop)' },
    { t: 'inspect', clue: 'crumb2', zone: 'cookware', say: "more crumbs. wide dolly tracks. and a dropped mitten. a HUGE mitten. this man has hands like two hams.", text: 'Follow the crumbs (sparkle by Cookware)' },
    { t: 'inspect', clue: 'crumb3', zone: 'foodcourt', say: "a flyer on a table: 'CHEESE WHEEL COLLECTORS SOCIETY. annual swap meet. bring your best wheel. NO COPS.' someone circled 'best wheel' three times and drew a heart.", text: 'Follow the crumbs (sparkle in the food court)' },
    { t: 'npc', npc: 'moose', zones: ['foodcourt'], say: "name's moose. moose larue. i collect wheels. tires, cheeses, a ferris wheel in my yard, no permit. this one's the crown jewel. finders keepers. ...you want her back? catch me first, merlin!", text: 'Find the cheese collector in the food court' },
    { t: 'chase', npc: 'moose', text: 'Catch Moose LaRue!' },
    { t: 'talk', who: 'Gus', say: "YOU FOUND HER. she's back in the case. she's cold. she's home. i'm not crying. it's the cooler. it makes my eyes wet. here. take this. take ALL of it. i was saving it for a boat but fuck the boat.", reward: 750, text: 'Bring the news to Gus' }],
  gossip: [[['a', 'somebody stole the big cheese'], ['b', 'that cheese is older than me. she has a birthday. we sing to her.']], [['a', "gus hasn't stopped crying"], ['b', "he made a missing poster. it's just a circle."], ['a', "it's a really good circle though"]], [['a', 'who steals a cheese'], ['b', 'a cheese guy. a big weird cheese guy.']], [['a', "hank thinks it's an inside job"], ['b', "hank thinks the moon is an inside job"]]] };
// what story people say when there's nothing story-wise to say (no repeats till the list runs out)
const SNPC_IDLE = {
  chad: ["i'm not here. i'm a customer. i'm customering.", "don't mind me. just checking out your shelving. sexually— STRUCTURALLY. structurally.", "you ever think about how much money you'd have if you weren't you?", "love the hat. very brave. for a business owner.", "my therapist says i need to stop buying things that don't want to be bought. she's fired."],
  brent: ["just stocking! lots to stock! busy busy!", "hi boss! you look great! is that a new hat? same hat? love it!", "i'm not sweating. it's the freezers. there's a lot of freezer in my area."],
  pruitt: ["i'm working. please don't skate near my clipboard.", "i've seen things in this county you wouldn't believe. gas station sushi. with a ball pit.", "the wizard hat is a hairnet violation. i'm letting it slide. barely."],
  moose: ["you'll never catch me, merlin.", "i got a cheese guy. i got a tire guy. i don't got a cardio guy."],
  hood: ['...', '(heavy breathing. smells like body spray.)'],
};

// ---------- state ----------
function S() { if (!ST.story) ST.story = { ch: 0, step: 0, dayStarted: 0, done: false }; if (!ST.heist) ST.heist = { state: 'off', step: 0, day: 0 }; return ST.story; }
function mainChapter() { const s = S(); return s.done ? null : MAIN[s.ch]; }
function activeLines() { // [line id, chapter, step index] for everything running today
  const out = [], s = S(), h = ST.heist; const c = mainChapter(); if (c && s.dayStarted === ST.day) out.push(['main', c, s.step]);
  if (h.state === 'missing') out.push(['heist', HEIST, h.step]); return out;
}
function curStep(line) { if (line === 'main') { const c = mainChapter(); return c && S().dayStarted === ST.day ? c.steps[S().step] : null; } if (line === 'heist' && ST.heist.state === 'missing') return HEIST.steps[ST.heist.step]; return null; }
// called from startDay: today's chapter begins (the huddle plays once the day is on screen), the heist moves on
function storyStartDay() {
  const s = S(), h = ST.heist; RT.snpcs = []; RT.clues = []; RT.storyBits = { insp: null, chase: null };
  if (!s.done && s.dayStarted !== ST.day) { if (s.dayStarted && s.step >= MAIN[s.ch].steps.length) { s.ch++; s.step = 0; } if (s.ch >= MAIN.length) s.done = true; else { s.dayStarted = ST.day; RT.huddle = 'main'; } }
  if (h.state === 'hint' && ST.day > h.day) { h.state = 'missing'; h.step = 0; RT.huddleHeist = true; }
  for (const [line] of activeLines()) setupStep(line);
}
function chapterDone(line) { if (line === 'main') return S().step >= MAIN[S().ch].steps.length; return ST.heist.state === 'done'; }
function advance(line) {
  if (line === 'main') { const s = S(); s.step++; const c = MAIN[s.ch]; if (s.step >= c.steps.length) { toast(`Chapter ${s.ch + 1} done: ${c.title}.`, 'good'); MUSIC.sting('good'); if (c.ending) playScene(c.ending, () => { s.done = true; toast('The store is yours. Thanks for playing the story. The store keeps going.', 'good'); }); if (s.ch === MAIN.length - 1 && !c.ending) s.done = true; } else setupStep('main'); }
  else { const h = ST.heist; h.step++; if (h.step >= HEIST.steps.length) { h.state = 'done'; toast('Side quest done: The Big Cheese Heist.', 'good'); } else setupStep('heist'); }
  sfx('good'); saveMid();
}
// ---------- the pieces each step needs in the world ----------
function zoneSpot(zone) { // a floor tile in the zone you can stand next to (clues can't hide between shelves)
  if (zone === 'stock') { const S2 = W.stockRect; return [S2[0] + 12, S2[3] - 1]; }
  const ok = ([x, y]) => [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dx, dy]) => inb(x + dx, y + dy) && !W.solid[idx(x + dx, y + dy)] && !W.outdoor[idx(x + dx, y + dy)]);
  const c = zoneTiles(zone).filter(ok); return c.length ? pick(Math.random, c) : randomZoneTile([zone]);
}
function setupStep(line) {
  const st = curStep(line); if (!st) return;
  if (st.t === 'npc' || st.t === 'chase') spawnSnpc(st.npc, st.zones || []);
  if (st.t === 'inspect' && !RT.clues.find(c => c.clue === st.clue)) { let t = zoneSpot(st.zone); if (st.clue === 'note' || st.clue === 'tape') t = [47, 11]; if (t) RT.clues.push({ clue: st.clue, line, x: t[0], y: t[1] }); }
  if (st.t === 'mop') { RT.storyMop = 0; for (let i = 0; i < st.n; i++) { const t = randomZoneTile([st.zone]); if (t && !RT.spills.find(s => s.x === t[0] && s.y === t[1])) RT.spills.push({ id: RT.nextId++, x: t[0], y: t[1], kind: st.kind, hp: 2, story: true }); } }
  if (st.t === 'fix' && ST.anims[st.anim]) { ST.anims[st.anim].broken = true; ST.anims[st.anim].fix = 0; }
  if (st.t === 'inspection') RT.storyBits.insp = { t: st.secs };
}
function spawnSnpc(id, zones) {
  if (RT.snpcs.find(n => n.id === id)) return; const t = zones.length ? randomZoneTile(zones) : [Math.floor(PL.x / T), Math.floor(PL.y / T) + 1]; if (!t) return;
  RT.snpcs.push({ id, name: SNPC_NAMES[id], look: SNPC_LOOKS[id], x: (t[0] + 0.5) * T, y: (t[1] + 0.7) * T, dir: 'down', frame: 0, anim: 0, path: null, pi: 0, state: 'idle', timer: 3, zones });
}
// ---------- talking: story lines get first say with anyone they involve ----------
function storyTalk(name) {
  for (const [line] of activeLines()) { const st = curStep(line); if (st && st.t === 'talk' && st.who === name) { showDialog(name, st.say, () => { if (st.reward) { addMoney(st.reward, PL.x, PL.y - 30); RT.day.quest += st.reward; } advance(line); }, st.reward ? `+${fmtMoney(st.reward)}` : null); return true; } }
  return false;
}
function talkSnpc(n) {
  sfx('talk'); for (const [line] of activeLines()) { const st = curStep(line);
    if (st && st.t === 'npc' && st.npc === n.id) { showDialog(n.name, st.say, () => { if (st.after) showDialog(n.name, st.after, () => advance(line)); else advance(line); if (n.id === 'moose' || (n.id === 'brent' && /BYE/.test(st.say))) { n.state = 'flee'; } }); return; } }
  showDialog(n.name, SNPC_IDLE[n.id] ? bagPick('snpc_' + n.id, SNPC_IDLE[n.id]) : '...');
}
// ---------- every frame ----------
function updateStory(dt) {
  if (!RT.snpcs) return; S();
  if (RT.huddle && !RT.dialog && !RT.menu && RT.dayT > 0.3) { const c = MAIN[S().ch]; RT.huddle = null; playScene([[`Chapter ${S().ch + 1}: ${c.title}`, `${weekday()} morning. the crew huddles up in the stock room before the doors open.`]].concat(c.huddle), () => { if (RT.huddleHeist) { RT.huddleHeist = false; playScene(HEIST.huddle); } }); }
  else if (RT.huddleHeist && !RT.huddle && !RT.dialog && !RT.menu && RT.dayT > 0.3 && !mainChapter()) { RT.huddleHeist = false; playScene(HEIST.huddle); }
  for (const n of RT.snpcs) updateSnpc(n, dt);
  for (const [line] of activeLines()) { const st = curStep(line); if (!st) continue;
    if ((st.t === 'npc' || st.t === 'chase') && !RT.snpcs.find(n => n.id === st.npc)) spawnSnpc(st.npc, st.zones || ['registers']); // whoever the step needs is always somewhere
    if (st.t === 'goal' && earnedToday() >= dayGoal()) advance(line);
    else if (st.t === 'mop' && !RT.spills.some(s => s.story)) advance(line);
    else if (st.t === 'fix' && ST.anims[st.anim] && !ST.anims[st.anim].broken) advance(line);
    else if (st.t === 'chase') { const n = RT.snpcs.find(n => n.id === st.npc); if (n && Math.hypot(n.x - PL.x, n.y - PL.y) < 18) { n.state = 'caught'; n.timer = 999; floatText(n.x, n.y - 30, 'GOTCHA', '#ffe14d'); sfx('good'); if (line === 'heist') { const g = W.objs.find(o => o.type === 'bigcheese'); if (g) g.hidden = false; ST.heist.cheeseBack = true; showDialog(n.name, 'fine! FINE. take your wheel. she\'s too heavy anyway. i threw out my back, my front, and something in between.', () => { RT.snpcs = RT.snpcs.filter(x => x !== n); advance(line); }); } else advance(line); } }
    else if (st.t === 'inspection') { const ins = RT.storyBits.insp; if (ins) { ins.t -= dt; const ok = !RT.spills.length && ST.cheeseTemp <= 40 && !DEPTS.some(d => d.max && deptOpen(d) && fill(d.id) < 0.15);
        if (ok && ins.t < st.secs - 20) { RT.storyBits.insp = null; advance(line); } else if (ins.t <= 0) { ins.t = 120; toast('Inspector Pruitt: "i\'ll take another lap. you have two more minutes. fix your shit."', 'warn'); } } }
    else if (st.t === 'stakeout' && RT.stakeout === 'done') { RT.stakeout = null; advance(line); }
  }
  if (RT.stakeout === 'on') updateStakeout(dt);
}
function updateSnpc(n, dt) {
  if (n.state === 'caught') { n.frame = 0; return; }
  if (n.state === 'flee') { // run from the boss toward a far tile, re-pick when close or arrived
    const sp = (PL.walk ? 50 : maxSpeed()) * 0.82; if (!n.path || n.pi >= n.path.length || (n.repick = (n.repick || 0) - dt) <= 0) { n.repick = 2.5; let best = null, bd = -1; for (let k = 0; k < 14; k++) { const zs = DEPTS.filter(d => d.max && deptOpen(d)).map(d => d.id), t = randomZoneTile([pick(Math.random, zs)]); if (!t) continue; const d = Math.hypot(t[0] * T - PL.x, t[1] * T - PL.y); if (d > bd) { bd = d; best = t; } } if (best) goTo(n, best[0] + 0.5, best[1] + 0.7); }
    stepPath(n, dt, sp); if (Math.random() < dt * 0.6) bubble(n, pick(Math.random, ['nope!', 'can\'t catch me!', 'NOT TODAY', 'excuse me! sorry! excuse me!', 'oh fuck oh fuck', 'MY LEGS', 'i do parkour!', 'tell my mom i love her']), 1.2); if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; } return; }
  if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; }
  if (n.state === 'walk') { if (stepPath(n, dt, 40)) { n.state = 'idle'; n.timer = 3 + Math.random() * 4; } return; }
  n.timer -= dt; n.frame = 0; if (n.timer > 0) return; if (n.zones.length) { const t = randomZoneTile(n.zones); if (t) { n.state = 'walk'; goTo(n, t[0] + 0.5, t[1] + 0.7); } } else n.timer = 5;
}
function snpcNear(px, py, r) { let best = null, bd = r; for (const n of RT.snpcs || []) { const d = Math.hypot(n.x - px, n.y - 4 - py); if (d < bd) { bd = d; best = n; } } return best; }
function clueAt(tx, ty) { return (RT.clues || []).find(c => c.x === tx && c.y === ty) || null; }
function inspectClue(c) {
  RT.clues = RT.clues.filter(x => x !== c); const st = curStep(c.line); sparkle(c.x * T + 8, c.y * T + 8);
  if (st && st.t === 'inspect' && st.clue === c.clue) showDialog('Clue', st.say, () => advance(c.line)); else showDialog('Clue', 'nothing new here.');
}
// a short scene: lines in order, each with the speaker's portrait
function playScene(lines, done) { const go = i => { if (i >= lines.length) return done && done(); const [who, text] = lines[i]; showDialog(who, text, () => go(i + 1)); }; go(0); }

// ---------- the stakeout: after closing on chapter 8, the store goes dark and someone shows up ----------
function stakeoutStep() { const st = curStep('main'); return st && st.t === 'stakeout'; }
function startStakeout() {
  RT.stakeout = 'on'; RT.stakeT = 40; ST.minute = 23 * 60; RT.custs = []; const S2 = W.stockRect; PL.x = (S2[0] + 8.5) * T; PL.y = (S2[3] + 3.7) * T; PL.dir = 'down';
  RT.snpcs = RT.snpcs.filter(n => n.id !== 'hood'); spawnSnpc('hood', ['cheese']); const h = RT.snpcs.find(n => n.id === 'hood'); if (h) h.state = 'idle';
  playScene([['Dolores', '(whispering) okay. lights off. he\'s gonna go for the big cheese. when you see him, GO. and don\'t trip on the chickens.'], ['Gus', '(whispering) if he touches her i\'m screaming. i\'m already kind of screaming. on the inside.']]);
}
function updateStakeout(dt) {
  RT.stakeT -= dt; const h = RT.snpcs.find(n => n.id === 'hood');
  if (h && h.state !== 'flee' && Math.hypot(h.x - PL.x, h.y - PL.y) < 6 * T) { h.state = 'flee'; bubble(h, '!!!', 1.5); }
  if (h && h.state === 'flee' && Math.hypot(h.x - PL.x, h.y - PL.y) < 18) { RT.snpcs = RT.snpcs.filter(n => n !== h); RT.stakeout = 'over'; showDialog('The Hooded Figure', '(he wriggles out of his hoodie like a greased-up eel and bolts out the exit. you\'re holding the hoodie. it\'s warm. ew.)', () => { RT.stakeout = 'done'; }); return; }
  if (RT.stakeT <= 0) { RT.snpcs = RT.snpcs.filter(n => n !== h); RT.stakeout = 'over'; showDialog('Dolores', 'he\'s out the exit! slippery little bastard. but look, he dropped something by the cheese.', () => { RT.stakeout = 'done'; }); }
}

// ---------- favors: a shopper asks you to fetch something from an aisle ----------
const FAVOR_ASK = ['hey, could you grab me {item} from {dept}? my knees don\'t do aisles anymore.', 'i\'m holding my spot in line. can you get me {item}? it\'s in {dept}. i think.', 'my kid hid somewhere and i can\'t leave this spot. could you get {item} from {dept}?', 'i forgot {item}. it\'s in {dept}. i\'ll tip. i\'m a good tipper. ask anybody.'];
const FAVOR_THANKS = ['you\'re an angel on wheels.', 'perfect! here, for your trouble.', 'oh you got the good one. here.', 'you didn\'t have to do that. but you did. here.'];
function maybeFavor(dt) {
  if (RT.favor || ST.phase !== 'day' || (RT.favorT = (RT.favorT ?? 30) - dt) > 0) return; RT.favorT = 50 + Math.random() * 40;
  const c = pick(Math.random, RT.custs.filter(c => c.type !== 'kid' && c.state === 'browse' && !custOutside(c) && c.list.length)); if (!c) return;
  const d = DEPT[pick(Math.random, DEPTS.filter(d => d.max && deptOpen(d) && d.items && d.id !== c.cur).map(d => d.id))]; if (!d) return;
  c.state = 'favor'; c.timer = 150; c.path = null; c.favor = { dept: d.id, item: pick(Math.random, d.items), state: 'ask' }; bubble(c, '!', 999, 'favor');
}
function talkFavor(c) {
  const f = c.favor, name = personaName(c);
  if (f.state === 'ask') { f.state = 'fetch'; RT.favor = c; return showDialog(name, pick(Math.random, FAVOR_ASK).replace('{item}', f.item).replace('{dept}', DEPT[f.dept].name.replace('International: ', '')), null, `Go to ${DEPT[f.dept].name}, face a shelf there and press Space to take ${f.item}.`, null, faceOf(c, 'n')); }
  if (f.state === 'got') { const tip = 6 + Math.round(Math.random() * 10); addMoney(tip, c.x, c.y - 26); RT.day.tips += tip; moodHit(c, 20); RT.favor = null; c.favor = null; c.bubble = null; PL.item = null; c.state = 'walk'; nextTask(c); questEvent('help'); return showDialog(name, pick(Math.random, FAVOR_THANKS), null, `+${fmtMoney(tip)}`, null, faceOf(c, 'happy')); }
  showDialog(name, `${f.item}. from ${DEPT[f.dept].name.replace('International: ', '').toLowerCase()}. please.`, null, null, null, faceOf(c, 'n'));
}
function updateFavorCust(c, dt) { c.frame = 0; c.timer -= dt; if (c.timer <= 0) { if (RT.favor === c) { RT.favor = null; PL.item = null; } c.favor = null; c.bubble = null; bubble(c, 'forget it. i\'ll get it myself.', 3, 'mad'); moodHit(c, -6); c.state = 'walk'; nextTask(c); } }
// ---------- aisles: Space on a shelf tells you what's there (and lets you pick an item for a favor) ----------
const AISLE_JOKES = ['a jar with no english on it. it\'s winking at you.', 'a can you\'re pretty sure is from 2014.', 'something labelled "spicy" that\'s labelled "spicy" four times.', 'a box with a cartoon animal that looks nervous.', 'the exact thing someone asked you for last tuesday.', 'a family-size bag that no family needs.'];
function shelfInfo(o, dept) {
  if (RT.favor && RT.favor.favor && RT.favor.favor.state === 'fetch' && RT.favor.favor.dept === dept.id) return { act: 'pickitem', o, dept, label: `Space: take ${RT.favor.favor.item} for ${personaName(RT.favor)}` };
  return { act: 'browse', o, dept, label: `${dept.name}: ${ST.stock[dept.id]}/${dept.max}. Space: look at the shelf` };
}
function browseShelf(t) {
  const d = t.dept, lab = (W.labels.find(l => Math.abs(l.y - (t.o.y + 1.05)) < 0.1 && Math.abs(l.x - t.o.x) < 6) || {}).text;
  flash(`${lab || d.name.replace('International: ', '')}: ${(d.items || []).slice(0, 3).join(', ')}... and ${pick(Math.random, AISLE_JOKES)}`);
}
function pickItem(t) { const c = RT.favor; if (!c || !c.favor) return; c.favor.state = 'got'; PL.item = c.favor.item; sfx('pick'); toast(`Got ${c.favor.item}. Bring it to ${personaName(c)}.`, 'good'); }

// ---------- what the quest log + markers show ----------
function storyTarget() { // where the main / heist step wants you: [px, py] or null
  for (const [line] of activeLines()) { const st = curStep(line); if (!st) continue;
    if (st.t === 'talk') { const g = (W.givers || []).find(g => g.gv.name === st.who); if (g) return [g.px, g.py]; const s = RT.staff.find(s => s.name === st.who); if (s) return [s.x, s.y]; }
    if (st.t === 'npc' || st.t === 'chase') { const n = (RT.snpcs || []).find(n => n.id === st.npc); if (n) return [n.x, n.y]; }
    if (st.t === 'inspect') { const c = (RT.clues || []).find(c => c.clue === st.clue); if (c) return [c.x * T + 8, c.y * T + 12]; }
    if (st.t === 'pa') return [80 * T + 8, 54 * T + 12];
    if (st.t === 'stakeout' && RT.goalHit) { const b = W.spots.bed; return [b[0] * T, b[1] * T]; }
  }
  if (RT.favor && RT.favor.favor && RT.favor.favor.state === 'got') return [RT.favor.x, RT.favor.y];
  return null;
}
function storyLogHTML() {
  const s = S(), h = ST.heist, c = mainChapter(); let out = '';
  if (c) { const st = s.dayStarted === ST.day ? c.steps[s.step] : null; out += `<h3>Main story · Chapter ${s.ch + 1} of ${MAIN.length}: ${typo(c.title)}</h3><div>${st ? typo(st.text) + (st.t === 'inspection' && RT.storyBits.insp ? ` <b class="money">${Math.ceil(RT.storyBits.insp.t)}s</b>` : '') : 'Next chapter starts tomorrow morning.'}</div>`; }
  else out += `<h3>Main story</h3><div>The Buyout is over. The store is yours.</div>`;
  if (h.state === 'missing') out += `<h3>Side quest: ${HEIST.title}</h3><div>${typo(HEIST.steps[h.step].text)}</div>`;
  if (RT.favor && RT.favor.favor) out += `<h3>Favor for ${typo(personaName(RT.favor))}</h3><div>${RT.favor.favor.state === 'got' ? `Bring ${RT.favor.favor.item} back.` : `Get ${RT.favor.favor.item} from ${DEPT[RT.favor.favor.dept].name}.`}</div>`;
  return out;
}
function storyGossip(a, b) { if (Math.random() < 0.45) return null; const pools = []; const c = mainChapter(); if (c && S().dayStarted === ST.day) pools.push(...c.gossip); if (ST.heist.state === 'missing') pools.push(...HEIST.gossip); return pools.length ? bagPick(`gossip_${S().ch}_${ST.heist.state}`, pools) : null; }
function drawStory() { // story people, clue sparkles, the purple star over where the story wants you
  const g = R.g, SC = R.SC;
  for (const c of RT.clues || []) { const x = c.x * T + 8, y = c.y * T + 8; if (!onScreen(x, y)) continue; for (let i = 0; i < 2; i++) if (Math.random() < 0.3) RT.parts.push({ x: x + (Math.random() - 0.5) * 12, y: y + (Math.random() - 0.5) * 8, vx: 0, vy: -14, t: 0.5, c: pick(Math.random, ['#e0b0ff', '#ffffff', '#ffe14d']) }); }
  const tg = storyTarget(); if (!tg || RT.menu || RT.dialog) return; const x = sx(tg[0]), y = sy(tg[1] - 34), m = 30 * SC;
  if (x > m && x < R.cv.width - m && y > m && y < R.cv.height - m) { questMarkStar(x, y); return; }
  const cx = R.cv.width / 2, cy = R.cv.height / 2, a = Math.atan2(y - cy, x - cx), k = Math.min((R.cv.width / 2 - m) / Math.abs(Math.cos(a) || 1e-6), (R.cv.height / 2 - m) / Math.abs(Math.sin(a) || 1e-6));
  g.save(); g.translate(cx + Math.cos(a) * k, cy + Math.sin(a) * k); g.rotate(a); g.fillStyle = '#c890ff'; g.strokeStyle = '#2a1d22'; g.lineWidth = 1.5 * SC; g.beginPath(); g.moveTo(11 * SC, 0); g.lineTo(-6 * SC, -8 * SC); g.lineTo(-2 * SC, 0); g.lineTo(-6 * SC, 8 * SC); g.closePath(); g.fill(); g.stroke(); g.restore();
}
function questMarkStar(x, y) { const g = R.g, SC = R.SC, bob = Math.round(Math.sin(R.t * 5) * 1.5) * SC; g.font = `${Math.round(11 * SC)}px "Press Start 2P", monospace`; g.textAlign = 'center'; g.lineWidth = 3 * SC; g.strokeStyle = '#2a1d22'; g.strokeText('*', x, y + bob + 4 * SC); g.fillStyle = '#c890ff'; g.fillText('*', x, y + bob + 4 * SC); g.textAlign = 'left'; }
