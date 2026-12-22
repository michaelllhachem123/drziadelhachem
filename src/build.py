#!/usr/bin/env python3
"""Builds the whole site: python3 src/build.py   (no packages needed)

Wording: src/content.py   Look: src/site.css   Drawings: src/art.py
Photo of Dr. Ziad alone: save it as assets/dr-ziad.jpg, run this again, and it appears on the About page.
"""
import hashlib, html, json, os, sys
from urllib.parse import quote
sys.path.insert(0, os.path.dirname(__file__))
import art
from content import T,STAGES,SOURCES
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE="https://www.drziadelhachem.com"
LANGS=["en","fr","ar"]; LABEL=["EN","FR","ع"]; FULL=["English","Français","العربية"]
PAGES=["index","about","growth","updates","contact","feedback"]; NAVK=["n.home","n.about","n.growth","n.updates","n.contact","n.feedback"]
MAP="https://www.google.com/maps?q=34.120250,35.653222"
DAYS=["Mo","Tu","We","Th","Fr"]
# Clinic photos on the About page, in this order: assets/photos/<name>.webp, 3 by 4, no patient papers in view
HOMEPICS=["26","30","5","29","17","34","31","2","24","13","27","4","28","33"]  # a few of them on the home page
GALLERY=["13","30","17","26","9","29","4","21","34","5","24","2","25","3","31","12","23","28","6","32","15","27","11","7","33","19","8","10","18","1","20","14"]
PHOTO=os.path.exists(f"{ROOT}/assets/dr-ziad.jpg")
e=html.escape

css=open(f"{ROOT}/src/fonts.css").read()+open(f"{ROOT}/src/site.css").read()
open(f"{ROOT}/css/styles.css","w").write(css)
V=hashlib.sha1((css+open(f"{ROOT}/js/site.js").read()+open(f"{ROOT}/js/grow.js").read()).encode()).hexdigest()[:8]

def href(l,p): return ("" if l==0 else "/"+LANGS[l])+("/" if p=="index" and l==0 else "" if p=="index" else "/"+p)
def tel(n,show,c=""): return f'<a class="{c}" href="tel:{n}"><bdi dir="ltr">{show}</bdi></a>'

def page(l,p,title,desc,body):
    t=lambda k:T[k][l]
    L=LANGS[l]; rtl=L=="ar"
    nav="".join(f'<li><a href="{href(l,q)}"{" aria-current=page" if q==p else ""}>{e(t(k))}</a></li>' for q,k in zip(PAGES,NAVK))
    navtop="".join(f'<a href="{href(l,q)}"{" aria-current=page" if q==p else ""}>{e(t(k))}</a>' for q,k in list(zip(PAGES,NAVK))[1:])
    base=p if p in PAGES else "index"
    lang="".join(f'<a href="{href(i,base)}" lang="{LANGS[i]}" hreflang="{LANGS[i]}" data-lang="{LANGS[i]}" aria-label="{FULL[i]}"{" aria-current=true" if i==l else ""}>{LABEL[i]}</a>' for i in range(3))
    alt="".join(f'<link rel="alternate" hreflang="{LANGS[i]}" href="{SITE}{href(i,p)}">' for i in range(3))+f'<link rel="alternate" hreflang="x-default" href="{SITE}{href(0,p)}">'
    s=dict(T["js"][l],days=T["hr.days"][l],copied=t("copied"),head=t("fb.head"))
    fonts=["el-messiri-arabic-500","readex-pro-arabic-wght"] if rtl else ["el-messiri-latin-500","readex-pro-latin-wght"]
    # An English address opens in the visitor's own language, unless they came from inside the site.
    hop='<script>(function(){try{if(document.referrer.indexOf(location.origin)===0)return;var l=localStorage.getItem("drziad-lang")||(navigator.language||"").slice(0,2);if(l==="fr"||l==="ar")location.replace("/"+l+(location.pathname==="/"?"":location.pathname.replace(/\\.html$/,""))+location.search+location.hash)}catch(e){}})()</script>' if l==0 and p in PAGES else ""
    ld=""
    if p=="index":
        d={"@context":"https://schema.org","@type":"Physician","name":T["name"][0],"alternateName":T["name"][1:],"url":SITE+"/","image":SITE+"/assets/share.png",
           "medicalSpecialty":["https://schema.org/Pediatric","https://schema.org/Infectious"],"telephone":"+96170338272",
           "address":{"@type":"PostalAddress","streetAddress":"Centre Matignon, 4th floor","addressLocality":"Jbeil","addressCountry":"LB"},
           "geo":{"@type":"GeoCoordinates","latitude":34.120250,"longitude":35.653222},"openingHours":["Mo,We,Fr 15:00-20:00","Tu,Th 10:00-14:00"],"availableLanguage":["en","fr","ar"]}
        ld=f'<script type="application/ld+json">{json.dumps(d,ensure_ascii=False)}</script>'
    grow=f'<script type="application/json" id="g">{json.dumps(dict(ages=[[k["age"][l],k["line"][l]] for k in STAGES],h=[k["h"] for k in STAGES],cm=t("gr.cm"),lying=t("gr.lying")),ensure_ascii=False)}</script>\n<script src="/js/grow.js?v={V}" defer></script>' if p in("index","growth") else ""
    out=f'''<!doctype html>
<html lang="{L}" dir="{"rtl" if rtl else "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
{hop}<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="{art.DEEP}">
{f'<link rel="canonical" href="{SITE}{href(l,p)}">{alt}' if p in PAGES else '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="{e(t("name"))}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{SITE}{href(l,base)}"><meta property="og:image" content="{SITE}/assets/share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icon-48.png" sizes="48x48"><link rel="apple-touch-icon" href="/assets/icon-180.png">
{"".join(f'<link rel="preload" href="/assets/fonts/{f}-normal.woff2" as="font" type="font/woff2" crossorigin>' for f in fonts)}
<script>document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="/css/styles.css?v={V}">
{ld}</head>
<body{" class=\"has-grow\"" if p=="growth" else ""}>
<a class="skip" href="#main">{e(t("skip"))}</a>
<header class="head"><div class="in">
<a class="brand" href="{href(l,"index")}">{art.mark()}<span><b>{e(t("name"))}</b><span>{e(t("role"))}</span></span></a>
<nav class="nav" aria-label="{e(t("menu"))}">{navtop}</nav>
<div class="lang">{lang}</div>
</div></header>
<main id="main">
{body}
</main>
<footer class="foot"><div class="in">
<div><b>{e(t("name"))}</b><p>{e(t("spec"))}</p><ul>{nav}</ul></div>
<p>{e(t("ft"))}</p>
</div></footer>
<div class="bar"><a class="btn" href="tel:+96170338272">{e(t("callshort"))}</a><a class="btn line" href="https://wa.me/96170338272" target="_blank" rel="noopener">{e(t("wa"))}</a><a class="btn line" href="{MAP}" target="_blank" rel="noopener">{e(t("map"))}</a></div>
<script type="application/json" id="s">{json.dumps(s,ensure_ascii=False)}</script>
<script src="/js/site.js?v={V}" defer></script>{grow}
</body>
</html>
'''
    f=f"{ROOT}/"+("" if l==0 else L+"/")+p+".html"
    os.makedirs(os.path.dirname(f),exist_ok=True); open(f,"w").write(out)

def who(t,h="h2"):
    rows=[("w1","+96170338272","+961 70 338 272",f'<a href="https://wa.me/96170338272" target="_blank" rel="noopener">{e(t("wa"))}</a>'),("w2","+9613338272","+961 3 338 272",""),("w3","140","140","")]
    return f'<section class="band" id="call"><div class="in"><h2>{e(t("who.h"))}</h2><ul class="who">'+"".join(f'<li><div><h3>{e(t(k+".h"))}</h3><p>{e(t(k+".p"))}</p></div><div class="side">{tel(n,s,"tel")}{x}</div></li>' for k,n,s,x in rows)+'</ul></div></section>'
def when(items): return '<ul class="when">'+"".join(f"<li>{e(i)}</li>" for i in items)+"</ul>"
def hours(t,l):
    li=""
    for i,d in enumerate(T["hr.days"][l]):
        k=None if i>4 else "am" if i in(1,3) else "pm"
        li+=f'<li data-day="{(i+1)%7}"><span class="d">{e(d)}</span>'+(f'<span class="t"><span class="b {k}">{e(t("hr."+k))}</span></span>' if k else f'<span class="off">{e(t("hr.off"))}</span>')+"</li>"
    return f'<section class="band mist" id="hours"><div class="in"><div class="hh"><h2>{e(t("hr.h"))}</h2><p class="now">{e(t("hr.static"))}</p></div><ul class="hrs" data-view>{li}</ul><p class="note">{e(t("hr.note"))}</p></div></section>'
def find(t,rtl,c=""):
    return f'<section class="band find {c}" id="address"><div class="in"><div class="say"><h2>{e(t("ad.h"))}</h2><p>{e(t("ad.p"))}</p><a class="btn line" href="{MAP}" target="_blank" rel="noopener">{e(t("openmap"))}</a></div>{art.building(e(t("ad.fl")),rtl)}</div></section>'
def services(t,l,c=""):
    return f'<section class="band {c}"><div class="in"><h2>{e(t("sv.h"))}</h2><ul class="sv" data-view>'+"".join(f'<li>{art.ICONS[i]}<div><h3>{e(h)}</h3><p>{e(d)}</p></div></li>' for i,h,d in T["sv"][l])+"</ul></div></section>"
def acts(t,second=True): return f'<div class="acts"><a class="btn" href="tel:+96170338272">{e(t("call"))}</a>'+(f'<a class="btn line" href="https://wa.me/96170338272" target="_blank" rel="noopener">{e(t("wa"))}</a>' if second else "")+"</div>"

def ages(l,tag): # the eight ages under the figure
    return '<div class="ages">'+"".join((f'<button type="button" aria-label="{e(k["age"][l])}">' if tag=="button" else f'<a href="#{k["id"]}" aria-label="{e(k["age"][l])}">')+f'<b>{k["n"]}</b>{e(k["u"][l])}</{tag}>' for k in STAGES)+"</div>"
def view(t,i): return f'<div class="view"><img src="/assets/grow/boy-{i+1}.webp" width="640" height="860" alt="{e(t("gr.fig"))}"><canvas aria-hidden="true"></canvas></div>'
def sexes(t): return f'<div class="sex" role="group" aria-label="{e(t("gr.sex"))}">'+"".join(f'<button type="button" data-sex="{k}" aria-pressed="{"true" if k=="b" else "false"}">{e(t("gr."+k))}</button>' for k in "bg")+"</div>"
IC=lambda p:f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{p}"/></svg>'
def carousel(t,pics,h2):
    return f'''<div class="car" data-car><div class="in carh"><h2>{e(h2)}</h2><div class="ctl"><button type="button" data-prev aria-label="{e(t("cr.prev"))}">{IC("M15 5l-7 7 7 7")}</button><button type="button" data-play aria-label="{e(t("cr.stop"))}" data-stop="{e(t("cr.stop"))}" data-go="{e(t("cr.go"))}">{IC("M9 5v14M15 5v14")}{IC("M8 5l11 7-11 7z")}</button><button type="button" data-next aria-label="{e(t("cr.next"))}">{IC("M9 5l7 7-7 7")}</button></div></div>
<ul class="track" tabindex="0" aria-label="{e(h2)}">{"".join(f'<li><img src="/assets/photos/{i}.webp" width="660" height="880" {"" if n<4 else 'loading="lazy" '}alt="{e(t("gl.alt"))}" draggable="false"></li>' for n,i in enumerate(pics))}</ul></div>'''
def hosp(t,l): return f'<div class="hospl"><h2>{e(t("hs.h"))}</h2><p>{e(t("hs.p"))}</p><ul>'+"".join(f"<li>{e(x)}</li>" for x in T["hs.l"][l])+"</ul></div>"
def tall(t,k):
    g,b=k["h"]; return e(t("gr.tall1").format(g=g) if g==b else t("gr.tall").format(g=g,b=b))

for l in range(3):
    t=lambda k,l=l:T[k][l]
    rtl=l==2; name=t("name"); desc=t("d.index")
    port=f'<div class="pic photo"><img src="/assets/dr-ziad.jpg" width="904" height="1356" loading="lazy" alt="{e(name)}"></div>'
    pic=port.replace(' loading="lazy"',"") if PHOTO else f'<div class="pic"><img src="/assets/photos/desk.webp" width="1050" height="508" alt="{e(t("gl.alt"))}"></div>'
    page(l,"index",f'{name} | {t("role")}',desc,
      f'''<section class="hero"><div class="in"><div class="say"><h1>{e(t("h1"))}</h1><p>{e(t("lead"))}</p>{acts(t)}<p class="now">{e(t("hr.static"))}</p></div>
<div class="stage" data-grow="hero">{sexes(t)}{view(t,0)}<div class="dial" hidden><input type="range" min="0" max="7" step=".01" value="0" aria-label="{e(t("gr.age"))}">{ages(l,"button")}</div><p class="cap"></p><a class="txt" href="{href(l,"growth")}">{e(t("gr.more"))}</a></div></div></section>'''
      +who(t)
      +f'<section class="band meet mist"><div class="in"><div class="say"><h2>{e(t("mt.h"))}</h2><p>{e(t("ab.p1"))}</p><p>{e(t("ab.p2"))}</p><a class="btn" href="{href(l,"about")}">{e(t("mt.more"))}</a></div>{port}</div></section>'
      +f'<section class="band cars">{carousel(t,HOMEPICS,t("gl.h"))}</section>'
      +f'<section class="band fever"><div class="in"><div><h2>{e(t("fv.h"))}</h2><p>{e(t("fv.p"))}</p><p><a class="txt" href="{href(l,"updates")}">{e(t("fv.more"))}</a></p></div><div>{when(T["fv.l"][l])}<p class="red">{e(t("tp.140"))}</p></div></div></section>'
      +hours(t,l)+services(t,l)+find(t,rtl,"mist"))
    page(l,"about",f'{t("ab.t")}',t("ab.p1"),
      f'<section class="top mist"><div class="in"><div class="say"><h1>{e(name)}</h1><p>{e(t("ab.p1"))}</p><p>{e(t("ab.p2"))}</p>{acts(t,False)}</div>{pic}</div></section>'
      +f'<section class="band deep"><div class="in"><h2>{e(t("ex.h"))}</h2><div class="ex">'+"".join(f"<div><h3>{e(a)}</h3><p>{e(b)}</p></div>" for a,b in T["ex"][l])+"</div></div></section>"
      +f'<section class="band cars">{carousel(t,GALLERY,t("gl.h"))}</section>'
      +services(t,l,"mist")
      +f'<section class="band"><div class="in">{hosp(t,l)}</div></section>')
    arts=""
    for k in STAGES:
        labels=list(T["gr.k"][l]); 
        if k["id"]=="15-years": labels[2]=t("gr.k15")
        if k["id"]=="newborn": labels[2]=t("gr.k0"); labels.append(t("gr.now"))
        arts+=f'''<article class="age" id="{k["id"]}"><div><h2>{e(k["age"][l])}</h2><p class="line">{e(k["line"][l])}</p></div>
<div><h3>{e(t("gr.see"))}</h3><ul class="see">{"".join(f"<li>{e(x)}</li>" for x in k["see"][l])}</ul></div>
<div><h3>{e(t("gr.do"))}</h3><dl class="do">{"".join(f"""<div{" class=urg" if a==t("gr.now") else ""}><dt>{e(a)}</dt><dd>{e(b)}</dd></div>""" for a,b in zip(labels,k["do"][l]))}</dl></div>
<p class="tall"><b>{tall(t,k)}</b>{e(t("gr.half"))}</p></article>'''
    page(l,"growth",f'{t("gr.h")} | {name}',t("gr.p"),
      f'<section class="top deep"><div class="in"><h1>{e(t("gr.h"))}</h1><div class="say"><p>{e(t("gr.p"))}</p><p>{e(t("gr.pace"))}</p></div></div></section>'
      +f'<div class="grow"><div class="stage" data-grow="ages">{sexes(t)}{view(t,0)}<nav aria-label="{e(t("gr.age"))}">{ages(l,"a")}</nav></div><div>{arts}</div></div>'
      +f'<section class="band mist"><div class="in"><h2>{e(t("ck.h"))}</h2><p class="lede">{e(t("ck.p"))}</p><ul class="ck">'+"".join(f"<li><h3>{e(a)}</h3><p>{e(b)}</p></li>" for a,b in T["ck.r"][l])+f'</ul><div class="acts" style="margin-top:36px"><a class="btn" href="tel:+96170338272">{e(t("call"))}</a></div></div></section>'
      +f'<section class="band src"><div class="in"><h2>{e(t("src.h"))}</h2><p>{e(t("src.p"))}</p><ul lang="en" dir="ltr">'+"".join(f'<li><a href="{u}" target="_blank" rel="noopener">{e(x)}</a></li>' for x,u in SOURCES)+"</ul></div></section>")
    posts=T["posts"][l]; body=""
    for i,(pid,iso,date,h,txt,ifs) in enumerate(posts):
        url=f'{SITE}{href(l,"updates")}#{pid}'
        body+=f'''<article class="band post {"" if i%2==0 else "mist"}" id="{pid}"><div class="in"><div><time datetime="{iso}">{e(date)}</time><h2>{e(h)}</h2>
<div class="acts"><a class="txt" href="https://wa.me/?text={quote(h+" "+url)}" target="_blank" rel="noopener">{e(t("sh.wa"))}</a><button class="txt" type="button" data-copy="{url}">{e(t("sh.copy"))}</button></div></div>
<div><p>{e(txt)}</p><h3>{e(t("tp.call"))}</h3>{when(ifs or T["fv.l"][l])}</div></div></article>'''
    page(l,"updates",f'{t("tp.h")} | {name}',t("tp.p"),
      f'<section class="top mist"><div class="in"><h1>{e(t("tp.h"))}</h1><div class="say"><p>{e(t("tp.p"))}</p><nav class="jump" aria-label="{e(t("tp.h"))}">'+"".join(f'<a href="#{x[0]}">{e(x[3])}</a>' for x in posts)+f'</nav><p class="red">{e(t("tp.140"))}</p></div></div></section>'+body)
    page(l,"contact",f'{t("ct.h")} | {name}',desc,
      f'<section class="top deep"><div class="in"><div class="say"><h1>{e(t("ct.h"))}</h1><p class="now">{e(t("hr.static"))}</p>{acts(t)}</div></div></section>'
      +who(t)+hours(t,l)+find(t,rtl)
      +f'<section class="band"><div class="in two">{hosp(t,l)}<div class="hospl"><h2>{e(t("ct.mail"))}</h2><p><a href="mailto:ziadelhashem@hotmail.com"><bdi dir="ltr">ziadelhashem@hotmail.com</bdi></a></p></div></div></section>')
    star=lambda i:f'<label><input type="radio" name="rating" value="{i}" id="r{i}" aria-label="{i} / 5" aria-describedby="e1">{art.STAR}<b>{i}</b></label>'
    page(l,"feedback",f'{t("fb.h")} | {name}',t("fb.p"),
      f'<section class="top mist"><div class="in"><h1>{e(t("fb.h"))}</h1><div class="say"><p>{e(t("fb.p"))}</p></div></div></section>'
      +f'''<section class="band"><div class="in"><form class="form" id="fb" novalidate>
<fieldset><legend>{e(t("fb.rate"))}</legend><div class="rate">{"".join(star(i) for i in range(1,6))}</div><p class="err" id="e1" role="alert" hidden>{e(t("fb.e1"))}</p></fieldset>
<div><label for="msg">{e(t("fb.msg"))}</label><textarea id="msg" placeholder="{e(t("fb.ph"))}" aria-describedby="e2"></textarea><p class="err" id="e2" role="alert" hidden>{e(t("fb.e2"))}</p></div>
<div><label for="nm">{e(t("fb.name"))}</label><input type="text" id="nm" autocomplete="name"></div>
<div><button class="btn" type="submit">{e(t("fb.send"))}</button></div></form>
<div class="done" id="fbDone" hidden><h2 tabindex="-1">{e(t("fb.ok"))}</h2><p>{e(t("fb.okp"))}</p><a class="btn" id="fbSend" href="https://wa.me/96170338272" target="_blank" rel="noopener">{e(t("fb.again"))}</a><button class="txt" type="button" id="fbEdit">{e(t("fb.edit"))}</button></div>
</div></section>''')

page(0,"404",T["nf.h"][0],T["nf.p"][0],'<section class="top deep"><div class="in"><div class="say">'+"".join(f'<div lang="{LANGS[i]}" dir="{"rtl" if i==2 else "ltr"}"><h1>{e(T["nf.h"][i])}</h1><p>{e(T["nf.p"][i])} <a href="{href(i,"index")}">{e(T["n.home"][i])}</a></p></div>' for i in range(3))+'</div></div></section>')

ns='<svg xmlns="http://www.w3.org/2000/svg"'
open(f"{ROOT}/assets/icon.svg","w").write(art.mark().replace("<svg",ns))
urls="".join(f"<url><loc>{SITE}{href(l,p)}</loc></url>" for p in PAGES for l in range(3))
open(f"{ROOT}/sitemap.xml","w").write(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>')
open(f"{ROOT}/robots.txt","w").write(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n")
print("built",len(PAGES)*3+1,"pages")
