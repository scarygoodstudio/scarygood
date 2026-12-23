/*
========================================================================
  SCARYGOOD.STUDIO  ·  IRIDESCENT AUDIO  ·  one carrd embed = the whole page
========================================================================
  hi it's me (Mel). leaving this here so future-me (or Randy) doesn't
  panic when something breaks at 2am.

  WHAT'S IN HERE, top to bottom
    1. SETTINGS    where the images/fonts/mp3s live + the page links.
                   something broken after hosting? look here first.
    2. STYLES      all the css. colors, fonts, backgrounds, mobile stuff.
    3. THE PAGE    the actual page, section by section, w/ little notes.
    4. ENGINE      preact + the tiny thing that fills the page in.
                   do NOT touch. seriously. i mean it.
    5. MY CONTENT  lists, links, the page brain (renderVals).
    6. LINK JANITOR  keeps links clean + makes the #anchor jumps work.

  RULES I MADE FOR MYSELF
    - want to change words? ctrl+F them in THE PAGE and just edit.
    - anything that looks like {{this}} comes from MY CONTENT. edit there.
    - @@A:bg/thing.jpg@@ = a file in my github repo. dont rename files
      on github without changing the name here too.
    - no em dashes. ever. i will know.

  WHERE IT LIVES
    github: scarygood/pages/iridescent.js   <- edit THIS, commit, wait ~2 min,
    refresh. carrd only has a tiny loader in the "iridescent" section.

  JUMP LINKS (the anchors)
    on this page:     any <a data-jump="register"> scrolls to id="register"
    from anywhere:    https://scarygood.studio/?go=register#iridescent
                      (opens this page, then scrolls to that spot)
    whole page:       https://scarygood.studio/#iridescent
========================================================================
*/

(function () {
if (window.__sg_iridescent_loaded) return; window.__sg_iridescent_loaded = true;


/* ========================================================================
   1. SETTINGS
   ASSETS = my github pages folder (ends with a slash!!)
   SWAP   = one file lives somewhere else? 'bg/thing.jpg': 'https://...'
   SHOP   = randy's sfx pack + album links (the old wix shop pages die
            when the domain moves to carrd, so put the new links here)
   ======================================================================== */
window.SG = window.SG || {
  ASSETS: 'https://scarygoodstudio.github.io/scarygood/',
  MP3S:   'https://melissamedinavo.github.io/scarygood/',   // demos still live here. when i move them, change this one line (x6 files)
  SWAP: {
    // 'pics/randy.jpg': 'https://somewhere.else/randy.jpg'
  },
  SHOP: {
    sfxpack: 'https://www.scarygood.studio/product-page/hyper-stylized-quick-save', // TODO new link
    album:   'https://www.scarygood.studio/product-page/the-wondering-wand'         // TODO new link
  }
};


/* ========================================================================
   2. STYLES   (fenced to #sg-iridescent so 6 pages can live in one carrd site)
   ======================================================================== */
const SG_CSS = `/* FULL WIDTH: bust out of carrd's skinny center column, edge to edge */
#sg-iridescent{width:100vw !important;max-width:100vw !important;position:relative !important;left:50% !important;margin-left:-50vw !important;margin-right:0 !important}
html,body{overflow-x:hidden}
/* big monitors: zoom up a little so it isn't a skinny strip */
@media (min-width:1700px){#sg-iridescent > div{zoom:1.1}}
@media (min-width:2100px){#sg-iridescent > div{zoom:1.3}}
@media (min-width:2600px){#sg-iridescent > div{zoom:1.55}}
/* NO INNER SCROLL BOX. in the canvas the page scrolled in a 100vh box. here the browser scrolls */
#sg-iridescent .sgN{height:auto !important;min-height:100vh;overflow:visible !important;overflow-x:clip !important;overscroll-behavior:auto !important}

@font-face{font-family:'Thelion';src:url(@@A:fonts/Thelion.otf@@) format('opentype')}
@font-face{font-family:'RDSans';src:url(@@A:fonts/RDSans.otf@@) format('opentype')}
@font-face{font-family:'Relico';src:url(@@A:fonts/Relico.otf@@) format('opentype')}
@font-face{font-family:'Mattador';src:url(@@A:fonts/Mattador.otf@@) format('opentype')}
@font-face{font-family:'Roffene';src:url(@@A:fonts/Roffene.otf@@) format('opentype')}
@font-face{font-family:'Starley';src:url(@@A:fonts/Starley.otf@@) format('opentype')}
@font-face{font-family:'AnaTwo';src:url(@@A:fonts/AnaTwo.woff2@@) format('woff2')}
@font-face{font-family:'DarkLuna';src:url(@@A:fonts/DarkLuna.otf@@) format('opentype')}
@font-face{font-family:'Rotura';src:url(@@A:fonts/Rotura.otf@@) format('opentype')}
@font-face{font-family:'RDDots';src:url(@@A:fonts/RDDots.otf@@) format('opentype')}
@font-face{font-family:'Drustic';src:url(@@A:fonts/Drustic.woff2@@) format('woff2')}
@font-face{font-family:'Cebigej';src:url(@@A:fonts/Cebigej.woff2@@) format('woff2')}
@font-face{font-family:'Matriver';src:url(@@A:fonts/Matriver.woff2@@) format('woff2')}
@font-face{font-family:'CasualHuman';src:url(@@A:fonts/CasualHuman.otf@@) format('opentype')}
@font-face{font-family:'CasualHumanBold';src:url(@@A:fonts/CasualHumanBold.otf@@) format('opentype')}
@font-face{font-family:'Samantha';src:url(@@A:fonts/Samantha.otf@@) format('opentype')}
@font-face{font-family:'RottenArch';src:url(@@A:fonts/RottenArch.otf@@) format('opentype')}
@font-face{font-family:'LesRomantic';src:url(@@A:fonts/LesRomantic.otf@@) format('opentype')}
@font-face{font-family:'Godrig';src:url(@@A:fonts/Godrig.otf@@) format('opentype')}
@font-face{font-family:'Laelia';src:url(@@A:fonts/Laelia.woff2@@) format('woff2')}
#sg-iridescent{margin:0;background:#0E0A0B}
#sg-iridescent a{color:#D4A24C}#sg-iridescent a:hover{color:#F1E6CF}
#sg-iridescent .sgN *{box-sizing:border-box}
#sg-iridescent .sgN .nv2{display:inline-flex;align-items:baseline;gap:7px;min-height:38px;padding:10px 16px;border-radius:999px;color:#F1E6CF;text-decoration:none;font:400 12.5px 'RDSans';letter-spacing:.14em;text-transform:uppercase;transition:background .3s,color .3s,box-shadow .3s}#sg-iridescent .sgN .nv2 b{font-weight:400;font-size:9.5px;color:#D4A24C;letter-spacing:.1em}#sg-iridescent .sgN .nv2:hover{background:rgba(212,162,76,.14);box-shadow:0 0 18px rgba(212,162,76,.18)}
#sg-iridescent .sgN .nvBtn{background:none;border:0;cursor:pointer}
#sg-iridescent .sgN .nvSep{width:1px;height:18px;margin:0 4px;background:rgba(212,162,76,.35)}
#sg-iridescent .sgN .sub{display:grid;grid-template-columns:0fr;transition:grid-template-columns .55s cubic-bezier(.2,.8,.2,1)}#sg-iridescent .sgN .sub.open{grid-template-columns:1fr}
#sg-iridescent .sgN .sub .subIn{min-width:0;overflow:hidden;display:flex;align-items:center;gap:2px;white-space:nowrap}
#sg-iridescent .sgN .nvX{display:inline-flex;align-items:center;min-height:38px;padding:10px 13px;border-radius:999px;color:#D4A24C;text-decoration:none;font:400 12px 'RDSans';letter-spacing:.14em;text-transform:uppercase;opacity:0;transform:translateX(-10px);transition:opacity .3s,transform .35s,background .3s,color .3s,box-shadow .3s}
#sg-iridescent .sgN .sub.open .nvX{opacity:1;transform:none}#sg-iridescent .sgN .sub.open .nvX:nth-child(1){transition-delay:.12s}#sg-iridescent .sgN .sub.open .nvX:nth-child(2){transition-delay:.18s}#sg-iridescent .sgN .sub.open .nvX:nth-child(3){transition-delay:.24s}#sg-iridescent .sgN .sub.open .nvX:nth-child(4){transition-delay:.3s}
#sg-iridescent .sgN .nvX:hover{background:rgba(212,162,76,.16);color:#F1E6CF;box-shadow:0 0 18px rgba(212,162,76,.25)}
#sg-iridescent .sgN nav.tight .nv2{padding:10px 11px}#sg-iridescent .sgN .ocBtn{white-space:nowrap;overflow:hidden;max-width:260px;transition:max-width .5s cubic-bezier(.2,.8,.2,1),opacity .3s,padding .5s,box-shadow .3s,background .3s}#sg-iridescent .sgN .ocBtn.hid{max-width:0;opacity:0;padding-left:0;padding-right:0;border-width:0;pointer-events:none}#sg-iridescent .sgN .nv2{transition:background .3s,color .3s,box-shadow .3s,padding .45s}
#sg-iridescent .sgN .nvA{min-height:44px;background:none;border:0;cursor:pointer;color:#F1E6CF;font:400 12.5px 'RDSans';letter-spacing:.14em;text-transform:uppercase}#sg-iridescent .sgN .nvA:hover{color:#D4A24C}
#sg-iridescent .sgN .nvI{display:flex;justify-content:space-between;align-items:baseline;gap:10px;min-height:44px;padding:12px 14px;border-radius:10px;color:#F1E6CF;text-decoration:none;font:400 13.5px 'RDSans';letter-spacing:.04em}#sg-iridescent .sgN .nvI span{font-size:11px;color:#D4A24C;letter-spacing:.12em}#sg-iridescent .sgN .nvI:hover{background:rgba(212,162,76,.12)}
#sg-iridescent .sgN .nv{color:#F1E6CF;text-decoration:none;font-family:'RDSans';font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;padding:12px 2px}#sg-iridescent .sgN .nv:hover{color:#D4A24C}
#sg-iridescent .sgN .pill{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:46px;padding:0 24px;border-radius:999px;border:1px solid #D4A24C;color:#D4A24C;background:transparent;font-family:'RDSans';font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;cursor:pointer;transition:background .25s,color .25s,box-shadow .35s,transform .35s}#sg-iridescent .sgN .pill:hover,#sg-iridescent .sgN .pill.solid{background:#D4A24C;color:#0E0A0B}#sg-iridescent .sgN .pill:hover{box-shadow:0 0 26px rgba(212,162,76,.5);transform:translateY(-1px)}
#sg-iridescent .sgN .ph{position:relative;width:100%;overflow:hidden;background:radial-gradient(120% 90% at 30% 20%,rgba(140,40,40,.35),transparent 60%),linear-gradient(160deg,#1E1416,#0B0809)}
#sg-iridescent .sgN .br{position:absolute;inset:14px;pointer-events:none;background:linear-gradient(#D4A24C,#D4A24C) left top/18px 1px no-repeat,linear-gradient(#D4A24C,#D4A24C) left top/1px 18px no-repeat,linear-gradient(#D4A24C,#D4A24C) right top/18px 1px no-repeat,linear-gradient(#D4A24C,#D4A24C) right top/1px 18px no-repeat,linear-gradient(#D4A24C,#D4A24C) left bottom/18px 1px no-repeat,linear-gradient(#D4A24C,#D4A24C) left bottom/1px 18px no-repeat,linear-gradient(#D4A24C,#D4A24C) right bottom/18px 1px no-repeat,linear-gradient(#D4A24C,#D4A24C) right bottom/1px 18px no-repeat;opacity:.7}
#sg-iridescent .sgN .slate{position:absolute;left:24px;bottom:22px;font:400 10.5px 'RDSans';letter-spacing:.24em;color:rgba(240,228,204,.6);text-transform:uppercase}
#sg-iridescent .sgN .log{font:400 11px/1.9 'RDSans';letter-spacing:.2em;text-transform:uppercase;color:rgba(241,230,207,.72)}
#sg-iridescent .sgN .ix{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:18px 0 10px;border-bottom:1.5px solid #8E1B1B;color:#8E1B1B}#sg-iridescent .sgN .ix.r{flex-direction:row-reverse}#sg-iridescent .sgN .ix .big{font-family:'Thelion';font-size:clamp(36px,4.4vw,64px);line-height:.95;letter-spacing:.02em;transition:color .3s,letter-spacing .5s}#sg-iridescent .sgN .ix:hover .big{color:#1A0E0F;letter-spacing:.05em}#sg-iridescent .sgN .ix .cap{max-width:320px;font:400 11px/1.8 'RDSans';letter-spacing:.14em;text-transform:uppercase;color:#5C0F12}#sg-iridescent .sgN .ix.r .cap{text-align:left}#sg-iridescent .sgN .ix .cap{text-align:right}
#sg-iridescent .sgN .cap{font:400 11px/1.8 'RDSans';letter-spacing:.14em;text-transform:uppercase;color:#5C0F12}
#sg-iridescent .sgN a .ph,#sg-iridescent .sgN .kart .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .6s}#sg-iridescent .sgN a:hover .ph,#sg-iridescent .sgN .kart:hover .ph{transform:scale(1.025);box-shadow:0 0 0 1px rgba(212,162,76,.45),0 18px 60px -10px rgba(212,162,76,.35)}
#sg-iridescent .sgN .kart{flex:0 0 250px;background:none;border:0;padding:0;cursor:pointer;text-align:left;color:rgba(241,230,207,.7);scroll-snap-align:start}#sg-iridescent .sgN .kart.on{color:#F1E6CF}#sg-iridescent .sgN .kart.on .ph{outline:1px solid #D4A24C;outline-offset:4px}
#sg-iridescent .sgN img{transition:opacity .35s,transform .35s,filter .35s}#sg-iridescent .sgN img:hover{opacity:1!important;transform:scale(1.08);filter:drop-shadow(0 0 10px rgba(240,200,140,.55))}
#sg-iridescent .sgN .strip .cap{position:absolute;left:50%;top:10px;width:40px;height:22px;margin-left:-20px;border-radius:4px;background:linear-gradient(180deg,#E9E2D6,#9C948B 48%,#3A3432 50%,#B8B0A6 52%,#6E6762);box-shadow:0 6px 10px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.5);transform:translateY(0);transition:transform 1.6s cubic-bezier(.3,1.25,.4,1) calc(var(--d) + .3s)}
#sg-iridescent .sgN .strip .sl{display:block;width:12px;height:6px;border-radius:1px;opacity:.18;transition:opacity .25s,box-shadow .25s}#sg-iridescent .sgN.io .strip .cap{transform:translateY(64px)}#sg-iridescent .sgN.io .strip.in .cap{transform:translateY(0)}#sg-iridescent .sgN .strip.in .sl,#sg-iridescent .sgN:not(.io) .strip .sl{opacity:1;box-shadow:0 0 8px rgba(244,196,106,.6)}
#sg-iridescent .sgN.io .strip{opacity:0;transform:translateY(30px);transition:opacity .9s ease var(--d),transform 1.2s cubic-bezier(.2,.7,.2,1) var(--d)}#sg-iridescent .sgN.io .strip.in{opacity:1;transform:none}
#sg-iridescent .sgN .led{animation:led 2.4s ease-in-out infinite;box-shadow:0 0 6px rgba(244,213,142,.35)}
#sg-iridescent .sgN .tg{display:inline-grid;justify-items:center;gap:7px}#sg-iridescent .sgN .tg .lamp{width:8px;height:8px;border-radius:50%;background:#3A2A1A;transition:background .4s calc(var(--d) + .55s),box-shadow .4s calc(var(--d) + .55s)}#sg-iridescent .sgN .tg.in .lamp{background:#F4C46A;box-shadow:0 0 10px 3px rgba(244,196,106,.75)}
#sg-iridescent .sgN .tg .plate{position:relative;width:36px;height:36px;border-radius:7px;background:linear-gradient(145deg,#3E3539,#141012);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -2px 4px rgba(0,0,0,.6),0 3px 8px rgba(0,0,0,.6)}
#sg-iridescent .sgN .tg .nut{position:absolute;left:50%;top:50%;width:17px;height:17px;margin:-8.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#E6DED2,#6B6460 70%,#3A3432);box-shadow:0 1px 2px rgba(0,0,0,.7)}
#sg-iridescent .sgN .tg .stick{position:absolute;left:50%;top:calc(50% - 24px);width:6px;height:24px;margin-left:-3px;border-radius:3px;background:linear-gradient(90deg,#77706A,#F3EEE6 45%,#8D8680);transform-origin:50% 100%;transform:rotate(155deg);transition:transform .75s cubic-bezier(.4,1.9,.5,1) var(--d);box-shadow:0 2px 3px rgba(0,0,0,.5)}#sg-iridescent .sgN .tg .stick::after{content:'';position:absolute;left:50%;top:-5px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFFFFF,#9A938C 75%)}#sg-iridescent .sgN .tg.in .stick{transform:rotate(-18deg)}
#sg-iridescent .sgN .tg .tl{font:400 9.5px 'RDSans';letter-spacing:.2em;color:rgba(241,230,207,.65)}
#sg-iridescent .sgN h2{transition:text-shadow .6s}#sg-iridescent .sgN section:not(#what) h2{text-shadow:0 0 28px rgba(212,120,90,.22)}
#sg-iridescent .sgN label{display:grid;gap:8px;font-family:'RDSans';font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#E8C9A0}
#sg-iridescent .sgN input,#sg-iridescent .sgN select,#sg-iridescent .sgN textarea{font:400 17px/1.4 'RDSans',sans-serif;color:#F1E6CF;background:transparent;border:0;border-bottom:1px solid rgba(241,230,207,.5);padding:10px 0;min-height:44px;outline:none;border-radius:0}#sg-iridescent .sgN input:focus,#sg-iridescent .sgN select:focus,#sg-iridescent .sgN textarea:focus{border-bottom-color:#D4A24C}#sg-iridescent .sgN select option{color:#0E0A0B}
#sg-iridescent .sgN.io .rv{opacity:0;transform:translateY(40px);filter:blur(6px);transition:opacity 1s ease,transform 1.2s cubic-bezier(.2,.7,.2,1),filter 1.1s ease}#sg-iridescent .sgN.io .rv.in{opacity:1;transform:none;filter:none}
#sg-iridescent .sgN.io h2.fx{opacity:0;transform:scale(1.08);filter:blur(12px);transition:opacity 1.2s ease,transform 1.6s cubic-bezier(.2,.7,.2,1),filter 1.4s ease}#sg-iridescent .sgN.io h2.fx.in{opacity:1;transform:none;filter:none}
#sg-iridescent .sgN.io .wipe{clip-path:inset(0 100% 0 0);transition:clip-path 1.5s cubic-bezier(.7,0,.2,1),transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .6s}#sg-iridescent .sgN.io .wipe.in{clip-path:inset(0 0 0 0)}
#sg-iridescent .sgN.io .draw{transform:scaleX(0);transform-origin:left;transition:transform 1.4s cubic-bezier(.7,0,.2,1)}#sg-iridescent .sgN.io .draw.in{transform:none}#sg-iridescent .sgN .draw:nth-child(2){transition-delay:.12s}#sg-iridescent .sgN .draw:nth-child(3){transition-delay:.24s}#sg-iridescent .sgN .draw:nth-child(4){transition-delay:.36s}
#sg-iridescent .sgN.io .sec{opacity:0;transform:perspective(1800px) translateY(90px) rotateX(7deg) scale(.965);transform-origin:50% 0;transition:opacity 1.1s ease,transform 1.6s cubic-bezier(.16,.84,.24,1)}#sg-iridescent .sgN.io .sec.in{opacity:1;transform:none}
#sg-iridescent .sgN.io .sec .rv,#sg-iridescent .sgN.io .sec .slideL,#sg-iridescent .sgN.io .sec .slideR,#sg-iridescent .sgN.io .sec h2.fx,#sg-iridescent .sgN.io .sec .wipe,#sg-iridescent .sgN.io .sec .pop{transition-delay:.35s}
#sg-iridescent .sgN .boot{animation:bootIn 1.6s cubic-bezier(.2,.7,.2,1) both}@keyframes bootIn{from{opacity:0;filter:blur(10px);transform:translateY(24px)}}
#sg-iridescent .sgN .slideL,#sg-iridescent .sgN .slideR{position:relative}#sg-iridescent .sgN.io .slideL{opacity:0;transform:perspective(1200px) translateX(-160px) rotateY(16deg);transition:opacity .9s ease,transform 1.4s cubic-bezier(.16,.84,.24,1)}#sg-iridescent .sgN.io .slideR{opacity:0;transform:perspective(1200px) translateX(160px) rotateY(-16deg);transition:opacity .9s ease,transform 1.4s cubic-bezier(.16,.84,.24,1)}#sg-iridescent .sgN.io .slideL.in,#sg-iridescent .sgN.io .slideR.in{opacity:1;transform:none}
#sg-iridescent .sgN.io .sw::after{content:'';position:absolute;top:0;bottom:0;left:0;width:2px;background:#F4C46A;box-shadow:0 0 18px 4px rgba(244,196,106,.55);opacity:0;pointer-events:none;border-radius:2px}#sg-iridescent .sgN.io .sw.in::after{animation:sweep 1.3s cubic-bezier(.6,0,.3,1) .9s both}
@keyframes sweep{0%{left:0;opacity:0}15%{opacity:1}100%{left:100%;opacity:0}}
#sg-iridescent .sgN.io .pop{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform 1.1s cubic-bezier(.2,.7,.2,1)}#sg-iridescent .sgN.io .pop.in{opacity:1;transform:none}
#sg-iridescent .sgN.io .ix.rv{transform:translateX(-60px)}#sg-iridescent .sgN.io .ix.r.rv{transform:translateX(60px)}#sg-iridescent .sgN.io .ix.rv.in{transform:none}
#sg-iridescent .sgN.io .hud{opacity:0;transition:opacity 2.2s}#sg-iridescent .sgN.io .hud.in{opacity:var(--o,.12)}
#sg-iridescent .sgN .rail{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:40;display:grid;justify-items:end;gap:16px;padding-right:20px}#sg-iridescent .sgN .lensr{margin-right:-20px;overflow:hidden;width:70px;display:flex;justify-content:flex-end}#sg-iridescent .sgN .rail a{display:flex;align-items:center;justify-content:flex-end;gap:10px;min-height:24px;text-decoration:none;font:400 10px 'RDSans';letter-spacing:.22em;color:rgba(241,230,207,.35);transition:color .3s}#sg-iridescent .sgN .rail a i{display:block;width:14px;height:1px;background:currentColor;transition:width .4s}#sg-iridescent .sgN .rail a span{opacity:0;transition:opacity .3s}#sg-iridescent .sgN .rail a.on{color:#D4A24C}#sg-iridescent .sgN .rail a.on i{width:34px}#sg-iridescent .sgN .rail a.on span,#sg-iridescent .sgN .rail:hover a span{opacity:1}
@keyframes orb{to{transform:rotate(360deg)}}@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}@keyframes blink{50%{opacity:.2}}@keyframes tick{to{transform:translateX(-50%)}}@keyframes led{0%,100%{filter:brightness(1)}50%{filter:brightness(1.5)}}@keyframes logIn{from{opacity:0;transform:translateX(-8px)}}@keyframes scan{from{transform:translateY(-100%)}to{transform:translateY(100%)}}
@media (prefers-reduced-motion: reduce){#sg-iridescent .sgN video{display:none}#sg-iridescent .sgN *{animation-duration:.001s!important;animation-iteration-count:1!important}}
@media (max-width:820px){#sg-iridescent .sgN .hideM,#sg-iridescent .sgN .rail{display:none}#sg-iridescent .sgN .ix,#sg-iridescent .sgN .ix.r{flex-direction:column;align-items:flex-start}#sg-iridescent .sgN .ix .cap{text-align:left}}

/* ==== 1979 x 1999 pass ==== */
#sg-iridescent .sgN .strip > div:first-child > div[aria-hidden]{display:none!important}
#sg-iridescent .sgN .strip .cap{display:none!important}
@keyframes tkr{to{transform:translateX(-50%)}}
#sg-iridescent .sgN .tkr:hover .tkrIn{animation-play-state:paused}
@media (prefers-reduced-motion: reduce){#sg-iridescent .sgN .tkrIn{animation:none!important}}

#sg-iridescent .sgN .nv2.on{color:#E8C27A;box-shadow:inset 0 0 0 1px rgba(212,162,76,.45)}
#sg-iridescent .sgN .nvX.on{color:#F1E6CF;background:rgba(212,162,76,.18)}
#sg-iridescent .sgN .eyebrow{font:400 11.5px 'RDSans';letter-spacing:.28em;text-transform:uppercase}
#sg-iridescent .sgN .body{font-size:16.5px;line-height:1.75}
#sg-iridescent .sgN .chip{display:inline-flex;align-items:center;min-height:28px;padding:4px 12px;border-radius:999px;border:1px solid currentColor;font:400 10.5px 'RDSans';letter-spacing:.16em;text-transform:uppercase;opacity:.85}
#sg-iridescent .sgN .row{transition:background .35s,box-shadow .35s,transform .35s}#sg-iridescent .sgN .row:hover{background:rgba(212,162,76,.07);box-shadow:inset 3px 0 0 #D4A24C}
#sg-iridescent .sgN .glow{transition:box-shadow .4s,transform .4s,border-color .4s}#sg-iridescent .sgN .glow:hover{transform:translateY(-3px);border-color:rgba(232,194,122,.6)!important;box-shadow:0 0 0 1px rgba(232,194,122,.25),0 24px 60px -16px rgba(212,162,76,.35)}
#sg-iridescent .sgN .acc{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;background:none;border:0;padding:22px 0;cursor:pointer;color:inherit;text-align:left;font:inherit}
#sg-iridescent .sgN .acc .pm{flex:0 0 auto;width:28px;height:28px;border-radius:50%;border:1px solid currentColor;display:grid;place-items:center;transition:transform .4s,background .3s}
#sg-iridescent .sgN .acc[aria-expanded="true"] .pm{transform:rotate(45deg);background:rgba(212,162,76,.18)}
#sg-iridescent .sgN .ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.2,.8,.2,1)}#sg-iridescent .sgN .ans.open{grid-template-rows:1fr}#sg-iridescent .sgN .ans>div{overflow:hidden;min-height:0}
#sg-iridescent .sgN .bar{transform-origin:bottom;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}#sg-iridescent .sgN.io .bar{transform:scaleY(0)}#sg-iridescent .sgN.io .in .bar{transform:none}
#sg-iridescent .sgN .irid{background:linear-gradient(100deg,#F1E6CF 0%,#E8C27A 22%,#B9D7D0 42%,#C9B6E4 58%,#E8C27A 78%,#F1E6CF 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:irid 9s ease-in-out infinite alternate}
@keyframes irid{to{background-position:100% 0}}
#sg-iridescent .sgN .trk{width:100%;display:grid;grid-template-columns:34px 1fr auto auto;gap:14px;align-items:center;padding:12px 14px;border:0;border-bottom:1px solid rgba(241,230,207,.1);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background .3s,color .3s}#sg-iridescent .sgN .trk:hover{background:rgba(212,162,76,.08)}#sg-iridescent .sgN .trk.on{background:rgba(212,162,76,.14);color:#E8C27A}
#sg-iridescent .sgN .spk{position:relative;z-index:2;display:grid;justify-items:center;gap:12px;background:none;border:0;cursor:pointer;color:#F1E6CF;font:inherit;padding:0 4px;min-height:44px}
#sg-iridescent .sgN .spk .kn{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F4E2B8,#8C6A2C 70%);box-shadow:0 0 0 4px #0E0A0B,0 0 0 5px rgba(212,162,76,.5);transition:transform .35s,box-shadow .35s}
#sg-iridescent .sgN .spk:hover .kn,#sg-iridescent .sgN .spk.on .kn{transform:scale(1.3);box-shadow:0 0 0 4px #0E0A0B,0 0 0 5px #E8C27A,0 0 22px rgba(232,194,122,.7)}
#sg-iridescent .sgN .spk .sl{font:400 10.5px 'RDSans';letter-spacing:.16em;text-transform:uppercase;text-align:center;max-width:120px;line-height:1.5}#sg-iridescent .sgN .spk.on .sl{color:#E8C27A}
#sg-iridescent .sgN .tip{display:block;max-height:0;overflow:hidden;opacity:0;transition:max-height .5s,opacity .4s,margin .4s}#sg-iridescent .sgN .tip.open{max-height:200px;opacity:1;margin-top:8px}
#sg-iridescent .sgN .qb{flex:0 0 auto;width:24px;height:24px;border-radius:50%;border:1px solid currentColor;background:none;color:inherit;cursor:pointer;font:400 12px 'RDSans';transition:background .3s,color .3s}#sg-iridescent .sgN .qb:hover,#sg-iridescent .sgN .qb[aria-expanded="true"]{background:#8E1B1B;color:#EFE4CC;border-color:#8E1B1B}
@media (max-width:820px){#sg-iridescent .sgN .hideM{display:none}}
#sg-iridescent .sgN .sfp{background:linear-gradient(180deg,#2B2224,#1A1314 55%,#140E0F);border-radius:6px;clip-path:polygon(28px 0,calc(100% - 28px) 0,100% 28px,100% calc(100% - 28px),calc(100% - 28px) 100%,28px 100%,0 calc(100% - 28px),0 28px);box-shadow:inset 0 1px 0 rgba(255,240,220,.12),inset 0 -2px 0 rgba(0,0,0,.6),inset 0 0 0 1px rgba(232,194,122,.18),inset 0 0 0 9px #191112,inset 0 0 0 10px rgba(232,194,122,.14)}
#sg-iridescent .sgN .sfp:before{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0 2px,transparent 2px 5px);clip-path:inherit}
#sg-iridescent .sgN .scw{position:absolute;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#efe2c4,#8d7a5c 55%,#3a2f22 100%);box-shadow:0 1px 2px rgba(0,0,0,.8),inset 0 -1px 1px rgba(0,0,0,.4)}
#sg-iridescent .sgN .scw:after{content:'';position:absolute;left:2px;right:2px;top:6px;height:2px;background:rgba(40,30,20,.75);transform:rotate(38deg);border-radius:1px}
#sg-iridescent .sgN .credG{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px}
#sg-iridescent .sgN .credI{display:flex;justify-content:space-between;align-items:baseline;gap:18px;padding:12px 2px 10px;border-bottom:1.5px solid rgba(142,27,27,.55)}
#sg-iridescent .sgN .credI.r{flex-direction:row-reverse}
#sg-iridescent .sgN .credT{font-family:'Thelion';font-size:clamp(22px,2.1vw,30px);line-height:1.1;color:#1A0E0F}
#sg-iridescent .sgN .credR{font-size:16px;line-height:1.35;color:#8E1B1B;letter-spacing:.03em;text-align:right;flex:0 1 auto}
#sg-iridescent .sgN .credI.r .credR{text-align:left}
#sg-iridescent .sgN.io .credI.rv{transform:translateX(-40px)}#sg-iridescent .sgN.io .credI.r.rv{transform:translateX(40px)}#sg-iridescent .sgN.io .credI.rv.in{transform:none}
@media (max-width:820px){#sg-iridescent .sgN .credG{grid-template-columns:1fr}#sg-iridescent .sgN .credI,#sg-iridescent .sgN .credI.r{flex-direction:column;align-items:flex-start;gap:2px}#sg-iridescent .sgN .credR,#sg-iridescent .sgN .credI.r .credR{text-align:left}}
#sg-iridescent .sgN details.bxr{border-bottom:1px solid rgba(241,230,207,.12)}
#sg-iridescent .sgN details.bxr summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:18px minmax(0,1.1fr) auto minmax(0,1.4fr) 120px;gap:20px;align-items:center;padding:16px 12px;transition:background .25s}
#sg-iridescent .sgN details.bxr summary::-webkit-details-marker{display:none}
#sg-iridescent .sgN details.bxr summary:hover{background:rgba(232,194,122,.06)}
#sg-iridescent .sgN .bxl{width:8px;height:8px;border-radius:50%;background:#F4D58E;box-shadow:0 0 10px rgba(244,213,142,.7)}
#sg-iridescent .sgN .bxp{display:inline-block;margin-left:8px;color:#E8C27A;font-size:14px;transition:transform .3s}
#sg-iridescent .sgN details.bxr[open] .bxp{transform:rotate(45deg)}
#sg-iridescent .sgN details.bxr[open] summary{background:rgba(232,194,122,.06)}
#sg-iridescent .sgN .bxd{padding:4px 12px 26px 50px}
@media (max-width:760px){#sg-iridescent .sgN details.bxr summary{grid-template-columns:14px 1fr 70px}#sg-iridescent .sgN details.bxr summary>span:nth-child(4){grid-column:2/4;font-size:13px}#sg-iridescent .sgN .bxd{padding-left:12px}}
#sg-iridescent .sgN .cwall{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin:6px 0 56px}
#sg-iridescent .sgN .cw{position:relative;overflow:hidden;border-radius:8px;aspect-ratio:16/9;background:#1A0E0F}
#sg-iridescent .sgN .cw img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.8,.2,1),filter .4s;filter:saturate(.85)}
#sg-iridescent .sgN .cw figcaption{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 6px;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:#F1E6CF;background:linear-gradient(transparent,rgba(10,6,7,.85));line-height:1.2}
#sg-iridescent .sgN .cw:hover img{transform:scale(1.06);filter:saturate(1.1)}
@media (max-width:1100px){#sg-iridescent .sgN .cwall{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (max-width:620px){#sg-iridescent .sgN .cwall{grid-template-columns:repeat(2,minmax(0,1fr))}}
#sg-iridescent .sgN .regN{display:inline-block;transform-origin:left center;font-family:'Thelion';font-size:clamp(26px,2.6vw,36px);color:#1A0E0F;text-decoration:none;transition:transform .4s cubic-bezier(.2,.8,.2,1),letter-spacing .4s cubic-bezier(.2,.8,.2,1),color .25s}
#sg-iridescent .sgN .regRow:hover .regN,#sg-iridescent .sgN .regN:focus-visible{transform:scale(1.06);letter-spacing:.08em;color:#C8343C}


/* ==== hero strips: show the background picture in its true color ==== */
#sg-iridescent .sgN #top > div[aria-hidden="true"][style*="inset: 0"]{display:none!important}
#sg-iridescent .sgN #top > div[style*="animation: scan"]{display:none!important}
#sg-iridescent .sgN #top > video{opacity:1!important;filter:none!important}
#sg-iridescent .sgN #top h1,#sg-iridescent .sgN #top h2,#sg-iridescent .sgN #top p,#sg-iridescent .sgN #top .log,#sg-iridescent .sgN #top .cap{text-shadow:0 2px 14px rgba(0,0,0,.6),0 0 2px rgba(0,0,0,.45)}

#sg-iridescent .sgN .sw:not([style*="position: absolute"]){position:relative}
#sg-iridescent .sgN .iaHero h1,#sg-iridescent .sgN .iaHero p{text-shadow:0 2px 18px rgba(0,0,0,.75)}#sg-iridescent .sgN #top > div.hideM[style*="left: 52px; top: 220px"]{display:none!important}
/* ==== Randy backgrounds ==== */
#sg-iridescent .sgN #top{background: url(@@A:bg/irid-wreath-hero.jpg@@) center / cover no-repeat, #0a0f1c !important}
#sg-iridescent .sgN #top .nzY,#sg-iridescent .sgN #top .ngY{display:none!important}
#sg-iridescent .sgN #helps{background:#000!important}
#sg-iridescent .sgN #standard{background: linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(@@A:bg/irid-standard-grey.jpg@@) center / cover no-repeat !important}
#sg-iridescent .sgN #standard .ngY,#sg-iridescent .sgN #contact .ngY{display:none!important}
#sg-iridescent .sgN #contact > div[aria-hidden="true"]:first-child{background: linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(@@A:bg/irid-contact-grey.jpg@@) center / cover no-repeat !important; filter: none !important}

/* ---- carrd fixes ---- */
#sg-iridescent{all:initial;display:block;position:relative;width:100%;min-height:100vh;background:#0B0707;-webkit-font-smoothing:antialiased;text-align:left}
#sg-iridescent *{box-sizing:border-box}`;


/* ========================================================================
   3. THE PAGE
   {{double braces}} get filled in from MY CONTENT
   ======================================================================== */
const TPL = `<div class="sgN" ref="{{setRoot}}" style="position: relative; height: 100vh; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; --scr: {{scrFam}}; --ss: {{scrScale}}; background: #0E0A0B; color: #F1E6CF; font-family: 'RDSans', sans-serif">
<svg aria-hidden="true" style="position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 30; opacity: 0.11; mix-blend-mode: overlay"><filter id="grN"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.8  0 0 0 1.4 -0.25"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#grN)"></rect></svg>
<header style="position: absolute; left: 0; right: 0; top: 0; z-index: 30; padding: 22px 36px; display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: nowrap">
<a href="https://scarygood.studio/" style="text-decoration: none; color: #F1E6CF; font-family: 'Thelion'; font-size: 22px; letter-spacing: 0.16em">SCARY GOOD STUDIO</a>
<nav aria-label="Main" class="hideM {{navCls}}" style="display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 999px; border: 1px solid rgba(212,162,76,.3); background: rgba(14,10,11,.45); backdrop-filter: blur(6px)"><a class="nv2" href="https://scarygood.studio/" >Home</a><a class="nv2" href="https://scarygood.studio/#services" >Services</a><a class="nv2" href="https://scarygood.studio/#about" >About</a><span class="nvSep" aria-hidden="true"></span><button type="button" class="nv2 nvBtn" onClick="{{toggleMenu}}" aria-expanded="{{menuOpen}}" aria-controls="actorMenu">For actors <span aria-hidden="true" style="display: inline-block; margin-left: 4px; transition: transform .35s; transform: rotate({{menuRot}})">▸</span></button><div id="actorMenu" class="{{subCls}}"><div class="subIn"><a class="nvX" href="https://scarygood.studio/#demos" >Demos</a><a class="nvX" href="https://scarygood.studio/#education" >Education</a><a class="nvX on" href="https://scarygood.studio/#iridescent" aria-current="page">Iridescent Audio</a></div></div></nav>
<a class="pill solid ocBtn {{ocCls}}" href="https://scarygood.studio/#iridescent" data-jump="contact">Open a channel</a>
</header>
<div class="rail"><nav aria-label="Page sections" style="display: grid; gap: 10px"><a href="https://scarygood.studio/#iridescent" data-jump="top" class="on"><span>TOP</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="helps" class=""><span>WHO</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="why-irid" class=""><span>WHY</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="what" class=""><span>WHAT</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="space" class=""><span>SPACE</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="standard" class=""><span>STANDARD</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="register" class=""><span>REGISTER</span><i></i></a><a href="https://scarygood.studio/#iridescent" data-jump="contact" class=""><span>CHANNEL</span><i></i></a></nav></div>


<!-- ~~ hero. wreath, oscars vibes ~~ -->
<section id="top" class="sec" style="position: relative; min-height: 86vh; padding: 190px 52px 120px; overflow: hidden; background: radial-gradient(ellipse 70% 80% at 60% 45%, #2A1517, #0B0809 75%)">
<div aria-hidden="true" class="nzY" style="position: absolute; inset: 0; pointer-events: none; z-index: 0; background: radial-gradient(42% 55% at 74% 34%, rgba(200,52,60,.85), transparent 66%), radial-gradient(30% 40% at 92% 12%, rgba(212,162,76,.55), transparent 65%), radial-gradient(38% 50% at 8% 96%, rgba(14,58,84,.75), transparent 70%), radial-gradient(30% 40% at 40% 8%, rgba(42,16,51,.8), transparent 70%), radial-gradient(28% 34% at 96% 96%, rgba(236,232,224,.18), transparent 70%); opacity: 1; "><svg style="position: absolute; inset: 0; width: 100%; height: 100%"><defs><filter id="nzTopd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 1.55"></feColorMatrix></filter><filter id="nzTopl" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="9" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.96  0 0 0 0 0.9  2.4 0 0 0 -1.62"></feColorMatrix></filter><filter id="nzTopg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="4" seed="21"></feTurbulence><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3 0 0 0 1.75"></feColorMatrix></filter></defs><rect width="100%" height="100%" filter="url(#nzTopd)" opacity=".75"></rect><rect width="100%" height="100%" filter="url(#nzTopl)" opacity=".6"></rect></svg><span style="position: absolute; inset: 0; background: radial-gradient(rgba(0,0,0,.5) 0.8px, transparent 1.25px) 0 0/3px 3px; opacity: .35"></span></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 1px, transparent 1px 3px); pointer-events: none"></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; height: 30%; background: linear-gradient(180deg, transparent, rgba(241,230,207,.035), transparent); animation: scan 7s linear infinite; pointer-events: none"></div>
<span class="br" aria-hidden="true" style="inset: 90px 30px 50px 30px"></span>
<div class="log hideM boot" style="position: absolute; left: 52px; top: 108px; animation-delay: .6s">SG/24<br>CERTIFICATION</div>
<div class="log hideM boot" style="position: absolute; right: 52px; top: 108px; text-align: right; animation-delay: .8s"><span style="display: inline-flex; align-items: center; gap: 8px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #C8343C; box-shadow: 0 0 10px #C8343C; animation: blink 1.6s infinite"></span>SIGNAL VERIFIED</span></div>
<div aria-hidden="true" class="hideM" style="position: absolute; left: 52px; top: 220px; bottom: 200px; width: 26px; background: repeating-linear-gradient(180deg, rgba(241,230,207,.45) 0 1px, transparent 1px 14px); opacity: .5"></div>
<div aria-hidden="true" class="hideM" style="position: absolute; right: 52px; top: 220px; width: 160px; display: grid; gap: 8px; z-index: 2"><span class="log" style="font-size: 10px">SIGNAL</span><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span><span class="log" style="font-size: 10px; margin-top: 6px">CREW</span><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></div>
<div class="typeout log hideM" aria-hidden="true" style="position: absolute; left: 52px; bottom: 34px; z-index: 2; min-height: 36px; font-size: 10.5px; line-height: 1.7; letter-spacing: .2em; color: rgba(232,201,160,.6); text-align: left"></div>

<div class="iaHero" style="position: relative; z-index: 2; max-width: 760px; margin: 0 auto; text-align: center">
<p class="boot eyebrow" style="margin: 0; color: #E8C9A0; animation-delay: .3s">Scary Good Studio presents</p>
<h1 class="boot" style="animation-duration: 2s; margin: 16px 0 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(56px, 7.6vw, 120px); line-height: 0.92; letter-spacing: 0.01em; text-shadow: 0 0 40px rgba(184,50,58,0.45)"><span class="irid">Iridescent</span> Audio Award</h1>
<p class="boot" style="margin: 14px 0 0; font-family: var(--scr); font-size: calc(clamp(26px, 2.8vw, 38px) * var(--ss, 1)); color: #E8C9A0; animation-delay: 1s">audio, a cut above the rest.</p>
<p class="boot body" style="margin: 26px auto 0; max-width: 600px; color: #D9C8AE; animation-delay: 1.2s">A certification for remote voice actors that proves your recording space meets or exceeds the technical standard of AAA studios. You book a 30-minute evaluation, we listen to your voice and your space, and if it measures up, your name goes on the register.</p>
<div class="boot" style="margin-top: 34px; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; animation-delay: 1.4s"><a class="pill solid" href="https://scarygood.studio/#iridescent" data-jump="what">Request an evaluation</a><a class="pill" href="https://scarygood.studio/#iridescent" data-jump="register">See the register</a></div>
</div>
</section>


<!-- ~~ who it helps (VHS) ~~ -->
<section id="helps" class="sec" style="position: relative; padding: 120px 52px; background: #000; overflow: hidden"><video aria-hidden="true" src="@@A:video/vhs-loop.mp4@@" autoplay muted loop playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; mix-blend-mode: screen; opacity: .5; pointer-events: none; z-index: 0"></video>
<div style="position: relative; z-index: 2; max-width: 1280px; margin: 0 auto">
<div class="rv"><p style="margin: 0 0 6px; font-family: var(--scr); font-size: calc(32px * var(--ss, 1)); color: #B9D7D0">who it’s for</p><h2 class="fx" style="margin: 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(44px, 5.4vw, 80px); line-height: 0.95; color: #F1E6CF; ">One standard, and everyone wins.</h2></div>
<div style="margin-top: 50px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 44px"><div class="pop" style="transition-delay: 0.00s; padding-top: 22px; border-top: 1px solid transparent; border-image: linear-gradient(100deg, #E8C27A, #B9D7D0 45%, #C9B6E4 70%, #E8C27A) 1"><p class="eyebrow" style="margin: 0; color: #B9D7D0; font-size: 13px">For studios</p><p style="margin: 14px 0 0; font-family: 'Thelion'; font-size: clamp(22px, 2vw, 28px); line-height: 1.3">See at a glance whose audio will sit inside your production. Talent arrives pre-vetted and ADA compliant.</p></div><div class="pop" style="transition-delay: 0.12s; padding-top: 22px; border-top: 1px solid transparent; border-image: linear-gradient(100deg, #E8C27A, #B9D7D0 45%, #C9B6E4 70%, #E8C27A) 1"><p class="eyebrow" style="margin: 0; color: #B9D7D0; font-size: 13px">For casting directors</p><p style="margin: 14px 0 0; font-family: 'Thelion'; font-size: clamp(22px, 2vw, 28px); line-height: 1.3">Consistently finer auditions, and top-tier talent to place before your clients.</p></div><div class="pop" style="transition-delay: 0.24s; padding-top: 22px; border-top: 1px solid transparent; border-image: linear-gradient(100deg, #E8C27A, #B9D7D0 45%, #C9B6E4 70%, #E8C27A) 1"><p class="eyebrow" style="margin: 0; color: #B9D7D0; font-size: 13px">For agents</p><p style="margin: 14px 0 0; font-family: 'Thelion'; font-size: clamp(22px, 2vw, 28px); line-height: 1.3">A trusted signal that a client’s home studio is ready to book, so you can submit remote talent with confidence.</p></div><div class="pop" style="transition-delay: 0.36s; padding-top: 22px; border-top: 1px solid transparent; border-image: linear-gradient(100deg, #E8C27A, #B9D7D0 45%, #C9B6E4 70%, #E8C27A) 1"><p class="eyebrow" style="margin: 0; color: #B9D7D0; font-size: 13px">For actors</p><p style="margin: 14px 0 0; font-family: 'Thelion'; font-size: clamp(22px, 2vw, 28px); line-height: 1.3">Objective proof that your audio is industry-grade, or better.</p></div></div>
</div></section>


<!-- ~~ why we do this. diplomatic goalposts ~~ -->
<section id="why-irid" class="sec" style="position: relative; padding: 130px 52px; background: #120807; overflow: hidden">
<div aria-hidden="true" class="rbg" style="position: absolute; inset: 0; z-index: 0; pointer-events: none; background: linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)), url(@@A:bg/irid-greyfog-2.jpg@@) center / cover no-repeat"></div>
<div class="rv" style="position: relative; z-index: 2; max-width: 980px; margin: 0 auto">
<p style="margin: 0 0 6px; font-family: var(--scr); font-size: calc(32px * var(--ss, 1)); color: #E8C27A">why we’re doing this</p><h2 class="fx" style="margin: 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(44px, 5.4vw, 80px); line-height: 0.95; color: #F1E6CF; ">No technical barrier to hiring.</h2>
<p style="margin: 26px 0 0; font-size: 19px; line-height: 1.8; color: #E6D4BC">We believe in remote work. For remote work to really work, sound has to be standardized across a lot of different spaces, so that nothing technical stands between a studio and the right actor.</p>
<p style="margin: 18px 0 0; font-size: 19px; line-height: 1.8; color: #E6D4BC">Without an objective technical specification, the goalposts can move from project to project and studio to studio, and that uncertainty makes remote actors harder to hire than they should be, including disabled actors who rely on remote work as a reasonable accommodation. A shared, measurable standard gives everyone the same target. If we’re going to have the conversation about true representation, we have to make it easy to work with remote artists.</p>
<p style="margin: 18px 0 0; font-size: 19px; line-height: 1.8; color: #E6D4BC">Our criteria meet or exceed the technical specs of large AAA studios. We punch above our weight, and your booth can too. This certification lets you, the voice actor, prove you’ve put real time and care into your space, so it sounds great in any production and there’s no barrier to hiring diverse remote talent.</p>
</div></section>


<!-- ~~ what it is + fine print ~~ -->
<section id="what" class="sec" style="position: relative; padding: 120px 52px; background: #f6ebd2; color: #1A0E0F; overflow: hidden">
<svg aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; mix-blend-mode: multiply; opacity: .06"><filter id="ppE"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="7"></feTurbulence><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 -2.2 1.6"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#ppE)"></rect></svg><svg aria-hidden="true" viewBox="0 0 1400 900" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0"><g stroke="#5C0F12" fill="none" opacity=".14"><line x1="731" y1="726" x2="731" y2="977" stroke-dasharray="26 13 6 20" stroke-width="1"></line><line x1="154" y1="24" x2="279" y2="24" stroke-dasharray="10 10 3 15" stroke-width="0.8"></line><line x1="1398" y1="56" x2="1617" y2="56" stroke-dasharray="6 13 5 20" stroke-width="0.8"></line><line x1="463" y1="111" x2="463" y2="309" stroke-dasharray="15 3 5 18" stroke-width="0.8"></line><line x1="956" y1="368" x2="956" y2="519" stroke-dasharray="15 7 5 4" stroke-width="1"></line><line x1="70" y1="430" x2="70" y2="597" stroke-dasharray="14 5 1 20" stroke-width="0.8"></line><line x1="1340" y1="474" x2="1340" y2="593" stroke-dasharray="27 6 2 20" stroke-width="0.8"></line><line x1="350" y1="277" x2="350" y2="393" stroke-dasharray="5 11 5 11" stroke-width="1"></line><line x1="14" y1="678" x2="130" y2="678" stroke-dasharray="10 9 6 4" stroke-width="0.8"></line><line x1="434" y1="68" x2="691" y2="68" stroke-dasharray="2 11 5 19" stroke-width="0.8"></line><line x1="564" y1="658" x2="815" y2="658" stroke-dasharray="14 4 2 11" stroke-width="0.8"></line><line x1="947" y1="817" x2="998" y2="817" stroke-dasharray="11 14 3 13" stroke-width="0.6"></line><line x1="226" y1="377" x2="226" y2="569" stroke-dasharray="10 12 4 18" stroke-width="0.6"></line><line x1="759" y1="489" x2="759" y2="744" stroke-dasharray="10 11 2 12" stroke-width="0.6"></line><line x1="1015" y1="438" x2="1141" y2="438" stroke-dasharray="19 8 5 17" stroke-width="0.6"></line><line x1="1354" y1="677" x2="1354" y2="767" stroke-dasharray="8 7 5 3" stroke-width="1.4"></line><line x1="75" y1="749" x2="75" y2="1001" stroke-dasharray="19 5 5 13" stroke-width="1"></line><line x1="241" y1="875" x2="327" y2="875" stroke-dasharray="16 11 1 19" stroke-width="0.6"></line><line x1="733" y1="173" x2="899" y2="173" stroke-dasharray="26 4 4 17" stroke-width="1.4"></line><line x1="1198" y1="123" x2="1359" y2="123" stroke-dasharray="11 6 2 3" stroke-width="1.4"></line><line x1="472" y1="296" x2="472" y2="347" stroke-dasharray="23 13 1 3" stroke-width="0.6"></line><line x1="660" y1="815" x2="835" y2="815" stroke-dasharray="5 14 1 17" stroke-width="0.8"></line><line x1="1214" y1="27" x2="1214" y2="155" stroke-dasharray="3 13 5 4" stroke-width="0.8"></line><line x1="1364" y1="236" x2="1483" y2="236" stroke-dasharray="20 8 4 3" stroke-width="1"></line><line x1="113" y1="675" x2="328" y2="675" stroke-dasharray="29 6 3 13" stroke-width="0.6"></line><line x1="468" y1="485" x2="561" y2="485" stroke-dasharray="11 9 1 11" stroke-width="0.8"></line><g transform="translate(154 388)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(937 437)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(224 454)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(1308 506)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(1064 125)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g></g></svg>
<div style="position: relative; z-index: 2; max-width: 1220px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 60px; align-items: center">
<div class="rv" style="flex: 1 1 520px"><p style="margin: 0 0 6px; font-family: var(--scr); font-size: calc(32px * var(--ss, 1)); color: #8E1B1B">what it is</p><h2 class="fx" style="margin: 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(40px, 4.6vw, 66px); line-height: 0.95; color: #1A0E0F; ">Every submission is heard in full.</h2><p style="margin: 22px 0 0; font-size: 18px; line-height: 1.8; color: #2E1C1E">The Iridescent Audio Award is an objective technical standard for remote voice actors. We listen to your voice and the space around it, measure it against what large studios expect, and return considered notes, never a simple pass or fail. Earn it, and anyone hiring you can see that your audio is ready for their production.</p><div style="margin-top: 26px"><p class="eyebrow" style="margin: 0; color: #8E1B1B">The fine print</p><ul style="list-style: none; margin: 10px 0 0; padding: 0; font-size: 14.5px; line-height: 1.6; color: #3A2426"><li style="padding: 8px 0; border-bottom: 1px dashed rgba(142,27,27,.22)">Application does not guarantee certification, and the award cannot be purchased.</li><li style="padding: 8px 0; border-bottom: 1px dashed rgba(142,27,27,.22)">The evaluation fee is $60. One reapplication is included; further attempts are $60.</li><li style="padding: 8px 0; border-bottom: 1px dashed rgba(142,27,27,.22)">The award does not affiliate its holder with Scary Good Studio LLC.</li><li style="padding: 8px 0; border-bottom: 1px dashed rgba(142,27,27,.22)">A change of recording space ends the award.</li></ul></div></div>
<div class="slideR sw" style="flex: 0 1 380px; padding: 34px; border-radius: 22px; background: #140D0E; color: #F1E6CF; box-shadow: 0 30px 60px -24px rgba(0,0,0,.6)">
<p class="log" style="margin: 0; color: #B9D7D0">START HERE</p>
<p style="margin: 10px 0 0; font-family: 'Thelion'; font-size: clamp(40px, 4vw, 56px); line-height: 0.95">The evaluation</p>
<div style="margin-top: 20px; display: flex; gap: 34px"><span><span class="log" style="font-size: 9.5px">LENGTH</span><span style="display: block; font-family: 'Thelion'; font-size: 36px">30 min</span></span><span><span class="log" style="font-size: 9.5px">FEE</span><span class="irid" style="display: block; font-family: 'Thelion'; font-size: 36px">$60</span></span></div>
<a class="pill solid" href="mailto:scarygoodstudio@gmail.com?subject=Iridescent%20Audio%20evaluation%20request" style="margin-top: 22px; width: 100%">Request an appointment</a>
</div>
</div></section>


<a class="pill solid hideM" href="https://scarygood.studio/#iridescent" data-jump="register" style="position: fixed; right: 26px; bottom: 26px; z-index: 40; min-height: 40px; box-shadow: 0 12px 30px -8px rgba(0,0,0,.7)">The register ↓</a>


<!-- ~~ the space, the mic, the signal ~~ -->
<section id="space" class="sec" style="position: relative; padding: 120px 52px; background: #f6ebd2; color: #1A0E0F; overflow: hidden">
<svg aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; mix-blend-mode: multiply; opacity: .06"><filter id="ppPl"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="7"></feTurbulence><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 -2.2 1.6"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#ppPl)"></rect></svg>
<div class="rv" style="position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 40px 70px; align-items: start">
<div><p style="margin: 0 0 6px; font-family: var(--scr); font-size: calc(32px * var(--ss, 1)); color: #8E1B1B">what we listen for</p><p style="margin: 8px 0 0; font-family: 'Thelion'; font-size: clamp(36px, 3.6vw, 52px); line-height: 1; color: #8E1B1B">The space, the mic, the signal.</p></div>
<div style="columns: 2 260px; column-gap: 44px; font-size: 16.5px; line-height: 1.85; color: #2E1C1E">
<p style="margin: 0 0 16px"><span style="float: left; font-family: 'Thelion'; font-size: 64px; line-height: 0.8; padding: 6px 10px 0 0; color: #8E1B1B">W</span>e start with the space itself: how quiet it is when nobody’s talking, and whether your voice comes back to you off the walls, the ceiling or that bare closet door.</p>
<p style="margin: 0 0 16px">Then the mic. A good XLR microphone matters, but where it sits matters more: its distance from you, its angle, and what’s behind it. We listen for how the mic and the space work together.</p>
<p style="margin: 0">Last, the signal: the interface, your gain staging and the connection that carries it to a live session. Clean in, clean out, every time someone presses record.</p>
</div></div></section>


<!-- ~~ one standard. 500 down / 32 up ~~ -->
<section id="standard" class="sec" style="position: relative; padding: 130px 52px; background: #120807; overflow: hidden">
<div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none; z-index: 0; background: none; opacity: 1; "><svg style="position: absolute; inset: 0; width: 100%; height: 100%; mix-blend-mode: soft-light; opacity: .16"><filter id="ngSt"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.85  0 0 0 0 0.7  0 0 0 1.6 -0.6"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#ngSt)"></rect></svg></div>
<div style="position: relative; z-index: 2; max-width: 1120px; margin: 0 auto">
<div class="rv" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px"><div><p style="margin: 0 0 6px; font-family: var(--scr); font-size: calc(32px * var(--ss, 1)); color: #B9D7D0">the standard</p><h2 class="fx" style="margin: 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(44px, 5.4vw, 80px); line-height: 0.95; color: #F1E6CF; ">Five requirements</h2></div><p class="log" style="margin: 0">MEASURED · NOT ASSUMED</p></div>
<div style="margin-top: 40px; border-top: 1px solid transparent; border-image: linear-gradient(100deg, #E8C27A, #B9D7D0 45%, #C9B6E4 70%, #E8C27A) 1"><div class="rv row" style="transition-delay: 0.0s; display: grid; grid-template-columns: 60px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 24px 12px; border-bottom: 1px solid rgba(241,230,207,.14)"><span style="font-family: 'Thelion'; font-size: 26px; color: #B9D7D0">✦</span><div><span style="display: block; font-family: 'Thelion'; font-size: clamp(30px, 3.4vw, 48px); line-height: 1">≤ −70 dB</span><span class="log" style="font-size: 10px">Average noise floor</span></div><span class="hideM"><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></span></div><div class="rv row" style="transition-delay: 0.1s; display: grid; grid-template-columns: 60px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 24px 12px; border-bottom: 1px solid rgba(241,230,207,.14)"><span style="font-family: 'Thelion'; font-size: 26px; color: #B9D7D0">✦</span><div><span style="display: block; font-family: 'Thelion'; font-size: clamp(30px, 3.4vw, 48px); line-height: 1">No reflections</span><span class="log" style="font-size: 10px">In the recording space</span></div><span class="hideM"><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></span></div><div class="rv row" style="transition-delay: 0.2s; display: grid; grid-template-columns: 60px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 24px 12px; border-bottom: 1px solid rgba(241,230,207,.14)"><span style="font-family: 'Thelion'; font-size: 26px; color: #B9D7D0">✦</span><div><span style="display: block; font-family: 'Thelion'; font-size: clamp(30px, 3.4vw, 48px); line-height: 1">XLR microphone</span><span class="log" style="font-size: 10px">Of reputable make</span></div><span class="hideM"><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></span></div><div class="rv row" style="transition-delay: 0.3s; display: grid; grid-template-columns: 60px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 24px 12px; border-bottom: 1px solid rgba(241,230,207,.14)"><span style="font-family: 'Thelion'; font-size: 26px; color: #B9D7D0">✦</span><div><span style="display: block; font-family: 'Thelion'; font-size: clamp(30px, 3.4vw, 48px); line-height: 1">XLR interface</span><span class="log" style="font-size: 10px">Of reputable make</span></div><span class="hideM"><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></span></div><div class="rv row" style="transition-delay: 0.4s; display: grid; grid-template-columns: 60px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 24px 12px; border-bottom: 1px solid rgba(241,230,207,.14)"><span style="font-family: 'Thelion'; font-size: 26px; color: #B9D7D0">✦</span><div><span style="display: block; font-family: 'Thelion'; font-size: clamp(30px, 3.4vw, 48px); line-height: 1">500 Mbps <span style="opacity: .55">↓</span> · 32 Mbps <span style="opacity: .55">↑</span></span><span class="log" style="font-size: 10px">Internet speed, download and upload, or faster</span></div><span class="hideM"><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></span></div></div>
</div></section>


<!-- ~~ THE REGISTER  <- the floating button scrolls here ~~ -->
<section id="register" class="sec" style="position: relative; padding: 130px 52px; background: #f6ebd2; color: #1A0E0F; overflow: hidden">
<svg aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; mix-blend-mode: multiply; opacity: .06"><filter id="ppRg"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="7"></feTurbulence><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 -2.2 1.6"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#ppRg)"></rect></svg><svg aria-hidden="true" viewBox="0 0 1400 900" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0"><g stroke="#5C0F12" fill="none" opacity=".14"><line x1="948" y1="706" x2="1102" y2="706" stroke-dasharray="14 7 5 12" stroke-width="0.8"></line><line x1="833" y1="97" x2="964" y2="97" stroke-dasharray="28 3 3 12" stroke-width="0.6"></line><line x1="797" y1="181" x2="797" y2="237" stroke-dasharray="19 9 4 5" stroke-width="0.6"></line><line x1="580" y1="89" x2="780" y2="89" stroke-dasharray="14 9 6 12" stroke-width="0.8"></line><line x1="1109" y1="859" x2="1200" y2="859" stroke-dasharray="25 3 2 15" stroke-width="0.8"></line><line x1="194" y1="564" x2="257" y2="564" stroke-dasharray="2 9 4 6" stroke-width="1.4"></line><line x1="1154" y1="445" x2="1289" y2="445" stroke-dasharray="7 2 2 5" stroke-width="0.6"></line><line x1="652" y1="407" x2="841" y2="407" stroke-dasharray="6 9 3 17" stroke-width="1.4"></line><line x1="410" y1="154" x2="410" y2="290" stroke-dasharray="26 2 1 9" stroke-width="1"></line><line x1="962" y1="677" x2="962" y2="739" stroke-dasharray="18 9 6 3" stroke-width="0.8"></line><line x1="611" y1="247" x2="611" y2="306" stroke-dasharray="11 9 1 9" stroke-width="1.4"></line><line x1="1230" y1="616" x2="1285" y2="616" stroke-dasharray="22 4 1 15" stroke-width="1"></line><line x1="1330" y1="836" x2="1495" y2="836" stroke-dasharray="10 5 3 19" stroke-width="1"></line><line x1="86" y1="697" x2="86" y2="881" stroke-dasharray="8 6 5 17" stroke-width="0.8"></line><line x1="1383" y1="724" x2="1600" y2="724" stroke-dasharray="24 13 6 12" stroke-width="1"></line><line x1="904" y1="512" x2="1126" y2="512" stroke-dasharray="29 5 2 4" stroke-width="1.4"></line><line x1="1194" y1="104" x2="1194" y2="274" stroke-dasharray="24 9 6 15" stroke-width="1"></line><line x1="461" y1="168" x2="461" y2="398" stroke-dasharray="25 3 6 19" stroke-width="1.4"></line><line x1="578" y1="37" x2="578" y2="156" stroke-dasharray="13 9 5 14" stroke-width="0.6"></line><line x1="414" y1="247" x2="669" y2="247" stroke-dasharray="7 4 4 20" stroke-width="0.6"></line><line x1="994" y1="463" x2="1226" y2="463" stroke-dasharray="3 13 6 7" stroke-width="1"></line><line x1="343" y1="658" x2="343" y2="881" stroke-dasharray="6 5 3 6" stroke-width="1.4"></line><line x1="180" y1="625" x2="288" y2="625" stroke-dasharray="9 7 6 6" stroke-width="0.8"></line><line x1="362" y1="312" x2="362" y2="555" stroke-dasharray="16 6 1 17" stroke-width="0.6"></line><line x1="1358" y1="553" x2="1506" y2="553" stroke-dasharray="10 9 3 17" stroke-width="0.6"></line><line x1="736" y1="24" x2="736" y2="113" stroke-dasharray="9 3 4 16" stroke-width="0.8"></line><g transform="translate(941 239)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(646 618)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(671 278)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(574 521)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g><g transform="translate(799 835)"><line x1="-9" y1="0" x2="9" y2="0"></line><line x1="0" y1="-9" x2="0" y2="9"></line></g></g></svg>
<div style="position: relative; z-index: 2; max-width: 1000px; margin: 0 auto">
<div class="rv" style="text-align: center"><p style="margin: 0 0 6px; font-family: var(--scr); font-size: calc(32px * var(--ss, 1)); color: #8E1B1B">recipients</p><h2 class="fx" style="margin: 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(44px, 5.4vw, 80px); line-height: 0.95; color: #8E1B1B; ">The Register</h2></div>
<ul style="list-style: none; margin: 44px 0 0; padding: 0; border-top: 1.5px solid #8E1B1B"><li class="rv regRow" style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 12px; border-bottom: 1px solid rgba(142,27,27,.3)"><span class="regN">Josh Portillo</span><span class="cap">28 May 2026</span></li><li class="rv regRow" style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 12px; border-bottom: 1px solid rgba(142,27,27,.3)"><span class="regN">Ty Wilkins</span><span class="cap">27 April 2026</span></li><li class="rv regRow" style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 12px; border-bottom: 1px solid rgba(142,27,27,.3)"><span class="regN">Zach Wink</span><span class="cap">16 April 2026</span></li><li class="rv regRow" style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 12px; border-bottom: 1px solid rgba(142,27,27,.3)"><span class="regN">Meredith Nudo</span><span class="cap">23 March 2026</span></li><li class="rv regRow" style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 12px; border-bottom: 1px solid rgba(142,27,27,.3)"><span class="regN">Rhiannon Moushall</span><span class="cap">6 March 2026</span></li><li class="rv regRow" style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 12px; border-bottom: 1px solid rgba(142,27,27,.3)"><span class="regN">Da’Jonte Phillips</span><span class="cap">21 January 2026</span></li></ul>
<p class="rv cap" style="margin: 24px 0 0; text-align: center; max-width: 560px; margin-left: auto; margin-right: auto">Only those named here are recognized recipients. An award applies to the recording space in which it was earned.</p>
</div></section>


<!-- ~~ questions? we've got you ~~ -->
<section id="contact" class="sec" style="position: relative; padding: 130px 36px 110px; background: #270f0e; margin-top: -12px; overflow: hidden">
<div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none; z-index: 0; background: url(@@A:bg/irid-greyfog.jpg@@) center / cover no-repeat; filter: grayscale(1); opacity: 1; "><svg style="position: absolute; inset: 0; width: 100%; height: 100%; mix-blend-mode: soft-light; opacity: .16"><filter id="ngC"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.85  0 0 0 0 0.7  0 0 0 1.6 -0.6"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#ngC)"></rect></svg></div>
<div style="position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 60px; align-items: center">
<div style="flex: 1 1 520px; min-width: 0">
<p class="rv log" style="margin: 0; display: inline-flex; align-items: center; gap: 10px; color: #E8C27A"><span style="width: 7px; height: 7px; border-radius: 50%; background: #E8C27A; box-shadow: 0 0 10px #E8C27A; animation: blink 2s ease-in-out infinite"></span>CHANNEL OPEN</p>
<h2 class="fx" style="margin: 18px 0 0; font-family: 'Thelion'; font-weight: 400; font-size: clamp(48px, 5.6vw, 88px); line-height: 0.95; text-shadow: 0 0 34px rgba(232,194,122,.3)">If you have questions, we’ve got you.</h2>
<p class="rv" style="margin: 20px 0 0; font-family: 'Thelion'; font-size: clamp(24px, 2.4vw, 32px); color: #E6D4BC">We’re happy to walk you through it.</p>
</div>
<div class="slideR sw" style="flex: 0 1 440px; min-width: 300px; overflow: hidden; padding: 34px 34px 30px; border-radius: 24px; background: linear-gradient(170deg, #2A1C1E, #140D0E 70%); border: 1px solid rgba(232,194,122,.3); box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 30px 70px -20px rgba(0,0,0,.8), 0 0 50px rgba(232,194,122,.08)">
<span aria-hidden="true" style="position: absolute; left: 14px; top: 14px; width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #CFC6BA, #4A4442)"></span><span aria-hidden="true" style="position: absolute; right: 14px; top: 14px; width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #CFC6BA, #4A4442)"></span><span aria-hidden="true" style="position: absolute; left: 14px; bottom: 14px; width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #CFC6BA, #4A4442)"></span><span aria-hidden="true" style="position: absolute; right: 14px; bottom: 14px; width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #CFC6BA, #4A4442)"></span>
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid rgba(232,194,122,.2)"><span class="log" style="font-size: 10px; color: rgba(232,194,122,.85)">DIRECT LINE</span><span style="display: flex; gap: 3px"><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.00s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.07s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.14s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.21s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.28s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.35s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.42s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: #F4D58E; animation-delay: 0.49s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.56s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.63s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.70s"></span><span class="led" style="width: 7px; height: 16px; border-radius: 1px; background: rgba(244,213,142,.22); animation-delay: 0.77s"></span></span></div>
<p style="margin: 24px 0 0; font-family: 'Thelion'; font-size: clamp(30px, 2.8vw, 38px); line-height: 1.05">Hate forms? Us too.</p>
<button type="button" class="pill solid" onClick="{{copyEmail}}" style="margin-top: 18px; width: 100%; min-height: 58px; font-size: 14px; background: #E8C27A; border-color: #E8C27A; color: #2A0A0D; box-shadow: 0 0 30px rgba(232,194,122,.4)"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"></rect><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="1.8"></path></svg>{{copyLabel}}</button>
<p class="log" style="margin: 14px 0 0; font-size: 10px; text-align: center; color: rgba(241,230,207,.55)">SKIP THE FORM · PASTE IT INTO YOUR EMAIL APP<br>WE READ EVERYTHING WE GET</p>
</div>
</div>
</section>

<footer style="max-width: 1360px; margin: 0 auto; padding: 30px 36px 44px; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; align-items: center; font-size: 11.5px; letter-spacing: 0.2em; text-transform: uppercase; color: #A89A80"><span>Scary Good Studio LLC · Est. 2024</span><span>Latino Chamber of Commerce · BBB Member</span><span style="font-family: var(--scr); font-size: calc(24px * var(--ss, 1)); letter-spacing: 0; text-transform: none; color: #D4A24C">Stay dark &amp; powerful</span></footer>
</div>`;


/* ========================================================================
   4. ENGINE  (don't touch)
   ======================================================================== */
!function(){var n,l,t,u,i,o,r,e,f,c,s,a,h,p=65536,v=1<<17,d={},y=[],w=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,_=Array.isArray;function g(n,l){for(var t in l)n[t]=l[t];return n}function m(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function b(l,t,u){var i,o,r,e={};for(r in t)"key"==r?i=t[r]:"ref"==r?o=t[r]:e[r]=t[r];if(arguments.length>2&&(e.children=arguments.length>3?n.call(arguments,2):u),"function"==typeof l&&null!=l.defaultProps)for(r in l.defaultProps)void 0===e[r]&&(e[r]=l.defaultProps[r]);return k(l,e,i,o,null)}function k(n,u,i,o,r){var e={type:n,props:u,key:i,ref:o,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,constructor:void 0,__v:null==r?++t:r,__i:-1,__u:0};return null==r&&null!=l.vnode&&l.vnode(e),e}function C(n){return n.children}function x(n,l){this.props=n,this.context=l}function S(n,l){if(null==l)return n.__?S(n.__,n.__i+1):null;for(var t;l<n.__k.length;l++)if(null!=(t=n.__k[l])&&null!=t.__e)return t.__e;return"function"==typeof n.type?S(n):null}function M(n){var l,t;if(null!=(n=n.__)&&null!=n.__c){for(n.__e=n.__c.base=null,l=0;l<n.__k.length;l++)if(null!=(t=n.__k[l])&&null!=t.__e){n.__e=n.__c.base=t.__e;break}return M(n)}}function P(n){(!n.__d&&(n.__d=!0)&&i.push(n)&&!$.__r++||o!==l.debounceRendering)&&((o=l.debounceRendering)||r)($)}function $(){var n,t,u,o,r,f,c,s;for(i.sort(e);n=i.shift();)n.__d&&(t=i.length,o=void 0,f=(r=(u=n).__v).__e,c=[],s=[],u.__P&&((o=g({},r)).__v=r.__v+1,l.vnode&&l.vnode(o),O(u.__P,o,r,u.__n,u.__P.namespaceURI,32&r.__u?[f]:null,c,null==f?S(r):f,!!(32&r.__u),s),o.__v=r.__v,o.__.__k[o.__i]=o,V(c,o,s),o.__e!=f&&M(o)),i.length>t&&i.sort(e));$.__r=0}function I(n,l,t,u,i,o,r,e,f,c,s){var a,h,v,w,_,g=u&&u.__k||y,m=l.length;for(t.__d=f,A(t,l,g),f=t.__d,a=0;a<m;a++)null!=(v=t.__k[a])&&(h=-1===v.__i?d:g[v.__i]||d,v.__i=a,O(n,v,h,i,o,r,e,f,c,s),w=v.__e,v.ref&&h.ref!=v.ref&&(h.ref&&z(h.ref,null,v),s.push(v.ref,v.__c||w,v)),null==_&&null!=w&&(_=w),v.__u&p||h.__k===v.__k?f=E(v,f,n):"function"==typeof v.type&&void 0!==v.__d?f=v.__d:w&&(f=w.nextSibling),v.__d=void 0,v.__u&=-196609);t.__d=f,t.__e=_}function A(n,l,t){var u,i,o,r,e,f=l.length,c=t.length,s=c,a=0;for(n.__k=[],u=0;u<f;u++)null!=(i=l[u])&&"boolean"!=typeof i&&"function"!=typeof i?(r=u+a,(i=n.__k[u]="string"==typeof i||"number"==typeof i||"bigint"==typeof i||i.constructor==String?k(null,i,null,null,null):_(i)?k(C,{children:i},null,null,null):void 0===i.constructor&&i.__b>0?k(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):i).__=n,i.__b=n.__b+1,o=null,-1!==(e=i.__i=F(i,t,r,s))&&(s--,(o=t[e])&&(o.__u|=v)),null==o||null===o.__v?(-1==e&&a--,"function"!=typeof i.type&&(i.__u|=p)):e!==r&&(e==r-1?a--:e==r+1?a++:(e>r?a--:a++,i.__u|=p))):i=n.__k[u]=null;if(s)for(u=0;u<c;u++)null!=(o=t[u])&&0==(o.__u&v)&&(o.__e==n.__d&&(n.__d=S(o)),N(o,o))}function E(n,l,t){var u,i;if("function"==typeof n.type){for(u=n.__k,i=0;u&&i<u.length;i++)u[i]&&(u[i].__=n,l=E(u[i],l,t));return l}n.__e!=l&&(l&&n.type&&!t.contains(l)&&(l=S(n)),t.insertBefore(n.__e,l||null),l=n.__e);do{l=l&&l.nextSibling}while(null!=l&&8===l.nodeType);return l}function F(n,l,t,u){var i=n.key,o=n.type,r=t-1,e=t+1,f=l[t];if(null===f||f&&i==f.key&&o===f.type&&0==(f.__u&v))return t;if(u>(null!=f&&0==(f.__u&v)?1:0))for(;r>=0||e<l.length;){if(r>=0){if((f=l[r])&&0==(f.__u&v)&&i==f.key&&o===f.type)return r;r--}if(e<l.length){if((f=l[e])&&0==(f.__u&v)&&i==f.key&&o===f.type)return e;e++}}return-1}function H(n,l,t){"-"===l[0]?n.setProperty(l,null==t?"":t):n[l]=null==t?"":"number"!=typeof t||w.test(l)?t:t+"px"}function L(n,l,t,u,i){var o;n:if("style"===l)if("string"==typeof t)n.style.cssText=t;else{if("string"==typeof u&&(n.style.cssText=u=""),u)for(l in u)t&&l in t||H(n.style,l,"");if(t)for(l in t)u&&t[l]===u[l]||H(n.style,l,t[l])}else if("o"===l[0]&&"n"===l[1])o=l!==(l=l.replace(/(PointerCapture)$|Capture$/i,"$1")),l=l.toLowerCase()in n||"onFocusOut"===l||"onFocusIn"===l?l.toLowerCase().slice(2):l.slice(2),n.l||(n.l={}),n.l[l+o]=t,t?u?t.t=u.t:(t.t=f,n.addEventListener(l,o?s:c,o)):n.removeEventListener(l,o?s:c,o);else{if("http://www.w3.org/2000/svg"==i)l=l.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=l&&"height"!=l&&"href"!=l&&"list"!=l&&"form"!=l&&"tabIndex"!=l&&"download"!=l&&"rowSpan"!=l&&"colSpan"!=l&&"role"!=l&&"popover"!=l&&l in n)try{n[l]=null==t?"":t;break n}catch(n){}"function"==typeof t||(null==t||!1===t&&"-"!==l[4]?n.removeAttribute(l):n.setAttribute(l,"popover"==l&&1==t?"":t))}}function T(n){return function(t){if(this.l){var u=this.l[t.type+n];if(null==t.u)t.u=f++;else if(t.u<u.t)return;return u(l.event?l.event(t):t)}}}function O(n,t,u,i,o,r,e,f,c,s){var a,h,p,v,d,y,w,m,b,k,S,M,P,$,A,E,F=t.type;if(void 0!==t.constructor)return null;128&u.__u&&(c=!!(32&u.__u),r=[f=t.__e=u.__e]),(a=l.__b)&&a(t);n:if("function"==typeof F)try{if(m=t.props,b="prototype"in F&&F.prototype.render,k=(a=F.contextType)&&i[a.__c],S=a?k?k.props.value:a.__:i,u.__c?w=(h=t.__c=u.__c).__=h.__E:(b?t.__c=h=new F(m,S):(t.__c=h=new x(m,S),h.constructor=F,h.render=R),k&&k.sub(h),h.props=m,h.state||(h.state={}),h.context=S,h.__n=i,p=h.__d=!0,h.__h=[],h._sb=[]),b&&null==h.__s&&(h.__s=h.state),b&&null!=F.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=g({},h.__s)),g(h.__s,F.getDerivedStateFromProps(m,h.__s))),v=h.props,d=h.state,h.__v=t,p)b&&null==F.getDerivedStateFromProps&&null!=h.componentWillMount&&h.componentWillMount(),b&&null!=h.componentDidMount&&h.__h.push(h.componentDidMount);else{if(b&&null==F.getDerivedStateFromProps&&m!==v&&null!=h.componentWillReceiveProps&&h.componentWillReceiveProps(m,S),!h.__e&&(null!=h.shouldComponentUpdate&&!1===h.shouldComponentUpdate(m,h.__s,S)||t.__v===u.__v)){for(t.__v!==u.__v&&(h.props=m,h.state=h.__s,h.__d=!1),t.__e=u.__e,t.__k=u.__k,t.__k.some(function(n){n&&(n.__=t)}),M=0;M<h._sb.length;M++)h.__h.push(h._sb[M]);h._sb=[],h.__h.length&&e.push(h);break n}null!=h.componentWillUpdate&&h.componentWillUpdate(m,h.__s,S),b&&null!=h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(v,d,y)})}if(h.context=S,h.props=m,h.__P=n,h.__e=!1,P=l.__r,$=0,b){for(h.state=h.__s,h.__d=!1,P&&P(t),a=h.render(h.props,h.state,h.context),A=0;A<h._sb.length;A++)h.__h.push(h._sb[A]);h._sb=[]}else do{h.__d=!1,P&&P(t),a=h.render(h.props,h.state,h.context),h.state=h.__s}while(h.__d&&++$<25);h.state=h.__s,null!=h.getChildContext&&(i=g(g({},i),h.getChildContext())),b&&!p&&null!=h.getSnapshotBeforeUpdate&&(y=h.getSnapshotBeforeUpdate(v,d)),I(n,_(E=null!=a&&a.type===C&&null==a.key?a.props.children:a)?E:[E],t,u,i,o,r,e,f,c,s),h.base=t.__e,t.__u&=-161,h.__h.length&&e.push(h),w&&(h.__E=h.__=null)}catch(n){if(t.__v=null,c||null!=r){for(t.__u|=c?160:128;f&&8===f.nodeType&&f.nextSibling;)f=f.nextSibling;r[r.indexOf(f)]=null,t.__e=f}else t.__e=u.__e,t.__k=u.__k;l.__e(n,t,u)}else null==r&&t.__v===u.__v?(t.__k=u.__k,t.__e=u.__e):t.__e=j(u.__e,t,u,i,o,r,e,c,s);(a=l.diffed)&&a(t)}function V(n,t,u){t.__d=void 0;for(var i=0;i<u.length;i++)z(u[i],u[++i],u[++i]);l.__c&&l.__c(t,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(n){n.call(t)})}catch(n){l.__e(n,t.__v)}})}function j(t,u,i,o,r,e,f,c,s){var a,h,p,v,y,w,g,b=i.props,k=u.props,C=u.type;if("svg"===C?r="http://www.w3.org/2000/svg":"math"===C?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),null!=e)for(a=0;a<e.length;a++)if((y=e[a])&&"setAttribute"in y==!!C&&(C?y.localName===C:3===y.nodeType)){t=y,e[a]=null;break}if(null==t){if(null===C)return document.createTextNode(k);t=document.createElementNS(r,C,k.is&&k),c&&(l.__m&&l.__m(u,e),c=!1),e=null}if(null===C)b===k||c&&t.data===k||(t.data=k);else{if(e=e&&n.call(t.childNodes),b=i.props||d,!c&&null!=e)for(b={},a=0;a<t.attributes.length;a++)b[(y=t.attributes[a]).name]=y.value;for(a in b)if(y=b[a],"children"==a);else if("dangerouslySetInnerHTML"==a)p=y;else if(!(a in k)){if("value"==a&&"defaultValue"in k||"checked"==a&&"defaultChecked"in k)continue;L(t,a,null,y,r)}for(a in k)y=k[a],"children"==a?v=y:"dangerouslySetInnerHTML"==a?h=y:"value"==a?w=y:"checked"==a?g=y:c&&"function"!=typeof y||b[a]===y||L(t,a,y,b[a],r);if(h)c||p&&(h.__html===p.__html||h.__html===t.innerHTML)||(t.innerHTML=h.__html),u.__k=[];else if(p&&(t.innerHTML=""),I(t,_(v)?v:[v],u,i,o,"foreignObject"===C?"http://www.w3.org/1999/xhtml":r,e,f,e?e[0]:i.__k&&S(i,0),c,s),null!=e)for(a=e.length;a--;)m(e[a]);c||(a="value","progress"===C&&null==w?t.removeAttribute("value"):void 0!==w&&(w!==t[a]||"progress"===C&&!w||"option"===C&&w!==b[a])&&L(t,a,w,b[a],r),a="checked",void 0!==g&&g!==t[a]&&L(t,a,g,b[a],r))}return t}function z(n,t,u){try{if("function"==typeof n){var i="function"==typeof n.__u;i&&n.__u(),i&&null==t||(n.__u=n(t))}else n.current=t}catch(n){l.__e(n,u)}}function N(n,t,u){var i,o;if(l.unmount&&l.unmount(n),(i=n.ref)&&(i.current&&i.current!==n.__e||z(i,null,t)),null!=(i=n.__c)){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(n){l.__e(n,t)}i.base=i.__P=null}if(i=n.__k)for(o=0;o<i.length;o++)i[o]&&N(i[o],t,u||"function"!=typeof n.type);u||m(n.__e),n.__c=n.__=n.__e=n.__d=void 0}function R(n,l,t){return this.constructor(n,t)}function q(t,u,i){var o,r,e,f;l.__&&l.__(t,u),r=(o="function"==typeof i)?null:i&&i.__k||u.__k,e=[],f=[],O(u,t=(!o&&i||u).__k=b(C,null,[t]),r||d,d,u.namespaceURI,!o&&i?[i]:r?null:u.firstChild?n.call(u.childNodes):null,e,!o&&i?i:r?r.__e:u.firstChild,o,f),V(e,t,f)}n=y.slice,l={__e:function(n,l,t,u){for(var i,o,r;l=l.__;)if((i=l.__c)&&!i.__)try{if((o=i.constructor)&&null!=o.getDerivedStateFromError&&(i.setState(o.getDerivedStateFromError(n)),r=i.__d),null!=i.componentDidCatch&&(i.componentDidCatch(n,u||{}),r=i.__d),r)return i.__E=i}catch(l){n=l}throw n}},t=0,u=function(n){return null!=n&&null==n.constructor},x.prototype.setState=function(n,l){var t;t=null!=this.__s&&this.__s!==this.state?this.__s:this.__s=g({},this.state),"function"==typeof n&&(n=n(g({},t),this.props)),n&&g(t,n),null!=n&&this.__v&&(l&&this._sb.push(l),P(this))},x.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),P(this))},x.prototype.render=C,i=[],r="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout,e=function(n,l){return n.__v.__b-l.__v.__b},$.__r=0,f=0,c=T(!1),s=T(!0),a=0,h={__proto__:null,render:q,hydrate:function n(l,t){q(l,t,n)},createElement:b,h:b,Fragment:C,createRef:function(){return{current:null}},isValidElement:u,Component:x,cloneElement:function(l,t,u){var i,o,r,e,f=g({},l.props);for(r in l.type&&l.type.defaultProps&&(e=l.type.defaultProps),t)"key"==r?i=t[r]:"ref"==r?o=t[r]:f[r]=void 0===t[r]&&void 0!==e?e[r]:t[r];return arguments.length>2&&(f.children=arguments.length>3?n.call(arguments,2):u),k(l.type,f,i||l.key,o||l.ref,null)},createContext:function(n,l){var t={__c:l="__cC"+a++,__:n,Consumer:function(n,l){return n.children(l)},Provider:function(n){var t,u;return this.getChildContext||(t=new Set,(u={})[l]=this,this.getChildContext=function(){return u},this.componentWillUnmount=function(){t=null},this.shouldComponentUpdate=function(n){this.props.value!==n.value&&t.forEach(function(n){n.__e=!0,P(n)})},this.sub=function(n){t.add(n);var l=n.componentWillUnmount;n.componentWillUnmount=function(){t&&t.delete(n),l&&l.call(n)}}),n.children}};return t.Provider.__=t.Consumer.contextType=t},toChildArray:function n(l,t){return t=t||[],null==l||"boolean"==typeof l||(_(l)?l.some(function(l){n(l,t)}):t.push(l)),t},options:l},typeof module<"u"?module.exports=h:self.preact=h}();

const SG = window.SG;
const fix = (s) => s
  .replace(/@@A:([^@]+)@@/g, (_, n) => (SG.SWAP && SG.SWAP[n]) || (SG.ASSETS || '') + n)
  .replace(/@@M:([^@]+)@@/g, (_, n) => (SG.MP3S || '') + n)
  .replace(/@@S:([a-z]+)@@/g, (_, k) => (SG.SHOP && SG.SHOP[k]) || 'https://scarygood.studio/#education');
(() => {
  const st = document.createElement('style'); st.textContent = fix(SG_CSS); document.head.appendChild(st);
  const tp = document.createElement('template'); tp.id = 'sg-tpl-iridescent'; tp.innerHTML = fix(TPL); document.body.appendChild(tp);
})();
const { h, render, Component: PC } = window.preact;
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(p, cb) { const s = typeof p === 'function' ? p(this.state) : p; this.state = Object.assign({}, this.state, s); if (this.__host) this.__host.forceUpdate(cb); else if (cb) cb(); }
}
const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
function look(expr, scope) {
  if (expr === 'true') return true; if (expr === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
  const parts = expr.split('.'); let v;
  for (let i = scope.length - 1; i >= 0; i--) { if (scope[i] && parts[0] in scope[i]) { v = scope[i][parts[0]]; break; } }
  for (let k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
  return typeof v === 'string' && v.includes('@@') ? fix(v) : v;
}
function interp(str, scope) {
  const whole = str.match(/^\{\{\s*([^}]*?)\s*\}\}$/);
  if (whole) return look(whole[1], scope);
  return str.replace(HOLE, (_, e) => { const v = look(e, scope); return v == null ? '' : String(v); });
}
function kids(node, scope) { const out = []; node.childNodes.forEach((c) => { const r = build(c, scope); if (Array.isArray(r)) out.push(...r); else if (r != null) out.push(r); }); return out; }
function build(node, scope) {
  if (node.nodeType === 3) { const s = node.nodeValue; if (!s.includes('{{')) return s; const v = interp(s, scope); return v == null || v === false ? null : String(v); }
  if (node.nodeType !== 1) return null;
  const tag = node.tagName.toLowerCase();
  if (tag === 'sc-for') { const list = interp(node.getAttribute('list'), scope) || []; const as = node.getAttribute('as'); return list.flatMap((item) => kids(node, scope.concat([{ [as]: item }]))); }
  if (tag === 'sc-if') { return interp(node.getAttribute('value'), scope) ? kids(node, scope) : null; }
  const props = {};
  for (const a of node.attributes) {
    let n = a.name; if (n.startsWith('hint-')) continue;
    let v = a.value.includes('{{') ? interp(a.value, scope) : a.value;
    if (n === 'onchange' && tag === 'input') n = 'oninput';
    if (n.startsWith('on') && typeof v !== 'function') continue;
    props[n] = v;
  }
  const isSvg = node.namespaceURI === 'http://www.w3.org/2000/svg';
  return h(isSvg ? node.tagName : tag, props, ...(tag === 'template' ? [] : kids(node, scope)));
}
// jumpy links: anything with data-jump scrolls down THIS page. address bar stays put.
// (this is the one that makes the floating "The register" button work)
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('#sg-iridescent a[data-jump]'); if (!a) return;
  const id = a.dataset.jump; if (!id) return;
  e.preventDefault(); e.stopPropagation();
  if (id === 'top') {
    const sm = { top: 0, behavior: 'smooth' };
    window.scrollTo(sm); if (document.scrollingElement) document.scrollingElement.scrollTo(sm);
    return;
  }
  const el = document.getElementById('sg-iridescent').querySelector('#' + CSS.escape(id));
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}, true);
window.__sgBoot_iridescent = (Component) => {
  const tpl = document.getElementById('sg-tpl-iridescent').content;
  const root = document.getElementById('sg-iridescent');
  class Host extends PC {
    constructor(p) { super(p); this.logic = new Component({"scriptFont": "Les Romantic"}); this.logic.__host = this; }
    componentDidMount() { this.logic.componentDidMount && this.logic.componentDidMount(); }
    componentDidUpdate() { this.logic.componentDidUpdate && this.logic.componentDidUpdate(); }
    componentWillUnmount() { this.logic.componentWillUnmount && this.logic.componentWillUnmount(); }
    render() { return h('div', null, ...kids(tpl, [this.logic.renderVals()])); }
  }
  // carrd hides the sections i'm not on. only wake up when mine is showing
  let awake = false;
  const peek = () => {
    const vis = root.getClientRects().length > 0;
    if (vis && !awake) { awake = true; render(h(Host), root); }
    else if (!vis && awake) { awake = false; render(null, root); root.innerHTML = ''; }
  };
  setInterval(peek, 250); peek();
};


/* ========================================================================
   5. MY CONTENT  (the page brain)
   change stuff in quotes. keep the commas + brackets.
   page goes blank after an edit? undo. it's always a missing comma.
   ======================================================================== */
class Component extends DCLogic {
  constructor(p) { super(p); this.state = Object.assign({ menu: true }, {}); this.setRoot = (el) => { if (el && !el.__sgType) { el.__sgType = true; 
    // the fake terminal lines that type out in the corner. add your own, keep em SHOUTY
    const L = ["CASTING ONLINE", "DIRECTION ONLINE", "BOOTH A ARMED", "MIX BUS NOMINAL", "ANALOG WARMTH 100%", "NO SYNTHETIC MATERIAL DETECTED", "CREW OF TWO", "SIGNAL LOCKED", "STUDIO DOG ON DUTY", "TAPE ROLLING"]; const box = el.querySelector('.typeout'); if (box && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { let i = 0; const pair = () => { const n = Math.random() < .5 ? 1 : 2; const out = []; for (let k = 0; k < n; k++) out.push('> ' + L[(i++) % L.length]); return out; }; const run = () => { if (!document.body.contains(box)) return; const lines = pair(); box.textContent = ''; let li = 0, ci = 0; const tick = () => { if (li >= lines.length) { setTimeout(run, 3200); return; } ci++; box.innerHTML = lines.slice(0, li).concat([lines[li].slice(0, ci) + '<span style="opacity:.8">█</span>']).join('<br>'); if (ci >= lines[li].length) { li++; ci = 0; setTimeout(tick, 420); } else setTimeout(tick, 38 + Math.random() * 50); }; tick(); }; setTimeout(run, 1600); } } if (el && !el.__sgJump) { el.__sgJump = true; el.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[data-jump]'); if (!a) return; e.preventDefault(); const t = el.querySelector('#' + CSS.escape(a.getAttribute('data-jump'))); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); } this.root = el; }; }
  componentDidMount() {
    const root = this.root; if (!root) return;
    let reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!reduce) {
      root.classList.add('io');
      this.reveal = () => { const vh = window.innerHeight; root.querySelectorAll('.sec:not(.in)').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < vh * 0.88 && r.bottom > 0) el.classList.add('in'); }); root.querySelectorAll('.rv:not(.in), .wipe:not(.in), .draw:not(.in), .slideL:not(.in), .slideR:not(.in), h2.fx:not(.in), .pop:not(.in), .strip:not(.in), .bars:not(.in)').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add('in'); }); };
      this.reveal(); this.wt = setTimeout(this.reveal, 400);
    }
    this.onS = () => { if (this.rq) return; this.rq = requestAnimationFrame(() => { this.rq = 0; if (this.reveal) this.reveal(); const mid = window.innerHeight * 0.45; let cur = null; root.querySelectorAll('section[id]').forEach((sx) => { const r = sx.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = sx.id; }); if (cur) root.querySelectorAll('.rail a[data-jump]').forEach((a) => a.classList.toggle('on', a.getAttribute('data-jump') === cur)); }); };
    document.addEventListener('scroll', this.onS, { passive: true, capture: true }); window.addEventListener('resize', this.onS);
  }
  componentDidUpdate() { if (this.reveal) this.reveal(); }
  componentWillUnmount() { clearTimeout(this.wt); clearTimeout(this.t); document.removeEventListener('scroll', this.onS, { capture: true }); window.removeEventListener('resize', this.onS); }
  renderVals() {
    const s = this.state;
    const base = {
      setRoot: this.setRoot,
      scrFam: ({ 'Rotten Arch': "'RottenArch'", 'Samantha': "'Samantha'", 'Casual Human': "'CasualHuman'", 'Casual Human Bold': "'CasualHumanBold'", 'Les Romantic': "'LesRomantic'", 'Godrig': "'Godrig'", 'Anastacia (bigger)': "'AnaTwo'" })[this.props.scriptFont || 'Les Romantic'] || "'LesRomantic'",
      scrScale: ({ 'Rotten Arch': 1.0, 'Samantha': 0.95, 'Casual Human': 0.8, 'Casual Human Bold': 0.8, 'Les Romantic': 1.15, 'Godrig': 1.15, 'Anastacia (bigger)': 1.3 })[this.props.scriptFont || 'Les Romantic'] || 1.15,
      menuOpen: !!s.menu, subCls: s.menu ? 'sub open' : 'sub', navCls: s.menu ? 'tight' : '', ocCls: s.menu ? 'hid' : '', menuRot: s.menu ? '180deg' : '0deg',
      toggleMenu: () => this.setState({ menu: !this.state.menu }),
      copyLabel: s.copied ? 'Copied!' : 'Copy our email',
      // copy-email button. no forms, we hate forms
      copyEmail: () => { try { navigator.clipboard.writeText('scarygoodstudio@gmail.com'); } catch (e) {} this.setState({ copied: true }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ copied: false }), 2200); }
    };
    const page = (() => { return {}; })();
    return Object.assign(base, page);
  }
}

window.__sgBoot_iridescent(Component);


/* ========================================================================
   6. LINK JANITOR
   - page links stay full addresses: https://scarygood.studio/#services etc (home = https://scarygood.studio/)
   - a link to a spot on ANOTHER page:  #services#tiers  -> works
   - deep link from anywhere:  https://scarygood.studio/?go=tiers#services
   ======================================================================== */
(function () {
  const SITE = 'https://scarygood.studio/', KEY = 'iridescent';
  const PAGES = ["home", "services", "about", "demos", "education", "iridescent"];
  const url = (k) => (k === 'home' ? SITE : SITE + '#' + k);
  const me = url(KEY);
  const tidy = (root) => {
    root.querySelectorAll('a[href]').forEach((a) => {
      let h = a.getAttribute('href');
      if (a.dataset.sgOk === h) return;
      let hash = null;
      if (h === '' || h.charAt(0) === '#') hash = h.slice(1);
      else if (h.indexOf(SITE + '#') === 0) hash = h.slice(SITE.length + 1);
      else if (h === 'https://scarygood.studio' || h === 'https://www.scarygood.studio/' || h === 'https://www.scarygood.studio') h = SITE;
      if (hash !== null) {
        if (hash === '' || hash === 'home') h = SITE;
        else if (PAGES.indexOf(hash) > -1) h = url(hash);
        else if (hash.indexOf('#') > -1) { const pr = hash.split('#'); h = url(pr[0]); a.dataset.go = pr[1]; }
        else { a.dataset.jump = hash; h = me; }
      }
      if (h !== a.getAttribute('href')) a.setAttribute('href', h);
      a.dataset.sgOk = h;
    });
  };
  if (!window.__sgGoUsed) { window.__sgGoUsed = true; const q = new URLSearchParams(location.search).get('go'); if (q) window.__sgGo = q; }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('#sg-' + KEY + ' a[data-go]'); if (a) window.__sgGo = a.dataset.go;
  }, true);
  const goTo = (root) => {
    const id = window.__sgGo; if (!id || !root.getClientRects().length) return;
    const el = root.querySelector('#' + CSS.escape(id)); if (!el) return;
    window.__sgGo = null; setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 450);
  };
  const start = () => {
    const seo = document.getElementById('sg-' + KEY + '-seo'); if (seo) seo.remove();
    const root = document.getElementById('sg-' + KEY); if (!root) return setTimeout(start, 200);
    setInterval(() => goTo(root), 250);
    tidy(root);
    new MutationObserver(() => tidy(root)).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  };
  start();
})();

})();
