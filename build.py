"""Generates the HTML pages. Run: python3 build.py"""
NAV=[("index","Home"),("music","Music"),("artists","Artists"),("about","About"),("studio","Studio"),("community","Community"),("contact","Contact")]
def page(slug,title,desc,body):
    nav="".join(f'<a href="{s}.html"{" aria-current=\"page\"" if s==slug else ""}>{n}</a>' for s,n in NAV)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="assets/img/og.jpg">
<meta name="theme-color" content="#f1ede3">
<link rel="icon" href="assets/img/icon-180.png">
<link rel="stylesheet" href="assets/css/style.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body class="page-{slug}">
<a class="skip" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true"><img src="assets/img/mark-light.png" alt=""></div>
<header class="top">
  <a class="brand" href="index.html"><img src="assets/img/mark-dark.png" alt="" width="34" height="34"><span>AURAS</span></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">{nav}</nav>
  <a class="btn btn-red" href="contact.html">Get in touch</a>
</header>
<div class="rail" aria-hidden="true"></div>
<main id="main">
{body}
</main>
<footer class="foot">
  <img src="assets/img/mark-light.png" alt="" width="64" height="64">
  <p class="giant" aria-hidden="true">AURAS</p>
  <p>Independent music label, artist collective and creative production house.</p>
  <nav aria-label="Footer">{nav}</nav>
  <ul class="social" data-social></ul>
</footer>
<section class="player" aria-label="Music player">
  <div class="disc" aria-hidden="true"></div>
  <p class="now"><strong id="p-title">Select a track</strong><span id="p-artist"></span></p>
  <div class="ctl">
    <button id="p-prev" aria-label="Previous track">&#9198;&#xFE0E;</button>
    <button id="p-play" aria-label="Play">&#9654;&#xFE0E;</button>
    <button id="p-next" aria-label="Next track">&#9197;&#xFE0E;</button>
  </div>
  <label class="seek"><span id="p-cur">0:00</span><input id="p-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Seek"><span id="p-dur">0:00</span></label>
  <label class="vol">Vol <input id="p-vol" type="range" min="0" max="1" step="0.05" value="0.8" aria-label="Volume"></label>
  <audio id="audio" preload="metadata"></audio>
</section>
<script src="assets/js/data.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
'''

def head(kicker,big,lead):
    return f'<section class="phead"><p class="kicker">{kicker}</p><h1 class="giant">{big}</h1><p class="lead">{lead}</p></section>'
def vinyl(cls=""):
    return f'<div class="vinyl {cls}" aria-hidden="true"><div class="label"><img src="assets/img/mark-light.png" alt=""></div></div>'
def splat(cls,title,text):
    return f'<article class="splat {cls} reveal"><h3>{title}</h3><p>{text}</p></article>'
def form(name,title,fields,button):
    return f'''<form class="form reveal" data-form="{name}" novalidate><h2>{title}</h2>{fields}
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="notice" data-offline>Sending is not connected yet. Nothing you type here is sent or saved.</p>
<button class="btn">{button}</button><p class="status" role="status"></p></form>'''
def field(label,name,kind="text",req=True):
    r=" required" if req else ""
    el=f'<textarea name="{name}" rows="4" maxlength="2000"{r}></textarea>' if kind=="area" else f'<input type="{kind}" name="{name}" maxlength="300"{r}>'
    return f'<label>{label}{el}</label>'

services='''<div class="splats">'''+splat("red","Music production","Songwriting, arrangement, recording and mixing.")+splat("ink","Visual production","Music videos, artwork and cinematography.")+splat("red","Artist management","Planning releases and building artist careers.")+'</div>'

P={}
P["index"]=("Auras | Independent music label and artist collective","Auras is an independent music label, artist collective and creative production house.",f'''
<section class="hero">
  <h1 class="giant hero-title"><span>Sound has</span><span>an aura</span></h1>
  {vinyl("hero-vinyl")}
  <div class="hero-copy"><p class="kicker">Independent music &middot; creative house</p><h2>Label, collective,<br>studio</h2><p>We make, release and look after music, with the pictures and stories that go with it.</p><a class="btn" href="music.html">Listen now</a></div>
  <dl class="facts"><div><dt>Label</dt><dd>Releases</dd></div><div><dt>Collective</dt><dd>Artists</dd></div><div><dt>Studio</dt><dd>Sound + film</dd></div></dl>
</section>
<section class="band"><div class="band-art">{vinyl("small")}</div><div><h2>Featured <em>track</em></h2><p class="meta">Demo audio until real releases are added</p><button class="btn btn-light" data-play="0">Play featured track</button></div></section>
<section class="wrap"><p class="kicker">Latest releases</p><h2 class="giant mid">On rotation</h2><ol class="tracks" data-tracks></ol><a class="btn" href="music.html">All music</a></section>
<section class="dark"><div class="wrap split"><div><p class="kicker">Who we are</p><h2>A few words about <em>Auras</em></h2><p class="lead">A home for independent artists, where a song gets a producer, a visual world and a release plan under one roof.</p><a class="btn btn-light" href="about.html">Our story</a></div><div class="orb reveal"><img src="assets/img/mark-light.png" alt="Auras star mark"></div></div></section>
<section class="redfield"><div class="wrap"><h2 class="giant mid">Coming next</h2><div class="upcoming" data-upcoming></div></div></section>
<section class="wrap"><p class="kicker">The collective</p><h2 class="giant mid">Artists</h2><div class="circles" data-artists="short"></div><a class="btn" href="artists.html">Meet the artists</a></section>
<section class="wrap center"><p class="kicker">Creative services</p><h2 class="giant mid red">What we make</h2>{services}</section>
''')
P["music"]=("Music | Auras","Singles, albums, lyrics and streaming links from Auras.",head("Discography","Music","Singles and albums, with lyrics and streaming links as they are released.")+'''
<section class="wrap"><div class="filters" role="group" aria-label="Filter releases"><button aria-pressed="true" data-filter="All">All</button><button aria-pressed="false" data-filter="Single">Singles</button><button aria-pressed="false" data-filter="Album">Albums</button></div><ol class="tracks full" data-tracks></ol></section>
<section class="dark"><div class="wrap"><h2>Lyrics</h2><p class="meta" id="ly-song">Play a track to see its lyrics</p><div id="lyrics" class="lyrics" aria-live="polite"></div></div></section>''')
P["artists"]=("Artists | Auras","The artists of the Auras collective.",head("The collective","Artists","Profiles below are placeholders until names, photographs and biographies are supplied.")+'<section class="wrap"><div class="profiles" data-artists="full"></div></section>')
P["about"]=("About | Auras","The story, philosophy and mission of Auras.",head("Brand story","About","An independent house for music and the images around it.")+f'''
<section class="wrap split"><div class="copy"><h2>Philosophy</h2><p>Every song has an atmosphere. Our work is to protect it, from the first demo to the final frame.</p><h2>Mission</h2><p>Give independent artists production, visuals and management without asking them to lose their own voice.</p><h2>Vision</h2><p>A collective known for work you can recognise before you see the name.</p></div>{vinyl("mid-vinyl")}</section>
<section class="dark"><div class="wrap"><h2>History</h2><p class="lead">Dates and milestones will appear here once confirmed.</p></div></section>''')
P["studio"]=("Creative Studio | Auras","Music, audio and visual production at Auras.",head("Creative studio","Studio","Sound and picture, produced together.")+'<section class="wrap center">'+'<div class="splats">'+splat("red","Music production","Songwriting, arrangement and composition.")+splat("ink","Audio production","Recording, editing, mixing and mastering.")+splat("red","Visual production","Artwork, photography and campaign visuals.")+splat("ink","Cinematography","Music videos, teasers and live sessions.")+splat("red","Collaborations","Work with artists, brands and filmmakers.")+'</div><a class="btn" href="contact.html">Start a project</a></section>')
P["community"]=("Community | Auras","Send a message, suggest a song or share your work with Auras.",head("For listeners","Community","Messages, song ideas and your own work.")+'<section class="wrap forms">'
 +form("message","Fan message",field("Your name","name")+field("Message","message","area"),"Send message")
 +form("suggestion","Song suggestion",field("Your name","name")+field("Song or theme","song")+field("Why this one?","why","area",False),"Suggest song")
 +form("submission","Fan submission",field("Your name","name")+field("Email","email","email")+field("Link to your work","link","url")+'<label class="check"><input type="checkbox" name="rights" required> This is my own work and I allow Auras to review it.</label>',"Submit work")
 +form("newsletter","Newsletter",field("Email","email","email")+'<label class="check"><input type="checkbox" name="consent" required> I agree to receive emails from Auras.</label>',"Subscribe")+'</section>')
P["contact"]=("Contact | Auras","Contact Auras for business and creative enquiries.",head("Say hello","Contact","Business enquiries, collaborations and press.")+'<section class="wrap split top-align">'
 +form("contact","Enquiry",field("Your name","name")+field("Email","email","email")+'<label>Subject<select name="topic"><option>Business enquiry</option><option>Collaboration</option><option>Artist application</option><option>Press</option></select></label>'+field("Message","message","area"),"Send enquiry")
 +'<div class="copy"><h2>Direct</h2><p data-contact></p><h2>Follow</h2><ul class="social dark-links" data-social></ul></div></section>')
for s,(t,d,b) in P.items():
    open(f"{s}.html","w").write(page(s,t,d,b))
