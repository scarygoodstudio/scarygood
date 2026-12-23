# scary good · website kit

hi. this is the whole scarygood.studio site, ready for github pages + carrd.
same setup as hearmelissa, so if you remember how that one works you basically know this one.

## what's in here

```
pages/            the 6 pages. THIS is where i edit stuff
  home.js  services.js  about.js  demos.js  education.js  iridescent.js
carrd-embeds/     the tiny loaders that go into carrd (one per section)
bg/               backgrounds (the grainy gradients, stripes, wreath...)
covers/           game covers for the credits wall (services)
work/             thumbnails for "hear our work" (home)
logos/            client + game logos for the tickers, + the iridescent award
pics/             me, randy, zooka, the gdc pic, reels, mic
fonts/            every font the site uses
video/            the home hero loop + the vhs loop
canvas-source/    the original canvas pages, just in case
tools/            the script that turns canvas pages into pages/*.js
IMAGE-LIST.txt    what every file is + which page uses it
```

the demo MP3s are NOT in this zip. for now they stay in my personal github
(melissamedinavo/scarygood) and the demo player plays them from there. all 22 hooked up, Nene Amano too.

---

## PART 1 · github (one time)

the site lives at **https://scarygoodstudio.github.io/scarygood/**
(account: scarygoodstudio, repo: scarygood)

1. make the repo if it's not there yet: signed in as scarygoodstudio, **+ (top right) > New repository**
   - name: `scarygood`  ·  **Public**  ·  tick **Add a README file**  ·  **Create repository**
2. in the repo: **Add file > Upload files**
3. unzip this kit. open the unzipped folder and drag in EVERYTHING inside it (pages, carrd-embeds, bg, covers,
   work, logos, pics, fonts, video, canvas-source, tools, this README, IMAGE-LIST.txt).
   drag the folders themselves so the folder names stay.
   - github takes 100 files per upload. if it complains, do 2 rounds
     (round 1: fonts, bg, video, pics. round 2: everything else).
   - it'll ask to replace README.md. yes.
4. **Commit changes**
5. **Settings > Pages > Source: Deploy from a branch > Branch: main, folder: / (root) > Save**
6. wait 1-3 min. test: open https://scarygoodstudio.github.io/scarygood/pages/home.js
   wall of code = good. 404 = wait a bit more or recheck step 5.

### moving the MP3s later
1. upload all the demo MP3s into the TOP folder of scarygoodstudio/scarygood (same file names, don't rename)
2. in each of the 6 files in `pages/`, near the top in SETTINGS, change
   `MP3S: 'https://melissamedinavo.github.io/scarygood/'`
   to
   `MP3S: 'https://scarygoodstudio.github.io/scarygood/'`
3. commit. done. carrd doesn't need touching.

### if the account or repo name ever changes
find & replace `https://scarygoodstudio.github.io/scarygood/` with the new address (keep the end slash) in
every file in `pages/` (`ASSETS:`) and every file in `carrd-embeds/` (the loader line), then re-paste the loaders in carrd.

---

## PART 2 · carrd

carrd doesn't do real pages, it does **sections**. each "page" = a section that starts with a section break.
the section names have to match EXACTLY, because the code uses them for the links:

| page | carrd section name | address |
|---|---|---|
| Home | `home` (carrd's first section, it's already there) | https://scarygood.studio/ |
| Services | `services` | https://scarygood.studio/#services |
| About | `about` | https://scarygood.studio/#about |
| Demos | `demos` | https://scarygood.studio/#demos |
| Education | `education` | https://scarygood.studio/#education |
| Iridescent Audio | `iridescent` | https://scarygood.studio/#iridescent |

### set up the site
1. new carrd site, blank template. **Site settings** (the gear): background black (#0B0707), no padding/margin on the
   container if it lets you, max width as wide as it goes. doesn't matter much since the pages break out to full width anyway.
2. delete anything carrd put in there by default.

### for EACH page
1. **+ Add > Section Break**. name it (see table). for home skip this, use the first section.
   - settings on the break: "Hide header/footer" ON if you see it. no header, no footer. the pages have their own nav + footer.
2. right under it: **+ Add > Embed**
   - Type: **Code**
   - Style: **Inline**
   - Code: open `carrd-embeds/<page>.txt`, copy ALL of it, paste.
3. done with that page. next.

so the carrd site ends up like:
```
[home section]       embed: home.txt
[break: services]    embed: services.txt
[break: about]       embed: about.txt
[break: demos]       embed: demos.txt
[break: education]   embed: education.txt
[break: iridescent]  embed: iridescent.txt
```

4. **Publish** with the domain scarygood.studio (Site settings > Domain). if the domain is still pointed at wix,
   move the DNS over to carrd (carrd shows you the records to add). the old wix shop pages die when it moves, see "heads up" below.

> carrd needs Pro Standard or higher for embeds + custom domain. same plan as hearmelissa is fine.

---

## PART 3 · links + anchors (the hotlinking stuff)

**whole page links** (use these anywhere, socials, emails, bios):
- https://scarygood.studio/
- https://scarygood.studio/#services
- https://scarygood.studio/#about
- https://scarygood.studio/#demos
- https://scarygood.studio/#education
- https://scarygood.studio/#iridescent

**link straight to a SPOT on a page** = `https://scarygood.studio/?go=SPOT#PAGE`
opens the page, then scrolls down to that spot.

| want to send people to... | link |
|---|---|
| iridescent: the register | https://scarygood.studio/?go=register#iridescent |
| iridescent: what it is | https://scarygood.studio/?go=what#iridescent |
| iridescent: the standard | https://scarygood.studio/?go=standard#iridescent |
| demos: now playing | https://scarygood.studio/?go=listen#demos |
| demos: FAQ | https://scarygood.studio/?go=faq#demos |
| demos: start with your sound | https://scarygood.studio/?go=audio#demos |
| services: tiers / pricing | https://scarygood.studio/?go=tiers#services |
| services: the spectrum | https://scarygood.studio/?go=spectrum#services |
| services: credits wall | https://scarygood.studio/?go=projects#services |
| services: music & sound | https://scarygood.studio/?go=sound#services |
| services: budget / remote actors | https://scarygood.studio/?go=remote#services |
| about: who we are | https://scarygood.studio/?go=crew#about |
| about: ZOOKA | https://scarygood.studio/?go=zooka#about |
| education: coaching | https://scarygood.studio/?go=coaching#education |
| education: randy's stuff | https://scarygood.studio/?go=randy#education |
| home: hear our work | https://scarygood.studio/?go=work#home |
| any page: contact box | https://scarygood.studio/?go=contact#demos (swap the page) |

all the spot names:
- home: top, what, work, why, contact
- services: top, how, projects, box, sound, spectrum, tiers, remote, who, contact
- about: top, crew, zooka, diff, contact
- demos: top, types, listen, audio, ready, faq, coaches, contact
- education: top, randy, coaching, contact
- iridescent: top, helps, why-irid, what, space, standard, register, contact

**inside the code**
- `<a data-jump="register">` = scroll to id="register" on the same page. the floating
  **The register ↓** button on iridescent uses this (tested, it lands on the register).
- `href="https://scarygood.studio/#services#tiers"` = go to another page AND scroll to a spot.
  the link janitor at the bottom of each page file handles it.

---

## PART 4 · editing later
1. github > pages > the page > pencil icon
2. ctrl+F the words, change em
3. **Commit changes**
4. wait ~2 min, refresh the site (the loaders grab a fresh copy every minute)

never touch carrd again unless adding a whole new page.

---

## heads up (stuff i still need to do)
- **randy's shop links** (education page: "SFX pack · Hyper-Stylized Quick Save" and "Album · The Wondering Wand")
  still point at the old wix shop pages, which go dead once the domain moves to carrd.
  when they live somewhere new (gumroad, itch, bandcamp, whatever), paste the links into
  `SHOP:` in the SETTINGS block of **education.js**. that's the only place.
- the page files say `window.SG = window.SG || {...}` so the first page that loads sets the settings for all.
  if you ever change ASSETS, MP3S or SHOP, change it in all 6 files so they match.
