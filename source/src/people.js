// ===== people: everyone in the store is somebody =====
// every shopper gets a persona (name, attitude, how much patience they have, what they'll overshare). regulars come back
// on different days in different clothes and their lives move on between visits. talk to someone too much and they get
// irritated, then storm off or shove you. shoppers talk, bicker and bump carts with each other.

// ---------- portraits (32x32, drawn from the same look as the walking sprite) ----------
function portraitSprite(o, expr) {
  return spr(`face_${o.key}_${expr || 'n'}`, 32, 32, g => {
    const sk = o.skin, sd = shade(sk, -0.18), hair = o.hair, shirt = o.shirt;
    // shoulders + shirt
    P(g, 3, 25, 26, 7, shirt); P(g, 3, 25, 26, 1, shade(shirt, 0.25)); P(g, 25, 26, 4, 6, shade(shirt, -0.2));
    if (o.pattern === 'stripe') { P(g, 3, 27, 26, 1, o.pc); P(g, 3, 30, 26, 1, o.pc); }
    if (o.pattern === 'logo') { P(g, 19, 28, 3, 3, o.pc); }
    if (o.pattern === 'flowers') for (const [x, y] of [[6, 27], [22, 29], [11, 30]]) { P(g, x, y, 1, 1, '#ff8fc0'); P(g, x + 1, y, 1, 1, '#fff6a0'); }
    if (o.apron) P(g, 9, 26, 14, 6, o.apron);
    P(g, 13, 22, 6, 4, sd); P(g, 13, 23, 6, 2, sk);
    // head
    [[4, 8], [2, 12], [1, 14], [1, 14], [0, 16], [0, 16], [0, 16], [0, 16], [0, 16], [0, 16], [0, 16], [1, 14], [1, 14], [2, 12], [3, 10], [5, 6]].forEach(([ox, w], i) => P(g, 8 + ox, 6 + i, w, 1, sk));
    P(g, 22, 9, 2, 10, sd); P(g, 7, 12, 1, 4, sk); P(g, 24, 12, 1, 4, sd); // ears
    const mad = expr === 'mad' || expr === 'fume', happy = expr === 'happy';
    // brows + eyes
    const bc = o.old ? '#d0d0d8' : shade(hair, -0.1);
    if (mad) { P(g, 10, 11, 4, 1, bc); P(g, 12, 10, 2, 1, bc); P(g, 18, 11, 4, 1, bc); P(g, 18, 10, 2, 1, bc); } else { P(g, 10, 10, 4, 1, bc); P(g, 18, 10, 4, 1, bc); }
    if (happy) { P(g, 11, 13, 3, 1, '#2a1b1b'); P(g, 18, 13, 3, 1, '#2a1b1b'); } else { P(g, 11, 12, 3, 3, '#2a1b1b'); P(g, 18, 12, 3, 3, '#2a1b1b'); P(g, 11, 12, 1, 1, '#ffffff'); P(g, 18, 12, 1, 1, '#ffffff'); }
    P(g, 15, 15, 2, 2, sd); P(g, 9, 16, 2, 1, '#f0a0a0'); P(g, 21, 16, 2, 1, '#f0a0a0');
    if (o.old) { P(g, 9, 15, 2, 1, sd); P(g, 21, 15, 2, 1, sd); }
    // mouth
    if (happy) { P(g, 13, 18, 6, 1, '#8a3a2a'); P(g, 12, 17, 1, 1, '#8a3a2a'); P(g, 19, 17, 1, 1, '#8a3a2a'); P(g, 14, 19, 4, 1, '#c85a4a'); }
    else if (mad) { P(g, 13, 19, 6, 1, '#8a3a2a'); P(g, 12, 20, 1, 1, '#8a3a2a'); P(g, 19, 20, 1, 1, '#8a3a2a'); if (expr === 'fume') { P(g, 25, 4, 2, 2, '#ffffff'); P(g, 27, 2, 2, 2, '#e8e8f0'); P(g, 9, 16, 3, 1, '#ff6a5a'); P(g, 20, 16, 3, 1, '#ff6a5a'); } }
    else P(g, 13, 18, 6, 1, '#8a3a2a');
    // beard
    if (o.beard) { const b = shade(hair, -0.05); P(g, 8, 15, 2, 4, b); P(g, 22, 15, 2, 4, b); P(g, 9, 18, 14, 2, b); P(g, 10, 20, 12, 2, b); P(g, 12, 22, 8, 1, b); P(g, 13, 18, 6, 1, happy ? '#c85a4a' : '#6a3a3a'); }
    // hair / hats
    const st = o.style, hl = shade(hair, 0.3);
    const top = () => { P(g, 9, 3, 14, 3, hair); P(g, 7, 5, 18, 3, hair); P(g, 11, 3, 6, 1, hl); };
    if (st === 'cap') { const c = o.hat; P(g, 8, 3, 16, 5, c); P(g, 6, 7, 20, 2, shade(c, -0.3)); P(g, 10, 3, 5, 1, shade(c, 0.35)); P(g, 7, 9, 2, 4, hair); P(g, 23, 9, 2, 4, hair); }
    else if (st === 'beanie') { const c = o.hat; P(g, 7, 2, 18, 7, c); P(g, 7, 8, 18, 2, shade(c, -0.3)); for (let x = 9; x < 24; x += 3) P(g, x, 4, 1, 4, shade(c, -0.15)); disc(g, 16, 1, 2, '#f4f4f0'); }
    else if (st === 'propeller') { P(g, 7, 3, 9, 6, '#e23a2e'); P(g, 16, 3, 9, 6, '#2e7de2'); P(g, 15, 0, 2, 3, '#6a6f78'); P(g, 9, 0, 14, 1, '#f2c230'); }
    else if (st === 'sunhat') { P(g, 9, 0, 14, 5, '#f0e2b0'); P(g, 9, 4, 14, 1, '#d8342a'); P(g, 2, 6, 28, 3, '#e8d8a0'); P(g, 2, 6, 28, 1, '#f8ecc0'); }
    else if (st === 'bald') { P(g, 7, 9, 2, 5, hair); P(g, 23, 9, 2, 5, hair); P(g, 12, 6, 4, 1, shade(sk, 0.3)); }
    else { top(); P(g, 7, 8, 2, 6, hair); P(g, 23, 8, 2, 6, hair);
      if (st === 'long') { P(g, 5, 8, 4, 16, hair); P(g, 23, 8, 4, 16, hair); }
      if (st === 'bun') disc(g, 16, 1, 3, hair);
      if (st === 'pony') { P(g, 25, 7, 3, 9, hair); }
      if (st === 'curly') { for (let x = 7; x < 26; x += 3) disc(g, x, 4, 2, hair); P(g, 5, 7, 3, 8, hair); P(g, 24, 7, 3, 8, hair); } }
    if (o.glasses) { const f = o.glasses, sun = f === '#1a1a24'; P(g, 9, 11, 6, 1, f); P(g, 17, 11, 6, 1, f); P(g, 9, 11, 1, 5, f); P(g, 14, 11, 1, 5, f); P(g, 17, 11, 1, 5, f); P(g, 22, 11, 1, 5, f); P(g, 9, 15, 6, 1, f); P(g, 17, 15, 6, 1, f); P(g, 15, 12, 2, 1, f);
      if (sun) { P(g, 10, 12, 4, 3, '#1a1a24'); P(g, 18, 12, 4, 3, '#1a1a24'); P(g, 10, 12, 1, 1, '#6a8aff'); } }
    if (o.costume === 'jogger') P(g, 7, 7, 18, 2, '#e23a2e');
    if (o.costume === 'banana') { for (let y = 0; y < 32; y++) { const w = Math.round(13 - Math.abs(y - 16) * 0.35); P(g, 16 - w - 3, y, 4, 1, '#f6d83a'); P(g, 16 + w - 1, y, 4, 1, '#dcae1c'); } P(g, 6, 0, 20, 5, '#f6d83a'); P(g, 15, -2, 2, 4, '#6a4a1a'); }
    if (o.parrot) { P(g, 24, 18, 6, 6, '#2fa84f'); P(g, 25, 16, 4, 3, '#2fa84f'); P(g, 28, 17, 2, 2, '#f2c230'); P(g, 26, 17, 1, 1, '#1a1a1a'); P(g, 24, 22, 2, 4, '#d8342a'); }
  }, true);
}
// characters that are props (Elvis, Corn, Butter, Todd...) get their sprite framed into a portrait
function propPortrait(name, frame, sx, sy, sw, sh) {
  return spr(`face_prop_${name}_${frame}_${sx}_${sy}`, 32, 32, g => { const s = propSprite(name, frame); if (s) { g.imageSmoothingEnabled = false; g.drawImage(s, sx, sy, sw, sh, 0, 0, 32, 32); } });
}
const PROP_FACES = { 'Elvis (from somewhere)': ['elvis', 0, 5, 0, 24, 24], 'Corn': ['corn', 0, 1, 1, 16, 16], 'Butter': ['corn', 0, 18, 4, 16, 16], 'Todd': ['todd', 0, 0, 0, 10, 7], 'Captain Todd': ['todd', 0, 0, 0, 10, 7], 'The Hippo': ['pond', 0, 26, 12, 22, 16] };

// ---------- names, attitudes, oversharing ----------
const FIRST_NAMES = ['Barb', 'Steve', 'Tammy', 'Doug', 'Keisha', 'Raj', 'Brenda', 'Luis', 'Megan', 'Ron', 'Jolene', 'Tyrone', 'Ashley', 'Gene', 'Mei', 'Darnell', 'Patty', 'Kyle', 'Nadia', 'Hal', 'Crystal', 'Omar', 'Debbie', 'Travis', 'Yolanda', 'Chet', 'Priscilla', 'Bo', 'Wendy', 'Marco', 'Gloria', 'Trent', 'Ingrid', 'Duane', 'Fatima', 'Lyle'];
// patience = how many times you can talk to them before they snap. line pools per attitude: hi (first time), more (second), annoyed, snap.
const ATTITUDES = {
  chatty:   { patience: 6, hi: ["oh hi! okay so. you're not gonna believe this.", "you work here? perfect. i need to tell somebody this and my therapist blocked my number.", "hiii. okay don't judge me but."], more: ["anyway that's my whole life. it's a lot. my sister calls it 'a cautionary tale'.", "sorry, i talk when i'm nervous. and when i'm not nervous. and in my sleep. my husband sleeps in the garage.", "oh and ANOTHER thing. no wait, it's the same thing, i'm just mad about it again."] },
  grumpy:   { patience: 2, hi: ["what.", "make it quick, gandalf.", "i'm not here to make friends. i'm here to buy ham and leave and die."], more: ["still here?", "i said what i said, hat boy.", "you're blocking the pickles. i will go THROUGH you."] },
  sweet:    { patience: 7, hi: ["oh, aren't you a dear. a dear in a dunce cap.", "hello sweetheart! you look like you haven't slept since the clinton administration.", "well hello there, little wizard. are you lost? is your mommy here?"], more: ["you remind me of my nephew. he also wore hats. he's in prison now, but he wore hats.", "have you eaten today? you look like a sad little pretzel.", "i'll let you get back to it, hon. you poor thing. you poor ugly thing. i mean that with love."] },
  rushed:   { patience: 1, hi: ["can't talk, double parked. in a handicap spot. i'm not handicapped. i'm in a HURRY.", "sorry, i have nine minutes to live my life.", "no time. love the hat. hate you. bye."], more: ["still can't talk.", "i'm LITERALLY leaving. i'm leaving in spirit already."] },
  anxious:  { patience: 4, hi: ["oh! sorry. am i in the way? i'm always in the way. my mom said i was in the way in the WOMB.", "is it okay that i'm here? like in general? on earth?", "hi. sorry. hi. sorry for saying hi."], more: ["i've walked past the tahini four times. i can't commit. i couldn't commit to my fiancé either. he married a pilates instructor.", "do you think the lion is mad at me. he looked at me. he LOOKED at me."] },
  showoff:  { patience: 3, hi: ["you probably recognize me. local commercial. 'injured? call dwayne.' i'm dwayne.", "nice skates. i used to compete. regionals. i lost to a girl with one leg. she was GOOD.", "don't mind me, just carb loading. for life."], more: ["i could do your job. faster. backwards. drunk. i've done it. at a different store. they fired me.", "feel this arm. no don't. but you could. but don't."] },
  conspiracy: { patience: 6, hi: ["don't look at the cameras. act natural. the cameras are owned by the cheese.", "you ever notice the lion never blinks? you ever notice YOU never blink?", "keep your voice down. they're listening. the produce. the produce has ears. corn especially."], more: ["the monorail doesn't go anywhere. ask yourself why. ask yourself who benefits. it's big monorail.", "seventy thousand products. who counted? WHO COUNTED. a man named greg. greg's been missing since 2011.", "the big cheese is hollow. there's a guy in there. he's been in there since the 80s. he's fine. he's got snacks."] },
  oblivious: { patience: 8, hi: ["oh hey. is this the bank?", "hello! where am i. what year is it. who's president. don't tell me, i'll get upset.", "nice place. i came in for a haircut. i'm still open to it."], more: ["i think i parked in a different state.", "do you guys sell stamps. or boats. or a new wife. either."] },
  influencer: { patience: 3, hi: ["omg can you be in my video? say 'jungle vibes'. no, sexier.", "hold on i'm live. say hi to 14 people. 13. one left. it was my mom.", "okay act natural. no, more natural. no, less like a guy who lives in a van."], more: ["the lighting in the cheese shop is SO good. it's the only thing in my life that's good.", "can you skate past me again but slower and sadder? like your dog died. did your dog die? perfect, use that."] },
  tired:    { patience: 3, hi: ["i haven't slept since 2019.", "hi. i have four kids. two of them are here. somewhere. i'm not looking very hard.", "is it still tuesday? it's been tuesday for like six years."], more: ["i'm going to sit in the beer cave and just breathe. and maybe drink. a little. a lot.", "if you see a kid in a dinosaur costume, he's mine. probably. keep him. please."] },
};
const ANNOYED = ['okay...', 'is there something you need?', 'you\'re still here.', 'buddy. i\'m shopping.', 'do you talk to everybody this much? is it a disease?', 'i\'m gonna need you to skate along now.', 'we\'ve covered this.', 'you got a quota or something?', 'i feel like you\'re testing me. i will fail. violently.', 'personal space, merlin.', 'are you hitting on me? because i\'m flattered and also no.', 'you\'re like a mosquito in a hat.'];
const FUMING = ['STOP. TALKING. TO ME.', 'i will call your manager. oh wait. FUCK.', 'i swear to god, wizard boy, i will snap that wand.', 'one more word and i\'m leaving a review. a LONG one. with PHOTOS.', 'BACK. OFF.', 'i\'m about to lose it in the produce section and i\'ve got a melon.', 'i will END you and then i will end your hat.', 'i have killed men for less. not really. but i\'ve THOUGHT about it.'];
const STORM = ['that\'s IT. i\'m leaving. i\'m buying my groceries at a NORMAL store run by NORMAL people.', 'forget it. FORGET IT. i\'m out. i\'m going to valumax. i\'m going to be BEIGE.', 'i didn\'t even want this cart!', 'you\'ve ruined pickles for me. for LIFE. goodbye.', 'enjoy your empty store, you dork in a dunce cap.', 'i hope your skates catch fire.'];
const SHOVE = ['GET. OUT. OF MY. FACE.', 'MOVE, harry potter.', 'personal SPACE!', 'shoo! SHOO! go cast a spell somewhere else!', 'BACK IN THE BOX, CLOWN.'];
const COLD = ['no.', '...', 'we\'re done.', 'don\'t.', 'nope.', 'you\'re dead to me.', '*pretends you don\'t exist*'];
// random oversharing, the stuff strangers tell grocery store employees
const OVERSHARE = [
  'my husband thinks i\'m at pilates. i am at the cheese shop. this is my pilates. he\'s at "the gym". his gym is named tiffany.',
  'i just got dumped over text. he used a thumbs up emoji. so i\'m buying a cake. a whole one. i\'m gonna eat it in the bathtub.',
  'i named my roomba kevin. kevin fell down the stairs. i had a funeral. nobody came. kevin deserved better.',
  'my mother-in-law is coming. i\'m buying a rotisserie chicken and lying. i\'ve been lying to that woman for 19 years. it\'s the only thing keeping us together.',
  'i got a tattoo of my ex\'s name. she left me for a guy named DERRICK. now i\'m getting "DERRICK SUCKS" under it.',
  'i\'ve been on hold with the cable company for two hours. i\'m on hold right now. i think this is what hell is. hold music and fluorescent lights.',
  'my dog ate a whole stick of butter yesterday. he\'s never been happier. he\'s never been closer to death. same thing, really.',
  'i\'m 41 and i still don\'t know what a parsnip is for. i don\'t know what i\'M for either.',
  'i accidentally replied-all to the whole company with a picture of my foot. it was not a normal foot picture. so. personal day. forever.',
  'my neighbor has a pickleball court. the noise. the NOISE. i\'ve started praying for a meteor.',
  'i lost a bet and have to eat the hottest sauce you sell on camera. my lawyer said "don\'t". my lawyer is also my brother. he\'s holding the camera.',
  'i\'m on a first date right now. she\'s in the wine aisle. i panicked and came over here. i\'m 52. i do this every time.',
  'my therapist says i should "do something just for me". so. i\'m smelling candles. one of them smells like my dad. i\'m buying six.',
  'my car makes a noise like a duck when i turn left. so i only turn right now. took me 40 minutes to get here. i live next door.',
  'i\'m a vegetarian but the jerky guy is very persuasive. he looked into my eyes. i\'m a carnivore now. and maybe gay.',
  'i got married last weekend. i\'m still finding rice in places. places rice shouldn\'t be. places i didn\'t know i had.',
  'i\'m a dentist. i\'m buying four pounds of candy. job security, baby.',
  'my goldfish is turning nine. nine. that\'s not normal. i think he made a deal with something.',
  'i quit my job this morning. i don\'t have a plan. i have a cart and a bad attitude.',
  'my brother owes me $40 and i saw him in produce. i\'m tailing him. if i don\'t come back, he did it.',
  'i drove two hours for a cheese i saw on tiktok. if it doesn\'t change my life i\'m driving into the lake.',
  'my bird learned to say "where\'s my money". i don\'t know who taught him. i have suspicions. i have a LOT of debt.',
  'i\'m getting divorced. she gets the house. i get the dog. the dog is also leaving me. he\'s just doing it slower.',
  'i\'m buying 40 cans of beans. i\'m not a prepper. i just had a dream. a BAD one. there was a guy in a hat. ...hey.',
  'my kid called me "bro" today. i\'ve failed. as a father and a man. i\'m buying beer.',
  'i was a child actor. you know the cereal commercial with the kid who says "it\'s CRUNCHY"? that was me. that was my peak. i was six.',
  'i just found out my dad has a second family in tampa. they have a BOAT. we never had a boat.',
  'i\'m hungover from a wedding. not mine. i wasn\'t invited. it\'s a long story. there\'s a restraining order in it.',
  'i\'m only here because the bar\'s not open yet. i\'m gonna stand by the beer cave and think about my choices. then make worse ones.',
  'my wife wants pickles dipped in ice cream. she\'s not pregnant. she\'s just like that. i married a monster and i love her.',
  'i sold my body to science. they called back and said "no thank you". i\'ve never been so insulted.',
  'i got banned from the zoo. i don\'t wanna talk about it. it was a misunderstanding with a seal.',
  'i\'m a life coach. my life is a mess. that\'s the business model. you sell what you don\'t have.',
  'i haven\'t talked to another adult in nine days. you count. sort of. you\'re like 60% adult with that hat.',
  'my mom died and left me her recipe box. every card just says "buy it at jungle john\'s". so. here i am. hi mom.',
  'my son wants to be a youtuber. i told him "be a plumber". he said "ok boomer". i\'m 36.',
  'i\'ve been to this store 400 times and i still get lost. once i found a door that led to a bathroom i\'ve never seen again.',
  'i\'m on my fourth divorce. the cake is for the lawyer. she likes lemon. she\'s the only one who never left me.',
  'i was the guy who fell in the koi pond last year. the fish remember me. they hate me.',
  'my ex took the house, the car, and the kids. joke\'s on her, the kids are terrible.',
];

// ---------- the regulars: they come back, in different clothes, and their stories move on each day you talk ----------
const REGULARS = [
  { id: 'carol', name: 'Carol', type: 'old', look: { skin: '#f6d3b3', hair: '#e8e8f0', style: 'curly', glasses: '#c0392b' }, att: 'chatty', patience: 6, foe: 'linda',
    story: ['linda next door moved her bird feeder six inches onto my property. six inches. i measured. at night. with a headlamp. like a professional.', 'i put up a bigger bird feeder. now we have a pigeon problem. worth it. i want her to SUFFER.', 'linda called the HOA on my wind chimes. so i bought 40 more wind chimes. it sounds like a haunted wind chime store. i sleep like a BABY.', 'linda\'s cat got stuck in my tree. i watched for an hour before i called anyone. she brought me a pie. i don\'t trust the pie. i gave it to my husband first.', 'my husband\'s fine. the pie was good. i hate that the pie was good. i hate HER.', 'we split a bag of birdseed at costco. this proves nothing. i still wish her death. a gentle one.', 'linda\'s in the hospital, just a hip thing. i\'m bringing her cheese. don\'t make it a whole thing. i\'m not crying, i have allergies. to linda.', 'linda\'s home. we watched jeopardy. she cheats. she looks it up on her phone. eighty years old and she cheats at JEOPARDY.', 'we took down both bird feeders and put up one big one. in the middle. on the line. it\'s called a demilitarized zone.', 'linda and i are taking a cruise. if she goes overboard it was an accident. i\'ll be very sad. for the cameras.'] },
  { id: 'linda', name: 'Linda', type: 'old', look: { skin: '#e9b48a', hair: '#d8d8d8', style: 'bun' }, att: 'sweet', patience: 5, foe: 'carol',
    story: ['carol next door is measuring my bird feeder with a tape measure. at night. with a headlamp. like a burglar who loves geometry.', 'carol bought a bird feeder the size of a car. the birds are confused. one of them died. she had a FUNERAL for it. to make me look bad.', 'forty wind chimes, honey. FORTY. it sounds like satan\'s porch. i\'ve started drinking. well. more.', 'i made carol a pie to say thank you. she fed it to her husband first. to TEST it. that woman is a criminal.', 'carol said my pie was "fine". that\'s carol for "best pie of my life". i know her. i\'ve hated her for 30 years. you get to know a person.', 'carol and i split birdseed. don\'t read into it. i\'m keeping my enemies close and my birdseed closer.', 'i broke my hip and carol brought me cheese. i cried a little. the cheese was very good. i still hope she gets hit by a mail truck. a slow one.', 'carol cheats at jeopardy. she shouts answers before the question. she was RIGHT. that\'s the worst part.', 'we\'re sharing a bird feeder now. we fight about the birds instead. she likes cardinals. cardinals are sluts.', 'carol and i are going on a cruise. i packed a life jacket. for me. and some rope. for nothing. it\'s just rope.'] },
  { id: 'mike', name: 'Big Mike', type: 'adult', look: { skin: '#d09a6c', hair: '#1a1a1a', style: 'bald', beard: true }, att: 'showoff', patience: 3,
    story: ['i\'m training for the county hot dog eating contest. sixty-three dogs. that\'s the record. i\'m at forty. my cardiologist is at "please god no".', 'i ate 52 last night. my body is a temple. a temple of hot dogs. there\'s a priest in there. he\'s screaming.', 'my doctor said "please stop". i said "i\'m so close". he said "to death?". i said "to GLORY".', 'my training partner quit. he said he "saw god" at dog 48. god said "chew". weak.', 'contest is saturday. i\'m buying buns in bulk. i\'ve shit myself twice this week and i\'d do it again.', 'i lost. to a 19-year-old named spoon. SPOON. he\'s 130 pounds. he ate 64 dogs and then went jogging. i want to die.', 'i\'m taking a break from hot dogs. i\'m doing pickles now. competitive pickles. my wife left. she said i "smell like a deli fire".', 'i found out spoon trains here. in YOUR store. at the food court. i\'m going to sit near him and stare. that\'s legal.', 'spoon and i got lunch. turns out he\'s a nice kid. his dad left too. we cried into our chili dogs.', 'spoon\'s my training partner now. we\'re going to state. as brothers. if i die on stage, play "eye of the tiger" at my funeral. ironically.'] },
  { id: 'priya', name: 'Dr. Priya', type: 'adult', look: { skin: '#a86f45', hair: '#2a1a12', style: 'pony' }, att: 'rushed', patience: 2,
    story: ['er doctor. hour 31 of a 36. i\'m buying coffee beans to eat. raw. like a squirrel with a medical license.', 'today a guy came in with a jar of pickles stuck on his hand. he bought the pickles here. i\'m sending you the bill.', 'i have four minutes. i need cheese and a reason to live. cheese first. the reason can wait.', 'a guy came in with a toy lion stuck somewhere a toy lion shouldn\'t be. he said he "fell on it". they always fell on it.', 'day off. i\'m going to sleep in the car after this. if you knock on my window i will intubate you.', 'somebody came in with a hot sauce burn. "the reaper". on his EYES. tell dave he\'s a war criminal.', 'i delivered a baby in a parking lot. not yours. a different parking lot. the dad fainted into a shopping cart. it rolled away. we never found him.', 'i got a fish tank to relax. now i worry about the fish. one of them is bullying the others. his name is carl. i hate carl.', 'carl died. i didn\'t do it. i\'m a doctor. i took an oath. i just didn\'t feed him for a week.', 'i\'m taking a vacation. a real one. no phone. if anybody gets a pickle jar stuck on anything, let them suffer.'] },
  { id: 'kevin', name: 'Kevin', type: 'adult', look: { skin: '#f2c9a0', hair: '#b04020', style: 'cap', hat: '#2a2a2a', glasses: '#2a2a2a' }, att: 'conspiracy', patience: 6,
    story: ['the big cheese. hollow. i knocked on it. something knocked BACK.', 'birds aren\'t real. they\'re drones. pigeons are the worst ones. they\'re the cops of birds.', 'there\'s a guy in a suit taking pictures of the exits. corporate. or lizard. or both. a corporate lizard.', 'i\'ve been mapping the store. there are more restrooms than there should be. where do they GO.', 'the monorail moved one inch overnight. ONE INCH. who\'s driving it? the lion. it\'s always the lion.', 'the suit guy drives a car with no bumper stickers. you know what that means. he has no beliefs. he\'s a void with a lanyard.', 'something\'s going on in the stock room at night. lights. noises. melons. i saw a man with a melon. he was crying. or singing. both.', 'i put a camera in my hat. please act normal. you\'re the only other guy with a hat. we have to stick together.', 'i was right. i was RIGHT. about something. i forget what. my wife left. she said i "was right about too much".', 'i\'m starting a podcast about this store. episode one: the lion knows. episode two: so does the cheese. i have nine listeners. one is my mom. one is the lion.'] },
  { id: 'tiffani', name: 'Tiffani', type: 'adult', look: { skin: '#f6d3b3', hair: '#d8b050', style: 'long', glasses: '#1a1a24' }, att: 'influencer', patience: 3,
    story: ['i\'m doing a "day in the life of a grocery store" series. you\'re in it. you\'re the comic relief. the ugly friend. it\'s a big role.', 'my video of the lion got 40,000 views. the comments are all "is that elvis". and one guy who wants feet pics. of the LION.', 'i did a cheese tier list. i put brie in C tier. i got death threats. from FRANCE.', 'the cheese community forgave me. i moved brie to B. i had to film an apology in front of a wheel of gouda. i cried. it went viral.', 'i\'m getting sponsored by a hot sauce. it\'s dave\'s. dave doesn\'t know. dave would kill me. dave has killed before. probably.', 'dave knows. dave is mad. dave wants 40%. dave threw a habanero at my ring light.', 'my followers want to see you fall on your skates. please consider it. for content. for ME. you owe me nothing. do it anyway.', 'my mom found my account. she\'s my top commenter now. she comments "ur pretty but ur skin" on every post. "ur skin". that\'s it.', 'i hit 100k followers! celebrating with sushi and a nervous breakdown. the breakdown\'s going better.', 'i\'m taking a social media break. starting tomorrow. after this video. and this one. and— hold on, this light is SO good.'] },
  { id: 'walt', name: 'Walt', type: 'old', look: { skin: '#f0c49a', hair: '#b8b8b8', style: 'bald', beard: true }, att: 'grumpy', patience: 2,
    story: ['prices. PRICES. in my day bread was a nickel. and you could hit your kids. we had it all.', 'your music\'s too loud. what is that, an accordion? ...leave it. it reminds me of the war. not the war. my marriage.', 'my wife used to make a strudel. i\'m trying. it\'s a disaster. it looks like a crime scene with raisins.', 'the dog ate the strudel. the dog\'s a critic. he threw it up on my shoes. that\'s a review.', 'she shopped here every friday for thirty years. i come on fridays now. i stand where she stood. people think i\'m a weirdo. i AM a weirdo.', 'i found her recipe card in the cookbook. her handwriting. she wrote "walt, you\'re hopeless" in the margin. she knew. she always knew.', 'i made the strudel. it was good. i cried into it a little. salt helps. tears are just salt and regret.', 'i brought a strudel for the bakery lady. rosa. she said "almost as good as mine". that\'s rosa for "marry me". or "die". hard to tell.', 'rosa and i are trading recipes. it\'s not a date. it\'s a recipe exchange. with wine. and a candle. and a hotel.', 'okay it\'s a date. i\'m 84. i bought a pill. don\'t make it a whole thing. where are the flowers. and the defibrillator.'] },
  { id: 'brayden', name: 'Brayden', type: 'adult', look: { skin: '#e9b48a', hair: '#5a3418', style: 'short' }, att: 'showoff', patience: 4, tank: true,
    story: ['bro. forty cans of tuna. bulking season. tuna is my brother. my blood is 30% mercury. i can predict the weather.', 'my girlfriend says i have to eat a vegetable. i\'m looking at a carrot. it\'s looking at me. bro, it KNOWS.', 'i ate the carrot. bro. it was crunchy. nobody told me. i\'ve been lied to by society.', 'i\'m trying broccoli. it\'s a tree, bro. i\'m eating a TREE. i\'m like a giraffe. i\'m a GIRAFFE, bro.', 'i made a salad. on purpose. my gym bros saw. they held an intervention. at the squat rack.', 'i told the bros it was protein salad. there\'s no protein in it. i\'m living a lie. this is how my dad felt every day.', 'i know words now. "arugula". "kale". "emotional availability". my girlfriend\'s scared.', 'my girlfriend proposed. to me. in produce. she got down on one knee and pulled her hamstring. i carried her to the car. ROMANTIC, bro.', 'we\'re doing a vegetable wedding. the cake\'s a cabbage. her dad hates me. he called me "the tuna". i\'ll take it.', 'bro. i\'m a vegetarian now. i fart like a dying walrus. it\'s worth it. the tuna\'s for my cat. the cat\'s also jacked.'] },
  { id: 'agnes', name: 'Sister Agnes', type: 'old', look: { skin: '#f6d3b3', hair: '#2a2a2a', style: 'cap', hat: '#1a1a24' }, att: 'sweet', patience: 8,
    story: ['bless you, dear. i\'m buying scratch-offs at the service desk. for the church. mostly. the church gets 10%. god takes a cut, i take a cut.', 'won $50! the lord provides. the lord also takes. i bought 30 more. i lost. the lord is a FICKLE bitch. forgive me.', 'the bishop doesn\'t need to know about the scratch-offs, dear. the bishop has a boat. where do you think a bishop gets a boat.', 'we\'re having a bingo night. i run the bingo. i run it with an iron fist. a woman cried. she\'ll be back. they always come back.', 'someone cheated at bingo. it was me. i was testing them. they failed. i won $200 and a ham.', 'i\'m buying wine for communion. and some for agnes. that\'s me. agnes gets the good stuff. jesus gets the box.', 'i won $500. i\'m buying the convent a new roof. and a hot tub. it\'s a therapy tub. sister margaret has been in it for three days.', 'sister margaret won\'t get out of the hot tub. she says she\'s "found god in the jets". she found something in the jets.', 'i\'m teaching a class on poker. it\'s called "faith-based probability". i took a priest for $800. he\'s praying for me. i\'m praying for his rent.', 'pray for me, dear. i\'m going to vegas. for a retreat. a poker retreat. if i don\'t come back i\'m either dead or rich. either way, i\'m with god.'] },
  { id: 'dale', name: 'Dale', type: 'adult', look: { skin: '#7a4a2a', hair: '#1a1a1a', style: 'short', glasses: '#2a2a2a' }, att: 'tired', patience: 3,
    story: ['four kids. twins are three. they bit each other in the car. then they bit ME. i\'m buying juice boxes and a vasectomy.', 'one of the twins learned the word "no". that\'s all he says now. to everything. "do you love daddy?" "no." i\'m fine.', 'my oldest is doing a science fair project on whether the lion is real. i said yes. now i\'m in too deep. i built a fake birth certificate. for a lion.', 'i slept four hours last night. in a row. i\'m a new man. a new, tired, hollow man. i see colors that aren\'t there.', 'the twins drew on the dog. with sharpie. the dog loves it. he looks like a tiger now. the neighbors called animal control. on ME.', 'science fair\'s tomorrow. we built a lion out of a mop. it\'s terrifying. my wife won\'t sleep in the same house as it.', 'we got second place. first place was a kid whose volcano actually erupted. on the judges. one\'s still in the hospital. that kid\'s going places.', 'my wife and i went on a date. we fell asleep at the movie. a guy stole my shoes. best date ever. i miss those shoes.', 'the baby said "dada". the baby also calls the vacuum "dada". the vacuum does more around the house, so. fair.', 'family photo day. everybody\'s wearing matching shirts. i look like a crayon that gave up. we\'re framing it. over the fireplace. like a warning.'] },
  { id: 'fernando', name: 'Fernando', type: 'adult', look: { skin: '#d09a6c', hair: '#2a1a12', style: 'curly' }, att: 'chatty', patience: 5,
    story: ['i\'m proposing to my girlfriend. at the big cheese. she loves cheese. if she says no i\'m going to walk into the koi pond and never come out.', 'i bought the ring. it\'s in my sock. i keep checking my sock. a security guard thinks i\'m stealing. from my own sock.', 'i need gus to help. gus said "absolutely not". then he said "fine". then he said "if she says no, i get the ring". gus is a businessman.', 'practice run went bad. i dropped the ring in the pickle barrel. gus fished it out with his bare hand. he didn\'t even flinch. that man\'s hand has seen things.', 'she\'s coming friday. i\'m sweating through my shirt and it\'s tuesday. i\'ve sweated through three shirts. i\'m buying a fourth.', 'SHE SAID YES. at the big cheese. gus cried. i cried. a stranger cried. the stranger was her ex. that was weird. he\'s fine. he\'s not fine.', 'we\'re planning the wedding. she wants a cheese tower. i want a cheese tower. her mom wants us to break up. this is love.', 'her mom wants a "normal" cake. we compromised. it\'s a cheesecake. her mom said "you\'re dead to me". worth it.', 'the wedding\'s in the food court. we booked all six stalls. the taqueria\'s catering. her ex is a groomsman. don\'t ask.', 'i\'m a married man. her ex moved in with us. it\'s complicated. we bought a bigger cheese.'] },
  { id: 'rhonda', name: 'Rhonda', type: 'adult', look: { skin: '#f2c9a0', hair: '#8a5a2a', style: 'long', glasses: '#8a5a2a' }, att: 'grumpy', patience: 3, tote: '#2e7d3b',
    story: ['i have 312 coupons. this is a binder. it\'s alphabetized. touch it and i\'ll break your fingers. alphabetically.', 'i got $90 of groceries for $4.12. i\'m a god. a coupon god. kneel.', 'the register girl rolled her eyes at my coupons. i rolled mine back. we\'re at war. i know where she parks.', 'i found an expired coupon in my binder. i\'ve never felt so betrayed. i burned it in the sink. i said a few words.', 'my husband used a coupon without telling me. we\'re in counseling. the counselor said "it\'s just a coupon". we\'re getting a new counselor.', 'i\'m teaching a couponing class at the library. three people came. one was asleep. one was a cop. i don\'t know why. i think i know why.', 'i got the deals section guy to cry. in a good way. we hugged. then i asked for a manager\'s discount on the hug.', 'my binder\'s on its third edition. it has tabs now. COLOR tabs. my husband says i love the binder more than him. i didn\'t deny it.', 'they put my picture up in the deals aisle. "customer of the month". finally, respect. someone drew a dick on it. i know who. she knows i know.', 'i\'m retiring from couponing. just kidding. i\'m buying a second binder. and a gun. for the binder.'] },
  { id: 'zeke', name: 'Zeke', type: 'adult', look: { skin: '#a86f45', hair: '#3a2a2a', style: 'beanie', hat: '#f2b51c', beard: true }, att: 'oblivious', patience: 8,
    story: ['just got back from six months on a crab boat. what year is it. don\'t answer that. i lost a finger. not a big one.', 'land is weird, man. it doesn\'t move. i keep leaning. i threw up in the bulk aisle. sorry. it was mostly crab.', 'i tried to pay with crab. the register said no. the register\'s a coward.', 'i\'m looking for an apartment. do you guys rent apartments? the restroom\'s really nice. i\'ve been sleeping in stall 3. don\'t tell anybody.', 'i got a job! i\'m a cart guy. here. with dustin. he talks to the carts. i talk to the crabs in my head. we get along.', 'dustin taught me the cart train. you link them. it\'s like a snake. a metal snake. i named it susan. susan bit me.', 'i fell asleep in the cart corral. somebody pushed me to the entrance. a lady put her groceries on me. i let her.', 'i bought a goldfish. his name is captain. he\'s seen more of the world than me now. he\'s seen the inside of a toilet. twice. he\'s a survivor.', 'i\'m going back to the boat next month. i\'m gonna miss the carts. i\'m gonna miss stall 3.', 'i stayed. the carts need me, man. and stall 3 is MINE now. i put a little plant in there.'] },
  { id: 'pam', name: 'Pam', type: 'old', look: { skin: '#e9b48a', hair: '#f0f0f0', style: 'short', parrot: true }, att: 'sweet', patience: 6,
    story: ['this is gerald. he\'s a parrot. he says rude things. i\'m so sorry in advance. he learned them from my late husband. my husband was a sailor and a piece of shit.', 'gerald said "nice hat, dipshit". he likes you. he says that to people he likes. he calls me "the warden".', 'gerald learned the store jingle. he sings it at 4 am. i live alone. i hear it in my dreams. i hear it at my own funeral.', 'gerald bit the cheese man. gus forgave him. gerald did not forgive gus. gerald holds grudges. gerald\'s 41. he\'s got a LIST.', 'gerald has a girlfriend. she\'s a mirror. i don\'t have the heart to tell him. he\'s happier than i\'ve ever been.', 'gerald said "help, they\'re holding me hostage" in the deli. sal called the police. the cop said "ma\'am, is the bird okay". nobody asked about ME.', 'gerald and the raccoon in your dumpster are friends now. they just stare at each other. it\'s the healthiest relationship i\'ve ever seen.', 'gerald is 41. he\'s going to outlive me. he\'s getting the house. my kids are getting gerald\'s old cage. they deserve it.', 'gerald learned "thank you very much" from the lion. now he does an elvis bit. it\'s good. he\'s got the lip. i taught him the hips.', 'gerald and i are doing a talent show. he sings. i hold him. if we win, i\'m buying a boat. if we lose, i\'m eating gerald. kidding. mostly.'] },
];
const REG = {}; REGULARS.forEach(r => REG[r.id] = r);
// small talk between two shoppers that pass each other. [first person, second person]
const CONVOS = [
  ['excuse me, is that the last tahini?', 'it is. and i\'d kill you for it. i\'ve done worse for less.'], ['love your bag.', 'thanks, it was a free bag. i\'ve had it for nine years. it\'s the longest relationship i\'ve had.'], ['do you know where the honey is?', 'follow the bees. if they sting you, you\'re close.'],
  ['is your kid okay? he\'s licking the freezer.', 'he\'s fine. he does that. his dad did that too. his dad\'s in prison.'], ['sorry, my cart has a mind of its own.', 'mine too. it keeps going to the wine. we have the same problem.'], ['have you tried the durian?', 'once. never again. it tastes like a gym sock full of custard and regret.'],
  ['i think we went to high school together.', 'oh no. oh no, we did. you were the kid who ate the frog.', 'i was GOING THROUGH something.'], ['nice sweater.', 'it was my dad\'s. he\'s alive, i just took it. he doesn\'t know. he\'s cold and confused.'], ['you look like you know about wine.', 'i know nothing. i pick by the label animal. i\'ve been drunk since tuesday.'],
  ['is the lion supposed to be wearing sunglasses?', 'he\'s a professional. he\'s also hungover.'], ['did you see a guy in a banana suit?', 'every time i come here, yes. i think he lives here. i think he\'s HAPPY here.'], ['which line is fastest?', 'whichever one you\'re not in. that\'s the curse. i\'ve been cursed since birth.'],
  ['how do you pick a melon?', 'i knock and wait for one to answer. one did once. i didn\'t buy it. i ran.'], ['i\'m so lost.', 'me too. let\'s be lost together. i\'ve been lost since my divorce.'], ['this place is huge.', 'i came in for milk in 2019. i\'m still looking. my family had me declared dead.'],
  ['are those good?', 'no idea. i buy everything with a cartoon on it. i\'m 47.'], ['can i squeeze past?', 'only if you compliment my cheese choices. lie if you have to.'], ['you smell nice.', 'thank you. it\'s fear. i\'m on a first date and she\'s in the bathroom crying.'],
  ['is that guy in the wizard hat the manager?', 'i think so. god help us.', 'god left this store years ago. now it\'s just the lion.'], ['how are you?', 'honestly? bad. do you want the long version?', 'no.', 'TOO BAD.'],
  ['your kid just called me fat.', 'he\'s honest. we\'re working on it. we\'re working on you too, by the look of it.'], ['nice tattoo.', 'it\'s my ex-wife\'s name. i turned it into a snake. the snake is ALSO her.'],
];
const ARGUE = [['you took my parking spot.', 'there were forty spots! you\'re just a miserable bitch!'], ['that\'s MY cart.', 'yours has a sticker? show me the sticker. show me ANY proof you exist.'], ['you cut the line.', 'i was here in spirit. my spirit is faster than your fat ass.'],
  ['you hit my ankle with your cart.', 'your ankle was in my lane. your whole LIFE is in my lane.'], ['were you going to buy that last cake?', 'i am now. i\'m gonna eat it in front of you. slowly. like a villain.'], ['stop following me.', 'we\'re going the same way! it\'s one aisle! get over yourself, you look like a thumb!'],
  ['you double-dipped the sample.', 'i triple-dipped. i do what i want. i\'m a free man. i\'m a divorced man.'], ['did you just sneeze on the bread?', 'it\'s called seasoning, karen.', 'my name is BARBARA.'], ['you\'re in my way.', 'you\'re in my LIFE way. and i hate you.']];
const KID_RUN = ['WEEEEE', 'CANDY CANDY CANDY', 'you can\'t catch me!', 'i\'m a dinosaur! RAWR! i\'m eating your SPINE!', 'look, a penguin!', 'I\'M FREE', 'i licked the lion!', 'i don\'t have a mom!'];
const PARENT_CALL = ['GET BACK HERE.', 'i\'m counting to three! ONE! ...i don\'t know what happens at three!', 'we talked about running!', 'that is NOT the way to the car.', 'please. i\'m begging. i have nothing left.', 'i\'m leaving you here! i MEAN it this time!', 'i should\'ve gotten a dog.'];

// shuffle bags: nothing comes round again until the whole pool has been used (people don't repeat themselves)
const PBAGS = {};
function bagPick(name, arr) { let b = PBAGS[name]; if (!b || !b.length) b = PBAGS[name] = arr.map((_, i) => i).sort(() => Math.random() - 0.5); return arr[b.pop()]; }
// ---------- giving people a persona ----------
function regularsToday() { // which regulars come in today: about half, different each day, rolled once per day
  if (RT.regDay === ST.day) return RT.regToday; const r = mkRng(ST.day * 977 + 3); RT.regDay = ST.day;
  RT.regToday = REGULARS.filter(() => r() < 0.55).map(x => x.id); RT.regUsed = {}; return RT.regToday;
}
function makePersona(c) {
  const today = regularsToday();
  if (c.type !== 'kid' && Math.random() < 0.3) { // a regular walks in (each at most once a day)
    const avail = today.filter(id => !RT.regUsed[id] && REG[id].type === c.type); if (avail.length) { const id = pick(Math.random, avail); RT.regUsed[id] = 1; dressRegular(c, REG[id]); return; }
  }
  const att = c.type === 'kid' ? 'chatty' : pick(Math.random, Object.keys(ATTITUDES)), A = ATTITUDES[att];
  c.p = { name: c.type === 'kid' ? pick(Math.random, ['Tyler', 'Ava', 'Jayden', 'Mia', 'Noah', 'Zoe', 'Liam', 'Ellie']) : pick(Math.random, FIRST_NAMES), att, patience: A.patience + Math.floor(Math.random() * 2), talks: 0, irk: 0, topic: bagPick('over', OVERSHARE) };
}
function dressRegular(c, R) { // same face, different clothes every day
  const r = mkRng(R.id.length * 131 + ST.day * 7919), L = randomLook(r, R.type);
  Object.assign(L, { skin: R.look.skin, hair: R.look.hair, style: R.look.style, hat: R.look.hat || L.hat, glasses: R.look.glasses || null, beard: !!R.look.beard, parrot: !!R.look.parrot, costume: null, key: 'reg_' + R.id + '_' + ST.day });
  if (R.tote) L.tote = R.tote; c.look = L; c.p = { name: R.name, reg: R.id, att: R.att, patience: R.patience, talks: 0, irk: 0 };
}
function personaName(c) { return c.p ? c.p.name : 'Shopper'; }
function faceOf(c, expr) { return { look: c.look, expr }; }

// ---------- talking to a shopper: a real exchange, then patience runs out ----------
function talkCustomer(c) {
  if (!c.p) makePersona(c); const p = c.p, A = ATTITUDES[p.att] || ATTITUDES.chatty; sfx('talk');
  if (p.cold > 0) { bubble(c, pick(Math.random, COLD), 2.5, 'mad'); emote(c, 'eyes', 1.6); return; }
  p.talks++; p.irk += 1; const n = p.talks, name = personaName(c) + (p.reg ? ' · regular' : '');
  if (c.type === 'kid' && n <= 2) return showDialog(personaName(c), line('kid'), null, null, null, faceOf(c, 'happy'));
  if (c.look.costume) { if (c.look.costume === 'banana') foundSecret('banana'); return showDialog(name, pick(Math.random, COSTUME_LINES[c.look.costume]), null, null, null, faceOf(c, 'happy')); }
  const V = vibeOf(c); if (c.doing && LIFE[c.doing.id] && LIFE[c.doing.id].busy && Math.random() < 0.7) { p.talks--; bubble(c, pick(Math.random, LIFE[c.doing.id].busy), 2.6, 'mad'); emote(c, pick(Math.random, ['anger', 'dots', 'eyes']), 1.6); return; }
  if (n === 1) { // the first thing they tell you: a regular's story so far, or whatever's on a stranger's mind
    if (p.reg) { const f = F(); f.met = f.met || {}; const R = REG[p.reg], seen = f.met[p.reg] || { n: 0, day: 0 }; if (seen.day !== ST.day) { seen.n++; seen.day = ST.day; f.met[p.reg] = seen; }
      moodHit(c, 4); return showDialog(name, R.story[Math.min(R.story.length - 1, seen.n - 1)], null, seen.n === 1 ? 'A regular. Talk to them on other days to hear how it goes.' : null, null, faceOf(c, 'happy')); }
    moodHit(c, 3); if (V && Math.random() < 0.55) return showDialog(name + ' · ' + V.tag, pick(Math.random, V.hi), null, null, null, faceOf(c, 'happy'));
    return showDialog(name + (V ? ' · ' + V.tag : ''), pick(Math.random, A.hi) + ' ' + p.topic, null, null, null, faceOf(c, 'happy'));
  }
  if (p.irk <= Math.ceil(p.patience * 0.5)) return showDialog(name, V && Math.random() < 0.5 ? pick(Math.random, V.mutter) : pick(Math.random, A.more), null, null, null, faceOf(c, 'n'));
  if (p.irk <= p.patience) { moodHit(c, -4); bubble(c, bagPick('annoyed', ANNOYED), 3, 'mad'); emote(c, pick(Math.random, ['sweat', 'dots', 'anger']), 2); return; }
  if (p.irk === p.patience + 1) { moodHit(c, -8); bubble(c, pick(Math.random, FUMING), 3, 'mad'); emote(c, 'steam', 3); showDialog(name, pick(Math.random, FUMING), null, 'They\'re about to snap. Maybe give them some space.', null, faceOf(c, 'fume')); return; }
  // they snap: a shove, or they storm out
  p.cold = 30; RT.day.snaps = (RT.day.snaps || 0) + 1; addRep(-0.4);
  if (Math.random() < 0.5 && c.type !== 'old') { const dx = PL.x - c.x, dy = PL.y - c.y, d = Math.hypot(dx, dy) || 1; PL.vx = dx / d * 190; PL.vy = dy / d * 190; PL.spinT = 0.4; sfx('bump'); bubble(c, pick(Math.random, SHOVE), 3, 'mad'); emote(c, 'swear', 2); emote(PL, 'dizzy', 1.4); floatText(PL.x, PL.y - 34, 'SHOVED', '#ff6a5a'); RT.custs.forEach(o => { if (o !== c && !o.bubble && Math.hypot(o.x - c.x, o.y - c.y) < 4 * T && Math.random() < 0.5) bubble(o, pick(Math.random, ['oh snap', 'WORLDSTAR', 'did he just', 'yikes', 'not in the cheese shop!']), 2.5); }); }
  else { bubble(c, pick(Math.random, STORM), 3.5, 'mad'); emote(c, 'fire', 3); moodHit(c, -40); c.list = []; c.hold = null; if (c.lane) { const l = c.lane; l.queue.splice(l.queue.indexOf(c), 1); queueMove(l); c.lane = null; } c.items = 0; leaveStore(c); c.stormed = true; }
}
function updatePeople(dt) { // patience comes back slowly; cold shoulders wear off
  RT.peopleT = (RT.peopleT || 0) - dt; if (RT.peopleT > 0) return; RT.peopleT = 1;
  for (const c of RT.custs) { if (!c.p) continue; if (c.p.cold > 0) c.p.cold--; if ((c.p.calm = (c.p.calm || 0) + 1) >= 20) { c.p.calm = 0; if (c.p.irk > 0 && !c.p.cold) c.p.irk--; } }
  shopperMeet(); kidsRunOff();
}
// ---------- shoppers with each other ----------
const freeish = c => ['walk', 'browse', 'loiter'].includes(c.state) && c.then !== 'exit' && !c.bubble && c.type !== 'kid';
function shopperMeet() {
  if ((RT.meetT = (RT.meetT || 0) - 1) > 0) return; RT.meetT = 2 + Math.floor(Math.random() * 3);
  const cs = RT.custs.filter(c => freeish(c) && !custOutside(c));
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) {
    const a = cs[i], b = cs[j]; if (Math.hypot(a.x - b.x, a.y - b.y) > 22 || (a.metId === b.id)) continue;
    a.metId = b.id; b.metId = a.id; if (!a.p) makePersona(a); if (!b.p) makePersona(b);
    const ra = a.p.reg && REG[a.p.reg], rb = b.p.reg && REG[b.p.reg];
    let pair;
    if (ra && rb && (ra.foe === rb.id)) pair = [`${rb.name}.`, `${ra.name}.`]; // carol and linda
    else if (ra && rb) pair = [`${rb.name}! how\'s it going?`, `${ra.name}! don\'t ask.`];
    else if ((a.p.att === 'grumpy' || b.p.att === 'grumpy' || a.p.att === 'rushed') && Math.random() < 0.6) { pair = bagPick('argue', ARGUE); moodHit(a, -3); moodHit(b, -3);
      emote(a, 'anger', 2.5); RT.timers = RT.timers || []; RT.timers.push({ t: 1.8, f: () => emote(b, pick(Math.random, ['swear', 'anger', 'wtf']), 2.5) });
      if (Math.random() < 0.3) { a.stunT = 4; b.stunT = 4; RT.timers.push({ t: 3, f: () => { if (alive(a) && alive(b)) act([['volley', a, b, 2 + Math.floor(Math.random() * 3)], ['fn', () => { a.stunT = 0; b.stunT = 0; }]], null, false); } }); }
      else if (Math.random() < 0.25) { makeSpill(a, pick(Math.random, ['milk', 'salsa', 'pickle', 'grape'])); a.y -= 3; b.y += 3; } }
    else pair = bagPick('convo', CONVOS);
    bubble(a, pair[0], 3.2); RT.later = RT.later || []; pair.slice(1).forEach((t, k) => RT.later.push({ t: 1.7 * (k + 1), c: k % 2 ? a : b, text: t })); return;
  }
}
function kidsRunOff() { // now and then a kid bolts for candy and a parent yells
  if (Math.random() > 0.04) return; const k = pick(Math.random, RT.custs.filter(c => c.type === 'kid' && c.state === 'tag' && c.parent && !custOutside(c.parent))); if (!k) return;
  const t = randomZoneTile(['candy', 'toys', 'gacha', 'frozen']); if (!t) return;
  k.state = 'run'; k.runT = 6 + Math.random() * 4; goTo(k, t[0] + 0.5, t[1] + 0.7); bubble(k, pick(Math.random, KID_RUN), 2.5); RT.later = RT.later || []; RT.later.push({ t: 1.2, c: k.parent, text: pick(Math.random, PARENT_CALL), kind: 'mad' }); emote(k.parent, 'sweat', 2.5);
}
function updateLater(dt) { // lines that come a beat after another
  if (!RT.later) return; for (const l of RT.later) { l.t -= dt; if (l.t <= 0 && RT.custs.includes(l.c)) bubble(l.c, l.text, 3.2, l.kind || 'say'); } RT.later = RT.later.filter(l => l.t > 0);
}
