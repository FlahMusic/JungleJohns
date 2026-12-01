JUNGLE JOHN'S

PLAY
  Double-click jungle-johns.html. It opens in your browser. Nothing to install.
  Each workday (Mon-Fri) has a money goal. Make it, then click the clock
  (or "Close up for the night") to end the day. Saves every 15 seconds and
  when you quit or close the tab; Continue picks up mid-day.
  The store follows the Eastgate (Cincinnati) layout. There's a main story over
  two work weeks (a big chain wants to buy the store, and somebody's sabotaging it):
  the crew huddles every morning, a purple * shows where to go next.
  Everyone in the store has a name and a life. Regulars come back on other days.
  Don't pester people: they get annoyed, then storm out or shove you.
  Lots of things in the store do something when you face them and press Space.
  There are 16 secrets and three rooms to find. The quest log (J) lists them.
  Staff with a yellow ! have a job. Yellow ? = job done, go get paid
  (the yellow arrow at the screen edge points to them). J = quest log.

RENAME THE STORE
  Open source/src/data.js in Notepad. Near the top:
    storeName: "Jungle John's",
    ownerName: "Jungle John",
  Change those, then rebuild (below). Or ask Claude to do it.

REBUILD AFTER CHANGING SOURCE
  Needs Python. In this folder:  python source/build.py
  Makes source/dist.html. Copy it over jungle-johns.html.

TEST
  In the source folder:  python run_tests.py
  Builds, runs every test, ends with ALL GREEN or RED: <names>.

WHAT'S WHERE (source/src)
  data.js    store name, aisles, prices, upgrades, fests, customer lines
  art.js     shelves, props, customers
  art2.js    the boss sprite, pixel font, signs
  world.js   store layout
  game.js    rules: customers, money, the day
  quests.js  the day's goal, side jobs, close up / night
  fun.js     secrets, walk-in rooms, things to poke
  people.js  shoppers: names, regulars, portraits, patience, small talk
  life.js    food court, carts, the crew (Kayla, Dustin), workers chatting
  story.js   the main story, the Big Cheese heist, favors, aisle browsing
  script.js  the story's words: main story, heist, side gigs (the weirdos with a yellow !)
  antics.js  comic emote blips, thrown food, scenes acted out in the store, random mischief, F to throw
  brains.js  shoppers' own lives: 16 vibes (gym bro, wine mom, stoner...), needs (bladder, hunger, boredom, booze), ~20 things to do besides shop, hookups and fights, staff breaks
  art3.js    art for the Eastgate displays and the food court
  music.js   the generated music (built from Slimehedron)
  audio.js   sound effects + picks which music plays where
  render.js  drawing
  ui.js      menus and HUD
  main.js    controls and start-up

CONTROLS
  WASD / arrows move. R takes skates off (walk, no sliding) and puts them back on.
  Space talks / uses. 1-4 tools. J quest log. M map. Esc pause.
  On a phone: the WALK / SKATE button.

LICENSE
  See LICENSE.txt. All rights reserved, yours. music.js reuses your own
  Slimehedron code, so its GPL doesn't apply here. Font and drum credits are in there.
