#!/usr/bin/env python3
# scary good -> carrd. turns the 6 canvas pages into pages/<key>.js + carrd loaders
# run:  python3 tools/export.py      (writes into ./site)
# - Mel
import re, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.dirname(HERE)
SRC = '/home/claude/sg2/project'
OUT = os.path.join(KIT, 'site')
NAMES = json.load(open(os.path.join(KIT, 'names.json')))   # blob id -> images/whatever.jpg
PREACT = open(os.path.join(HERE, 'preact.min.js')).read().strip()

SITE = 'https://scarygood.studio/'
ASSETS = 'https://scarygoodstudio.github.io/scarygood/'   # change in ONE place if the repo moves (+ the loaders)
OLD_MP3 = 'https://melissamedinavo.github.io/scarygood/'

# canvas file, key (= carrd section name), shouty name
PAGES = [
    ('Starlit',    'home',       'HOME'),
    ('Services',   'services',   'SERVICES'),
    ('About',      'about',      'ABOUT'),
    ('Demos',      'demos',      'DEMOS'),
    ('Classes',    'education',  'EDUCATION'),
    ('Iridescent', 'iridescent', 'IRIDESCENT AUDIO'),
]
KEYS = [p[1] for p in PAGES]

# little notes that go above each section in THE PAGE. on purpose not all the same shape
NOTES = {
 'home': {'top': 'HERO. big title, the video loop, the typing readout',
          'what': 'what we do (the 3 cards)',
          'work': 'hear our work :: player + the project list. list lives in MY CONTENT (const P)',
          'why': 'why us / you dont have to live in a big city',
          'contact': 'contact box. copy-email button, no form'},
 'services': {'top': 'hero - "the cure for stock sound syndrome"',
              'how': 'how we work',
              'projects': 'credits wall (covers)',
              'box': 'the box / what you get',
              'sound': 'Music & Score, Audio Design & Direction  (green bg)',
              'spectrum': 'the spectrum. blips -> full VO. red console dots. VHS video bg',
              'tiers': 'tiers + tips next to the headline',
              'remote': 'whatever your budget / hiring remote actors (2 cards)',
              'who': 'who are you again? creative collaborators',
              'contact': 'contact'},
 'about': {'top': 'hero + GDC pic', 'crew': 'who we are. me + randy',
           'zooka': 'ZOOKA. chief of eyebrows. arch nemesis: Chingón the Squirrel',
           'diff': 'scary different', 'contact': 'contact (magenta)'},
 'demos': {'top': 'hero. secret weapon line + price', 'types': 'demo types',
           'listen': 'NOW PLAYING. the 22 demos. list is in MY CONTENT',
           'audio': 'start with your sound (standalone OR included)',
           'ready': 'ready?', 'faq': 'da faq', 'coaches': 'coaches', 'contact': 'work with us (red4)'},
 'education': {'top': 'hero, yellow. short on purpose', 'randy': "randy's stuff (sfx pack, album, lessons)",
               'coaching': 'learn voice acting with me. VHS bg', 'contact': "contact. that's the perfect amount."},
 'iridescent': {'top': 'hero. wreath, oscars vibes', 'helps': 'who it helps (VHS)',
                'why-irid': 'why we do this. diplomatic goalposts', 'what': 'what it is + fine print',
                'space': 'the space, the mic, the signal', 'standard': 'one standard. 500 down / 32 up',
                'register': 'THE REGISTER  <- the floating button scrolls here', 'contact': "questions? we've got you"},
}

# ---------- css scoper: every page gets its own fence (#sg-home ...) so they dont fight in carrd ----------
def split_sel(s):
    out, depth, cur = [], 0, ''
    for ch in s:
        if ch in '([': depth += 1
        elif ch in ')]': depth -= 1
        if ch == ',' and depth == 0: out.append(cur); cur = ''
        else: cur += ch
    out.append(cur)
    return [x.strip() for x in out if x.strip()]

def pre_one(sel, fence):
    if sel in ('html', 'body', ':root', 'html,body'): return fence
    sel = re.sub(r'^(html|body|:root)\s+', '', sel)
    return fence + ' ' + sel

def scope(css, fence):
    out, i, n = [], 0, len(css)
    while i < n:
        if css.startswith('/*', i):
            j = css.find('*/', i) + 2; out.append(css[i:j]); i = j; continue
        if css[i].isspace(): out.append(css[i]); i += 1; continue
        b = css.find('{', i)
        if b < 0: out.append(css[i:]); break
        head = css[i:b].strip()
        # find matching }
        d, k = 0, b
        while k < n:
            if css[k] == '{': d += 1
            elif css[k] == '}':
                d -= 1
                if d == 0: break
            k += 1
        inner = css[b + 1:k]
        if head.startswith('@media') or head.startswith('@supports'):
            out.append(head + '{' + scope(inner, fence) + '}')
        elif head.startswith('@'):
            out.append(head + '{' + inner + '}')       # keyframes / font-face, leave alone
        else:
            out.append(','.join(pre_one(s, fence) for s in split_sel(head)) + '{' + inner + '}')
        i = k + 1
    return ''.join(out)

def tok(path): return '@@A:' + path + '@@'

def convert(file, key, nice):
    t = open(f'{SRC}/{file}.dc.html').read()
    t = re.sub(r'/_blob/([0-9a-f]{32})', lambda m: tok(NAMES[m.group(1)]), t)
    t = t.replace(OLD_MP3, '@@M:')   # mp3s still live in my personal github for now
    t = re.sub(r"@@M:([^\"'@]+?\.mp3)", lambda m: '@@M:' + m.group(1) + '@@', t)
    # the two old wix shop links -> settings so i can swap them
    t = t.replace('https://www.scarygood.studio/product-page/hyper-stylized-quick-save', '@@S:sfxpack@@')
    t = t.replace('https://www.scarygood.studio/product-page/the-wondering-wand', '@@S:album@@')

    css = t[t.index('<style>') + 7:t.index('</style>')]
    body = t[t.index('</helmet>') + 9:t.index('</x-dc>')].strip()
    sm = re.search(r"<script type=\"text/x-dc\"[^>]*data-props='([^']*)'[^>]*>(.*?)</script>", t, re.S)
    props = {k: v.get('default') for k, v in json.loads(sm.group(1)).items() if not k.startswith('$')}
    script = sm.group(2).strip()

    fence = '#sg-' + key
    css = scope(css.strip(), fence)
    pre = f'''/* FULL WIDTH: bust out of carrd's skinny center column, edge to edge */
{fence}{{width:100vw !important;max-width:100vw !important;position:relative !important;left:50% !important;margin-left:-50vw !important;margin-right:0 !important}}
html,body{{overflow-x:hidden}}
/* big monitors: zoom up a little so it isn't a skinny strip */
@media (min-width:1700px){{{fence} > div{{zoom:1.1}}}}
@media (min-width:2100px){{{fence} > div{{zoom:1.3}}}}
@media (min-width:2600px){{{fence} > div{{zoom:1.55}}}}
/* NO INNER SCROLL BOX. in the canvas the page scrolled in a 100vh box. here the browser scrolls */
{fence} .sgN{{height:auto !important;min-height:100vh;overflow:visible !important;overflow-x:clip !important;overscroll-behavior:auto !important}}
'''
    post = f'''

/* ---- carrd fixes ---- */
{fence}{{all:initial;display:block;position:relative;width:100%;min-height:100vh;background:#0B0707;-webkit-font-smoothing:antialiased;text-align:left}}
{fence} *{{box-sizing:border-box}}'''
    css = pre + '\n' + css + post

    # home page parallax used the box's scrollTop. now it's the window
    script = script.replace(
        "const vh = root.clientHeight || window.innerHeight || 900;\n        const sy = root.scrollTop || 0; const total = Math.max(1, root.scrollHeight - vh);",
        "const vh = window.innerHeight || 900; // was the canvas box, now the real window\n        const sy = Math.max(0, -root.getBoundingClientRect().top); const total = Math.max(1, root.scrollHeight - vh);")

    # sticky notes in the brain. first match only. shapes vary on purpose, it's my code
    JS = [
        ('const L = ["CASTING ONLINE"', '// the fake terminal lines that type out in the corner. add your own, keep em SHOUTY'),
        ('const P = [{"t":', '// HEAR OUR WORK list. t = title, id = youtube id (the bit after v=), img = cover, r = what we did'),
        ('const DL = [[', '/* DEMO LIST -> [name, type, length, mp3 link]\n   new demo? copy a line, swap it. 22 of 22 hooked up as of dec 23 */'),
        ('const SPEC = [{', '// the spectrum stops (blips -> full VO). yt = youtube id'),
        ("copyEmail: () =>", '// copy-email button. no forms, we hate forms\n      '),
        ('const LOG = [', '// boot log on the hero'),
    ]
    for mk, note in JS:
        if mk in script:
            pad = '\n    ' if not note.startswith('// copy') else ''
            script = script.replace(mk, (pad + note + '\n    ' if pad else note) + mk, 1)

    # notes above sections
    for sid, note in NOTES.get(key, {}).items():
        body = body.replace(f'<section id="{sid}"', f'\n\n<!-- ~~ {note} ~~ -->\n<section id="{sid}"', 1)
    body = re.sub(r'\n{4,}', '\n\n\n', body)

    bt = '`'
    esc = lambda s: s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')

    return f'''/*
========================================================================
  SCARYGOOD.STUDIO  ·  {nice}  ·  one carrd embed = the whole page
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
    - anything that looks like {{{{this}}}} comes from MY CONTENT. edit there.
    - @@A:bg/thing.jpg@@ = a file in my github repo. dont rename files
      on github without changing the name here too.
    - no em dashes. ever. i will know.

  WHERE IT LIVES
    github: scarygood/pages/{key}.js   <- edit THIS, commit, wait ~2 min,
    refresh. carrd only has a tiny loader in the "{key}" section.

  JUMP LINKS (the anchors)
    on this page:     any <a data-jump="register"> scrolls to id="register"
    from anywhere:    {SITE}?go=register#{key}
                      (opens this page, then scrolls to that spot)
    whole page:       {SITE}{'' if key == 'home' else '#' + key}
========================================================================
*/

(function () {{
if (window.__sg_{key}_loaded) return; window.__sg_{key}_loaded = true;


/* ========================================================================
   1. SETTINGS
   ASSETS = my github pages folder (ends with a slash!!)
   SWAP   = one file lives somewhere else? 'bg/thing.jpg': 'https://...'
   SHOP   = randy's sfx pack + album links (the old wix shop pages die
            when the domain moves to carrd, so put the new links here)
   ======================================================================== */
window.SG = window.SG || {{
  ASSETS: '{ASSETS}',
  MP3S:   'https://melissamedinavo.github.io/scarygood/',   // demos still live here. when i move them, change this one line (x6 files)
  SWAP: {{
    // 'pics/randy.jpg': 'https://somewhere.else/randy.jpg'
  }},
  SHOP: {{
    sfxpack: 'https://www.scarygood.studio/product-page/hyper-stylized-quick-save', // TODO new link
    album:   'https://www.scarygood.studio/product-page/the-wondering-wand'         // TODO new link
  }}
}};


/* ========================================================================
   2. STYLES   (fenced to #sg-{key} so 6 pages can live in one carrd site)
   ======================================================================== */
const SG_CSS = {bt}{esc(css)}{bt};


/* ========================================================================
   3. THE PAGE
   {{{{double braces}}}} get filled in from MY CONTENT
   ======================================================================== */
const TPL = {bt}{esc(body)}{bt};


/* ========================================================================
   4. ENGINE  (don't touch)
   ======================================================================== */
{PREACT}

const SG = window.SG;
const fix = (s) => s
  .replace(/@@A:([^@]+)@@/g, (_, n) => (SG.SWAP && SG.SWAP[n]) || (SG.ASSETS || '') + n)
  .replace(/@@M:([^@]+)@@/g, (_, n) => (SG.MP3S || '') + n)
  .replace(/@@S:([a-z]+)@@/g, (_, k) => (SG.SHOP && SG.SHOP[k]) || '{SITE}#education');
(() => {{
  const st = document.createElement('style'); st.textContent = fix(SG_CSS); document.head.appendChild(st);
  const tp = document.createElement('template'); tp.id = 'sg-tpl-{key}'; tp.innerHTML = fix(TPL); document.body.appendChild(tp);
}})();
const {{ h, render, Component: PC }} = window.preact;
class DCLogic {{
  constructor(props) {{ this.props = props || {{}}; this.state = {{}}; }}
  setState(p, cb) {{ const s = typeof p === 'function' ? p(this.state) : p; this.state = Object.assign({{}}, this.state, s); if (this.__host) this.__host.forceUpdate(cb); else if (cb) cb(); }}
}}
const HOLE = /\\{{\\{{\\s*([^}}]*?)\\s*\\}}\\}}/g;
function look(expr, scope) {{
  if (expr === 'true') return true; if (expr === 'false') return false;
  if (/^-?\\d+(\\.\\d+)?$/.test(expr)) return Number(expr);
  const parts = expr.split('.'); let v;
  for (let i = scope.length - 1; i >= 0; i--) {{ if (scope[i] && parts[0] in scope[i]) {{ v = scope[i][parts[0]]; break; }} }}
  for (let k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
  return typeof v === 'string' && v.includes('@@') ? fix(v) : v;
}}
function interp(str, scope) {{
  const whole = str.match(/^\\{{\\{{\\s*([^}}]*?)\\s*\\}}\\}}$/);
  if (whole) return look(whole[1], scope);
  return str.replace(HOLE, (_, e) => {{ const v = look(e, scope); return v == null ? '' : String(v); }});
}}
function kids(node, scope) {{ const out = []; node.childNodes.forEach((c) => {{ const r = build(c, scope); if (Array.isArray(r)) out.push(...r); else if (r != null) out.push(r); }}); return out; }}
function build(node, scope) {{
  if (node.nodeType === 3) {{ const s = node.nodeValue; if (!s.includes('{{{{')) return s; const v = interp(s, scope); return v == null || v === false ? null : String(v); }}
  if (node.nodeType !== 1) return null;
  const tag = node.tagName.toLowerCase();
  if (tag === 'sc-for') {{ const list = interp(node.getAttribute('list'), scope) || []; const as = node.getAttribute('as'); return list.flatMap((item) => kids(node, scope.concat([{{ [as]: item }}]))); }}
  if (tag === 'sc-if') {{ return interp(node.getAttribute('value'), scope) ? kids(node, scope) : null; }}
  const props = {{}};
  for (const a of node.attributes) {{
    let n = a.name; if (n.startsWith('hint-')) continue;
    let v = a.value.includes('{{{{') ? interp(a.value, scope) : a.value;
    if (n === 'onchange' && tag === 'input') n = 'oninput';
    if (n.startsWith('on') && typeof v !== 'function') continue;
    props[n] = v;
  }}
  const isSvg = node.namespaceURI === 'http://www.w3.org/2000/svg';
  return h(isSvg ? node.tagName : tag, props, ...(tag === 'template' ? [] : kids(node, scope)));
}}
// jumpy links: anything with data-jump scrolls down THIS page. address bar stays put.
// (this is the one that makes the floating "The register" button work)
document.addEventListener('click', (e) => {{
  const a = e.target.closest && e.target.closest('#sg-{key} a[data-jump]'); if (!a) return;
  const id = a.dataset.jump; if (!id) return;
  e.preventDefault(); e.stopPropagation();
  if (id === 'top') {{
    const sm = {{ top: 0, behavior: 'smooth' }};
    window.scrollTo(sm); if (document.scrollingElement) document.scrollingElement.scrollTo(sm);
    return;
  }}
  const el = document.getElementById('sg-{key}').querySelector('#' + CSS.escape(id));
  if (el) el.scrollIntoView({{ behavior: 'smooth', block: 'start' }});
}}, true);
window.__sgBoot_{key} = (Component) => {{
  const tpl = document.getElementById('sg-tpl-{key}').content;
  const root = document.getElementById('sg-{key}');
  class Host extends PC {{
    constructor(p) {{ super(p); this.logic = new Component({json.dumps(props)}); this.logic.__host = this; }}
    componentDidMount() {{ this.logic.componentDidMount && this.logic.componentDidMount(); }}
    componentDidUpdate() {{ this.logic.componentDidUpdate && this.logic.componentDidUpdate(); }}
    componentWillUnmount() {{ this.logic.componentWillUnmount && this.logic.componentWillUnmount(); }}
    render() {{ return h('div', null, ...kids(tpl, [this.logic.renderVals()])); }}
  }}
  // carrd hides the sections i'm not on. only wake up when mine is showing
  let awake = false;
  const peek = () => {{
    const vis = root.getClientRects().length > 0;
    if (vis && !awake) {{ awake = true; render(h(Host), root); }}
    else if (!vis && awake) {{ awake = false; render(null, root); root.innerHTML = ''; }}
  }};
  setInterval(peek, 250); peek();
}};


/* ========================================================================
   5. MY CONTENT  (the page brain)
   change stuff in quotes. keep the commas + brackets.
   page goes blank after an edit? undo. it's always a missing comma.
   ======================================================================== */
{script}

window.__sgBoot_{key}(Component);


/* ========================================================================
   6. LINK JANITOR
   - page links stay full addresses: {SITE}#services etc (home = {SITE})
   - a link to a spot on ANOTHER page:  #services#tiers  -> works
   - deep link from anywhere:  {SITE}?go=tiers#services
   ======================================================================== */
(function () {{
  const SITE = '{SITE}', KEY = '{key}';
  const PAGES = {json.dumps(KEYS)};
  const url = (k) => (k === 'home' ? SITE : SITE + '#' + k);
  const me = url(KEY);
  const tidy = (root) => {{
    root.querySelectorAll('a[href]').forEach((a) => {{
      let h = a.getAttribute('href');
      if (a.dataset.sgOk === h) return;
      let hash = null;
      if (h === '' || h.charAt(0) === '#') hash = h.slice(1);
      else if (h.indexOf(SITE + '#') === 0) hash = h.slice(SITE.length + 1);
      else if (h === 'https://scarygood.studio' || h === 'https://www.scarygood.studio/' || h === 'https://www.scarygood.studio') h = SITE;
      if (hash !== null) {{
        if (hash === '' || hash === 'home') h = SITE;
        else if (PAGES.indexOf(hash) > -1) h = url(hash);
        else if (hash.indexOf('#') > -1) {{ const pr = hash.split('#'); h = url(pr[0]); a.dataset.go = pr[1]; }}
        else {{ a.dataset.jump = hash; h = me; }}
      }}
      if (h !== a.getAttribute('href')) a.setAttribute('href', h);
      a.dataset.sgOk = h;
    }});
  }};
  if (!window.__sgGoUsed) {{ window.__sgGoUsed = true; const q = new URLSearchParams(location.search).get('go'); if (q) window.__sgGo = q; }}
  document.addEventListener('click', (e) => {{
    const a = e.target.closest && e.target.closest('#sg-' + KEY + ' a[data-go]'); if (a) window.__sgGo = a.dataset.go;
  }}, true);
  const goTo = (root) => {{
    const id = window.__sgGo; if (!id || !root.getClientRects().length) return;
    const el = root.querySelector('#' + CSS.escape(id)); if (!el) return;
    window.__sgGo = null; setTimeout(() => el.scrollIntoView({{ behavior: 'smooth', block: 'start' }}), 450);
  }};
  const start = () => {{
    const seo = document.getElementById('sg-' + KEY + '-seo'); if (seo) seo.remove();
    const root = document.getElementById('sg-' + KEY); if (!root) return setTimeout(start, 200);
    setInterval(() => goTo(root), 250);
    tidy(root);
    new MutationObserver(() => tidy(root)).observe(root, {{ childList: true, subtree: true, attributes: true, attributeFilter: ['href'] }});
  }};
  start();
}})();

}})();
'''


SEO = {
 'home': ('Scary Good Studio: human-made audio for games, animation and film',
          'Scary Good Studio is a two-person audio post-production studio run by Randy Greer and Melissa Medína. We handle voice casting, voice direction, voice acting, sound design, music and score, mixing and mastering for games, animation and film, with celebrity talent on call and no synthetic voices.'),
 'services': ('Services: voice casting, direction, sound design, music and score',
              'From blips and gibberish to fully voiced casts, Scary Good Studio builds the audio your project needs: casting, voice direction, sound design, music and score, mixing and mastering. Teams sized to fit any budget, with remote actors in 20+ countries.'),
 'about': ('About Scary Good Studio: Randy Greer and Melissa Medína',
           'Scary Good Studio is Randy Greer (sound designer, composer, audio engineer) and Melissa Medína (voice actor and voice director), plus Zooka, the studio dog. Creative collaborators first.'),
 'demos': ('Voice acting demo production by Scary Good Studio',
           'Custom voice demos for commercial, animation and video game actors. Custom-written scripts, directed sessions, full mix and master. Agents and casting directors call us their secret weapon.'),
 'education': ('Learn voice acting with Melissa Medína',
               'Voice acting coaching with Melissa Medína, plus singing and guitar lessons, sound design packs and music from Randy Greer.'),
 'iridescent': ('Iridescent Audio: a home studio standard for remote voice actors',
                'Iridescent Audio evaluates remote voice actors\' home studios: the space, the mic and the signal, against one clear standard. Register your studio for an evaluation.'),
}

def loader(key, nice):
    title, blurb = SEO[key]
    nav = ' · '.join(f'<a href="{SITE if k == "home" else SITE + "#" + k}">{n.title() if k != "iridescent" else "Iridescent Audio"}</a>' for _, k, n in PAGES)
    return f'''<!-- {nice} page. the real code is on github: scarygood/pages/{key}.js
     edit it THERE. this just loads the newest copy (cache busts every minute).
     the little text in sg-{key}-seo is for google + AI search. it vanishes once the page loads. -->
<div id="sg-{key}-seo" style="max-width:860px;margin:40px auto;padding:0 24px;color:#cfc8bf;font:15px/1.6 Georgia,serif;text-align:left"><h1>{title}</h1>
<p>{blurb}</p>
<p>{nav}</p></div>
<div id="sg-{key}"></div>
<script>(function(){{var s=document.createElement('script');s.src='{ASSETS}pages/{key}.js?v='+Math.floor(Date.now()/60000);document.body.appendChild(s);}})();</script>
'''

os.makedirs(f'{OUT}/pages', exist_ok=True); os.makedirs(f'{OUT}/carrd-embeds', exist_ok=True)
for file, key, nice in PAGES:
    open(f'{OUT}/pages/{key}.js', 'w').write(convert(file, key, nice))
    open(f'{OUT}/carrd-embeds/{key}.txt', 'w').write(loader(key, nice))
    print('ok', key)

# ---------- the ONE embed version: one carrd section, one embed, it swaps pages itself ----------
def one_embed():
    roots = '\n'.join(f'<div id="sg-{k}" class="sgPage" style="display:none"></div>' for _, k, _ in PAGES)
    seo = '\n'.join(f'<h2>{SEO[k][0]}</h2>\n<p>{SEO[k][1]}</p>' for _, k, _ in PAGES)
    nav = ' · '.join(f'<a href="{SITE if k == "home" else SITE + "#" + k}">{"Iridescent Audio" if k == "iridescent" else n.title()}</a>' for _, k, n in PAGES)
    return f'''<!-- SCARY GOOD · the whole site in ONE embed
     carrd setup: one section (the default one), one Embed (Code, Inline), paste ALL of this. that's it.
     how it works: the address decides which page shows.
       scarygood.studio            -> home
       scarygood.studio/#services  -> services   (same for #about #demos #education #iridescent)
       scarygood.studio/?go=register#iridescent -> iridescent, scrolled to the register
     the real code for each page is on github: scarygood/pages/<page>.js  (edit there, not here)
     the seo text below is for google + AI search, it hides itself once a page loads. -->
<div id="sg-seo" style="max-width:860px;margin:40px auto;padding:0 24px;color:#cfc8bf;font:15px/1.6 Georgia,serif;text-align:left">
<h1>Scary Good Studio</h1>
{seo}
<p>{nav}</p></div>
{roots}
<script>(function(){{
  // traffic cop: shows the page that matches the #thing in the address, hides the rest
  var PAGES={json.dumps(KEYS)}, BASE='{ASSETS}pages/';
  function which(){{var h=(location.hash||'').replace('#','').split('#')[0];return PAGES.indexOf(h)>-1?h:'home';}}
  var last=null;
  function swap(){{
    var k=which();
    PAGES.forEach(function(p){{var el=document.getElementById('sg-'+p);if(el)el.style.display=(p===k)?'block':'none';}});
    if(last!==null&&last!==k){{window.scrollTo(0,0);}}
    last=k;
    var seo=document.getElementById('sg-seo');if(seo)seo.style.display='none';
  }}
  window.addEventListener('hashchange',swap);
  // carrd likes to grab #links for its own sections. we have none, so we catch page links first
  window.addEventListener('click',function(e){{
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.dataset.jump)return;
    var h=a.getAttribute('href')||'',m=h.match(/^(?:https?:\\/\\/(?:www\\.)?scarygood\\.studio)?\\/?(\\?[^#]*)?#?([a-z-]*)(?:#([\\w-]+))?$/);
    if(!m||(h.indexOf('scarygood.studio')<0&&h.charAt(0)!=='#'))return;
    var k=m[2]||'home';if(PAGES.indexOf(k)<0)return;
    e.preventDefault();e.stopPropagation();
    if(m[3])window.__sgGo=m[3];
    history.pushState(null,'',k==='home'?location.pathname:'#'+k);swap();
  }},true);
  window.addEventListener('popstate',swap);
  swap();
  // load all 6 page files (each one only wakes up when its page is showing)
  var v=Math.floor(Date.now()/60000);
  PAGES.forEach(function(p){{var s=document.createElement('script');s.src=BASE+p+'.js?v='+v;document.body.appendChild(s);}});
}})();</script>
'''
open(f'{OUT}/carrd-embeds/ALL-IN-ONE.txt', 'w').write(one_embed())
print('ok ALL-IN-ONE')
