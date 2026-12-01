# python tests/brains.py -> shoppers live their own lives: they pick things to do besides shopping (piss, smoke, gawk,
# phone calls, hangouts that end in fights or porta-potty hookups), staff take breaks, nobody gets stuck, no errors.
import os, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = lambda p: 'file:///' + os.path.join(ROOT, p).replace('\\', '/').lstrip('/')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 800})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e) + (e.stack or '')[:400]))
    pg.goto(URL('dist.html')); pg.wait_for_timeout(800); pg.click('#t-new'); pg.wait_for_timeout(300)
    r = pg.evaluate("""()=>{ window.__U=window.update; window.update=()=>{}; const G=__game;
      const seen={}, staffBrk={}; let accidents=0, hidden=0, maxDoing=0; const sd=window.startDoing; window.startDoing=function(c){ seen[c.doing&&c.doing.id]=(seen[c.doing&&c.doing.id]||0)+1; return sd(c); };
      const sb=window.staffBreak; window.staffBreak=function(s){ const r=sb(s); if(r) staffBrk[s.name||s.kind]=(staffBrk[s.name||s.kind]||0)+1; return r; };
      const pa=window.peeAccident; window.peeAccident=function(c){ accidents++; return pa(c); };
      ST.ups.stocker=true; ST.ups.janitor=true; setupStaff();
      const vibes={}; let stuck=0;
      for(let s=0;s<6*60*20;s++){ __U(0.05); G.RT.huddle=null; G.RT.huddleHeist=null; if(G.RT.menu==='goal') closeMenu(); if(G.RT.dialog){ G.RT.dialog.shown=1e9; advanceDialog(); }
        if(s%20===0){ let d=0; for(const c of G.RT.custs){ if(c.vibe) vibes[c.vibe]=1; if(c.state==='doing') d++; if(c.hidden) hidden++; } maxDoing=Math.max(maxDoing,d); } }
      for(const c of G.RT.custs){ if(c.state==='doing' && c.timer>60) stuck++; }
      return {seen, staffBrk, accidents, maxDoing, vibes:Object.keys(vibes).length, custs:G.RT.custs.length, served:G.RT.day.served, earned:Math.round(earnedToday()), stuck, hiddenTicks:hidden}; }""")
    print(json.dumps(r))
    ok = not errs and len(r['seen']) >= 8 and r['vibes'] >= 8 and r['served'] > 10 and r['stuck'] == 0 and r['staffBrk']
    print('errors:', errs[:3]); print('PASS' if ok else 'FAIL'); b.close()
