# the main story (10 chapters over two work weeks) + the Big Cheese heist, played step by step with the boss's own actions
import os, json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL=lambda p: 'file:///'+os.path.join(ROOT,p).replace('\\','/').lstrip('/')
from playwright.sync_api import sync_playwright
res=[]
def check(name, cond, val=''): res.append(('PASS' if cond else 'FAIL')+' '+name+' '+str(val))
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1280,'height':800}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:240]))
    pg.goto(URL('dist.html')); pg.wait_for_timeout(800); pg.click('#t-new'); pg.wait_for_timeout(300)
    E=lambda js: pg.evaluate(js)
    E("window.U=window.update; window.update=()=>{}; window.step=(s)=>{for(let i=0;i<s*20;i++){ U(0.05); if(RT.menu==='goal') closeMenu(); }}")
    E("""
    window.drain=()=>{ for(let i=0;i<40&&RT.dialog;i++){ RT.dialog.shown=RT.dialog.text.length; if(RT.dialog.choices){ const b=document.querySelector('#dl-choices button'); if(b) b.click(); } else advanceDialog(); } };
    // stand next to a target (px,py) facing it, then press Space through the game's own action
    window.faceAt=(px,py)=>{ const tx=Math.floor(px/16), ty=Math.floor((py-4)/16); for(const [dx,dy,d] of [[0,1,'up'],[-1,0,'right'],[1,0,'left'],[0,-1,'down'],[0,2,'up'],[-1,1,'up'],[1,1,'up']]){ const x=tx+dx,y=ty+dy; if(!inb(x,y)||W.solid[idx(x,y)]) continue; PL.x=x*16+8; PL.y=y*16+12; PL.dir=d; PL.vx=PL.vy=0; PL.onCash=null; return true; } return false; };
    window.press=()=>{ render(); doAction(); drain(); };
    window.settle=()=>{ for(let i=0;i<900&&(acting()||RT.dialog||(RT.sceneQ&&RT.sceneQ.length));i++){ drain(); step(0.1); } drain(); };
    window.doStep=(line)=>{ settle(); const st=curStep(line); if(!st) return 'none';
      if(st.t==='scene'){ step(0.2); settle(); return 'scene'; }
      if(st.t==='goal'){ RT.day.sales+=dayGoal(); step(0.2); return 'goal'; }
      if(st.t==='talk'){ const g=W.givers.find(g=>g.gv.name===st.who); if(g){ for(const n of RT.snpcs) if(Math.hypot(n.x-g.px,n.y-g.py)<40){ n.x+=60; n.state='idle'; n.timer=99; } faceAt(g.px,g.py+2); const t=targetInfo(); if(!t||t.act!=='giver') return 'cant face '+st.who; press(); return 'talk'; }
        const s=RT.staff.find(s=>s.name===st.who); if(!s) return 'no '+st.who; PL.x=s.x+10; PL.y=s.y; PL.dir='left'; PL.onCash=null; const t=targetInfo(); if(!t||t.act!=='talkStaff') return 'cant face staff '+st.who+' '+(t&&t.act); press(); return 'talk'; }
      if(st.t==='npc'||st.t==='chase'){ const n=RT.snpcs.find(n=>n.id===st.npc); if(!n) return 'no npc '+st.npc; if(st.t==='chase'){ n.grace=0; PL.x=n.x+6; PL.y=n.y; step(0.1); return 'chase'; }
        n.state='idle'; n.timer=99; PL.x=n.x-12; PL.y=n.y; PL.dir='right'; const t=targetInfo(); if(!t||t.act!=='snpc') return 'cant face npc '+(t&&t.act); press(); return 'npc'; }
      if(st.t==='inspect'){ const c=RT.clues.find(c=>c.clue===st.clue); if(!c) return 'no clue '+st.clue; for(const n of RT.snpcs) if(Math.hypot(n.x-c.x*16,n.y-c.y*16)<48){ n.x+=80; n.state='idle'; n.timer=99; } for(const [dx,dy,d] of [[0,1,'up'],[-1,0,'right'],[1,0,'left'],[0,-1,'down']]){ const x=c.x+dx,y=c.y+dy; if(!inb(x,y)||W.solid[idx(x,y)]) continue; PL.x=x*16+8; PL.y=y*16+12; PL.dir=d; PL.onCash=null; const t=targetInfo(); if(t&&t.act==='clue'){ press(); return 'inspect'; } } return 'cant face clue '+st.clue; }
      if(st.t==='mop'){ PL.tool=1; for(const s of RT.spills.filter(s=>s.story)) { for(const [dx,dy,dr] of [[0,-1,'down'],[0,1,'up'],[-1,0,'right'],[1,0,'left']]){ if(isSolid(s.x+dx,s.y+dy)) continue; for(let k=0;k<3&&RT.spills.includes(s);k++){ PL.x=(s.x+dx)*16+8; PL.y=(s.y+dy)*16+12; PL.dir=dr; press(); } if(!RT.spills.includes(s)) break; } } PL.tool=0; step(0.2); return 'mop'; }
      if(st.t==='fix'){ const o=W.objs.find(o=>o.anim===st.anim); PL.tool=2; faceAt(o.x*16+8,(o.y+o.h-1)*16+12); for(let k=0;k<4;k++) press(); PL.tool=0; step(0.2); return 'fix'; }
      if(st.t==='inspection'){ RT.spills=[]; ST.cheeseTemp=34; DEPTS.forEach(d=>{ if(d.max) ST.stock[d.id]=d.max; }); step(25); RT.spills=[]; step(1); return 'inspection'; }
      if(st.t==='stakeout'){ if(!RT.goalHit){ RT.day.sales+=dayGoal(); step(0.2); } closeMenu(); closeUp(); drain(); const h=RT.snpcs.find(n=>n.id==='hood'); if(!h) return 'no hood '+RT.stakeout; PL.x=h.x+4; PL.y=h.y; step(0.2); drain(); step(0.2); return 'stakeout'; }
      if(st.t==='pa'){ const o=W.objs.find(o=>o.type==='pa'); faceAt(o.x*16+8,o.y*16+12); const t=targetInfo(); if(!t||t.kind!=='pa') return 'cant face pa '+(t&&t.label); render(); doAction(); drain(); return 'pa'; }
      return 'unknown '+st.t; };
    window.endTheDay=()=>{ settle(); if(!RT.goalHit){ RT.day.sales+=dayGoal(); step(0.2); } closeMenu(); closeUp(); drain(); step(5); drain(); const b=document.getElementById('m-next'); if(b) b.click(); step(0.6); drain(); step(0.2); drain(); };
    """)
    E("drain(); step(1); drain(); RT.huddle=null; RT.huddleHeist=null; settle();")
    ids=E("Object.keys(SIDE)"); out={}
    offered=E("(()=>{ ST.day=4; storyStartDay(); return RT.snpcs.filter(n=>n.offer).map(n=>n.offer); })()")
    check('side gigs get offered by weirdos with a yellow !', len(offered)>=1, offered)
    if offered:
        r=E("(()=>{ const n=RT.snpcs.find(n=>n.offer); n.state='idle'; PL.x=n.x-12; PL.y=n.y; PL.dir='right'; const t=targetInfo(); if(!t||t.act!=='snpc') return 'cant face '+(t&&t.act); render(); doAction(); return ST.side[n.offer||'x']?ST.side[n.offer].state:'started'; })()")
        E("settle()")
        check('talking to a weirdo starts their side gig', E("Object.values(ST.side).some(s=>s.state==='on'||s.state==='done')"), r)
    for id in ids:

        E(f"(()=>{{ RT.snpcs=[]; RT.clues=[]; RT.acts=[]; RT.sceneQ=[]; RT.spills=[]; for(const k in ST.side) ST.side[k]={{state:'off',step:0}}; ST.side['{id}']={{state:'on',step:0}}; setupStep('{id}'); }})()")
        m0=E("ST.money"); log=[]
        for k in range(14):
            if E(f"ST.side['{id}'].state==='done'"): break
            r=E(f"doStep('{id}')"); log.append(r)
            if r=='none' or r.startswith(('cant','no ','unknown')): break
        E("settle()")
        out[id]=(E(f"ST.side['{id}'].state"), log, E("ST.money")-m0)
    for id,(st,log,m) in out.items():
        check(f'side gig {id} plays through and pays', st=='done' and m>0, (st,log,m))
    check('no errors', not errs, errs[:3])
    print(chr(10).join(res)); b.close()
