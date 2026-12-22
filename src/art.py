"""Drawings for the site: children being measured against a wall, on one true scale (3.1 px = 1 cm)."""
Y,INK,BLUE,RED,WHITE,GREEN,SKY="#FFC72E","#16233F","#1D4FA8","#D02D1A","#FFFFFF","#1C7F55","#CFE3FA"
F=640  # floor line

def line(d,c,w): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def shape(d,c): return f'<path d="{d}" fill="{c}"/>'
def dot(x,y,r,c,o=''): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"{o}/>'

def face(x,y,r,skin,cheek="#E8674F",smile=1):
    s=[dot(x-r*.98,y+r*.12,r*.2,skin),dot(x+r*.98,y+r*.12,r*.2,skin),
       f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*1.04}" fill="{skin}"/>']
    e=y+r*.12
    s+=[dot(x-r*.38,e,r*.085,INK),dot(x+r*.38,e,r*.085,INK),
        dot(x-r*.62,e+r*.32,r*.17,cheek,' opacity=".55"'),dot(x+r*.62,e+r*.32,r*.17,cheek,' opacity=".55"')]
    if smile==1: s.append(line(f'M{x-r*.24} {e+r*.36}q{r*.24} {r*.26} {r*.48} 0',INK,r*.075))
    else: s.append(shape(f'M{x-r*.27} {e+r*.3}h{r*.54}q{-r*.04} {r*.36} {-r*.27} {r*.36}t{-r*.27} {-r*.36}z',INK))
    return ''.join(s)

def baby():
    x,s,r=128,"#F3C6A0",50; y=F-146; o=[]
    # sitting: nappy-round body, legs out, one arm waving
    o.append(line(f'M{x+36} {F-74}L{x+76} {F-128}',WHITE,25)); o.append(dot(x+81,F-136,13,s))
    o.append(shape(f'M{x-44} {F-40}q-4 -62 44 -64q48 2 44 64q0 40 -44 40t-44 -40z',WHITE))
    o.append(line(f'M{x-22} {F-18}L{x-62} {F-15}',WHITE,30)); o.append(line(f'M{x+22} {F-18}L{x+62} {F-15}',WHITE,30))
    o.append(dot(x-74,F-17,16,s)); o.append(dot(x+74,F-17,16,s))
    o.append(line(f'M{x-34} {F-74}L{x-56} {F-44}',WHITE,25)); o.append(dot(x-60,F-37,13,s))
    for a,b in((-16,-52),(14,-60),(0,-34),(-24,-26),(24,-30)): o.append(dot(x+a,F+b,4.5,RED))
    o.append(face(x,y,r,s,smile=2))
    o.append(line(f'M{x-6} {y-r+2}q-2 -20 13 -19q12 3 6 13q-6 5 -10 -1',"#6B3F22",6))
    return ''.join(o)

def toddler():
    x,s,r,h=302,"#E9B187",47,"#3A2417"; y=F-270+r; o=[]
    o+= [line(f'M{x-20} {F-70}V{F-22}',s,24),line(f'M{x+20} {F-70}V{F-22}',s,24)]
    o+= [shape(f'M{x-44} {F}q-2 -26 20 -26q18 0 18 26z',INK),shape(f'M{x+6} {F}q0 -26 18 -26q22 0 20 26z',INK)]
    o.append(line(f'M{x-32} {F-150}L{x-60} {F-106}',RED,24)); o.append(dot(x-63,F-99,12.5,s))
    o.append(shape(f'M{x-34} {F-178}h68q12 4 14 22l4 96q-52 14 -104 0l4 -96q2 -18 14 -22z',RED))
    o.append(shape(f'M{x-49} {F-92}l-2 32q51 14 102 0l-2 -32q-49 13 -98 0z',BLUE))
    # rabbit held by the ear
    bx,by=x+72,F-70
    o.append(line(f'M{x+32} {F-150}L{x+62} {F-116}',RED,24))
    o+= [line(f'M{bx-9} {by-20}L{bx-10} {by-48}',WHITE,12),line(f'M{bx+9} {by-20}L{bx+16} {by-44}',WHITE,12)]
    o+= [f'<ellipse cx="{bx}" cy="{by+34}" rx="20" ry="25" fill="{WHITE}"/>',line(f'M{bx-9} {by+52}v12M{bx+9} {by+52}v12',WHITE,12),dot(bx,by-4,19,WHITE),
          dot(bx-6,by-5,2.4,INK),dot(bx+6,by-5,2.4,INK),dot(bx,by+2,2.6,RED)]
    o.append(dot(x+65,F-111,12.5,s))
    o.append(face(x,y,r,s))
    o.append(shape(f'M{x-r-3} {y+4}q-6 -{r+16} {r+3} -{r+14}q{r+9} -2 {r+3} {r+14}q-10 -8 -12 -22q-22 8 -40 -2q-24 12 -42 6q-6 6 -12 18z',h))
    return ''.join(o)

def girl6():
    x,s,r,h=474,"#F1C39B",46,"#8A4B22"; top=F-372; y=top+r+4; o=[]
    # pigtails
    o+= [shape(f'M{x-r+2} {y+4}q-44 -14 -40 40q6 26 22 10q14 -20 22 -36z',h),shape(f'M{x+r-2} {y+4}q44 -14 40 40q-6 26 -22 10q-14 -20 -22 -36z',h)]
    # tiptoe legs
    o+= [line(f'M{x-18} {F-120}V{F-36}',s,20),line(f'M{x+18} {F-120}V{F-36}',s,20)]
    o+= [shape(f'M{x-31} {F-44}h25q2 24 -3 44h-16q-9 -20 -6 -44z',RED),shape(f'M{x+6} {F-44}h25q3 24 -6 44h-16q-5 -20 -3 -44z',RED)]
    # arms: one flat hand on top of the head, one on the hip
    o.append(line(f'M{x-30} {F-248}L{x-58} {F-206}L{x-34} {F-176}',WHITE,20)); 
    o.append(shape(f'M{x-32} {F-266}q32 14 64 0q10 4 11 20l28 132q-71 20 -142 0l28 -132q1 -16 11 -20z',BLUE))
    o.append(line(f'M{x-22} {F-264}q22 18 44 0',WHITE,10))
    for a,b in((-30,-140),(4,-130),(34,-146),(-10,-176),(20,-184),(-4,-214)): o.append(dot(x+a,F+b,5,WHITE))
    o.append(dot(x-34,F-174,11,s))
    o.append(face(x,y,r,s))
    o.append(shape(f'M{x-r-2} {y+8}q-4 -{r+18} {r+2} -{r+17}t{r+2} {r+17}q-14 -6 -20 -26q-30 16 -58 10q-14 4 -26 16z',h))
    o+= [dot(x-r-2,y+8,8,RED),dot(x+r+2,y+8,8,RED)]
    o.append(line(f'M{x+34} {F-246}L{x+74} {F-300}L{x+50} {top-4}',WHITE,20)); o.append(line(f'M{x+48} {top-7}L{x+2} {top-7}',s,17))
    return ''.join(o)

def boy10():
    x,s,r,h=654,"#D99A6C",46,INK; top=F-428; y=top+r+6; o=[]
    o+= [line(f'M{x-21} {F-170}V{F-24}',s,22),line(f'M{x+21} {F-170}V{F-24}',s,22)]
    o+= [line(f'M{x-21} {F-52}V{F-26}M{x+21} {F-52}V{F-26}',WHITE,23)]
    o+= [shape(f'M{x-52} {F}q0 -28 26 -28h18v28z',BLUE),shape(f'M{x+52} {F}q0 -28 -26 -28h-18v28z',BLUE)]
    o.append(f'<g transform="rotate(-24 {x+21} {F-92})"><rect x="{x+7}" y="{F-98}" width="28" height="12" rx="6" fill="{WHITE}"/></g>')
    o.append(shape(f'M{x-42} {F-212}h84l6 92h-40l-8 -44l-8 44h-40z',INK))
    o+= [line(f'M{x-38} {F-296}L{x-58} {F-216}',GREEN,23),line(f'M{x+38} {F-296}L{x+58} {F-216}',GREEN,23)]
    o+= [line(f'M{x-58} {F-214}L{x-60} {F-190}',s,19),line(f'M{x+58} {F-214}L{x+60} {F-190}',s,19)]
    o.append(shape(f'M{x-32} {F-322}q32 16 64 0q16 4 18 24l-4 96q-46 10 -92 0l-4 -96q2 -20 18 -24z',GREEN))
    o.append(shape(f'M{x-48} {F-262}h96l-1 22h-94z',WHITE))
    o.append(line(f'M{x} {F-324}v8',s,26))
    o.append(face(x,y,r,s,smile=2))
    o+= [f'<circle cx="{x-r*.38}" cy="{y+r*.12}" r="13" fill="none" stroke="{RED}" stroke-width="4"/>',f'<circle cx="{x+r*.38}" cy="{y+r*.12}" r="13" fill="none" stroke="{RED}" stroke-width="4"/>',line(f'M{x-5} {y+4}h10',RED,4)]
    o.append(shape(f'M{x-r-3} {y+2}q-6 -{r+12} 20 -{r+7}h58q26 -4 20 {r+7}q-10 -4 -14 -22l-14 7l-10 -9l-14 9l-14 -9l-12 9l-8 -5q-4 14 -12 20z',h))
    return ''.join(o)

def teen():
    x,s,r,h=850,"#EDBB92",45,"#2B1A12"; top=F-512; y=top+r+4; o=[]
    # long hair behind
    o.append(shape(f'M{x-r-6} {y}q-6 90 -2 132q53 20 106 0q4 -42 -2 -132z',h))
    o+= [line(f'M{x-22} {F-230}L{x-24} {F-24}',INK,34),line(f'M{x+22} {F-230}L{x+24} {F-24}',INK,34)]
    o+= [shape(f'M{x-60} {F}q0 -28 28 -28h22v28z',WHITE),shape(f'M{x+60} {F}q0 -28 -28 -28h-22v28z',WHITE)]
    o.append(line(f'M{x+42} {F-372}L{x+68} {F-296}L{x+44} {F-250}',RED,27))
    o.append(shape(f'M{x-34} {F-400}q34 16 68 0q20 4 22 26l0 138q-56 14 -112 0l0 -138q2 -22 22 -26z',RED))
    o.append(shape(f'M{x-32} {F-274}h64l6 34h-76z',"#AE2313"))
    o.append(line(f'M{x} {F-406}v10',s,27))
    o.append(line(f'M{x-14} {F-388}v30M{x+14} {F-388}v30',WHITE,4))
    o.append(face(x,y,r,s))
    o.append(shape(f'M{x-r-5} {y+34}q-12 -{r+48} {r+5} -{r+42}t{r+5} {r+42}q-8 -26 -20 -44q-26 -6 -42 -24q-12 30 -38 44q-8 12 -10 24z',h))
    # arm holding a book flat on the boy's head
    o.append(line(f'M{x-42} {F-374}L{x-92} {F-392}L{x-128} {F-430}',RED,27))
    o.append(f'<rect x="{x-256}" y="{F-448}" width="136" height="17" rx="3" fill="{BLUE}"/><rect x="{x-256}" y="{F-443}" width="130" height="7" fill="{WHITE}"/>')
    o.append(line(f'M{x-134} {F-452}h-16',s,17)); o.append(dot(x-131,F-441,12,s))
    return ''.join(o)

def ruler():
    # one 50 cm stretch of the ruler, repeated up the wall so it always reaches the header
    ticks=''.join(f'<rect y="{155-cm*3.1+1.5:.1f}" width="{30 if cm==50 else 22 if cm%10==0 else 12}" height="3" fill="{RED if cm==50 else INK}"/>' for cm in range(5,55,5))
    o=[f'<defs><pattern id="rl" x="952" y="{F-155*30}" width="48" height="155" patternUnits="userSpaceOnUse"><rect width="48" height="155" fill="{WHITE}"/>{ticks}</pattern></defs><rect x="952" y="{F-155*24}" width="48" height="{155*24}" fill="url(#rl)"/>']
    for x,h in((128,204),(302,285),(474,384),(654,449),(850,514)):
        o.append(f'<path d="M{x} {F-h}H952" stroke="{INK}" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>')
    return ''.join(o)

def kids(ages,rtl=False,cls="kids",title=""):
    g=ruler()+baby()+toddler()+girl6()+boy10()+teen()
    if rtl: g=f'<g transform="matrix(-1 0 0 1 1000 0)">{g}</g>'
    t=''.join(f'<text x="{1000-x if rtl else x}" y="{F+46}" text-anchor="middle">{a}</text>' for x,a in zip((128,302,474,654,850),ages))
    return f'<svg class="{cls}" viewBox="0 40 1000 680" role="img" aria-label="{title}">{g}{t}</svg>'

def mark():
    r=face(32,35,21,"#F3C6A0",smile=2)+line('M30 15q-1 -9 6 -8q5 2 2 6',"#6B3F22",3.4)
    return f'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="{Y}"/>{r}</svg>'

def people(names,w,xs=0,title="",rtl=False):
    """A smaller group from the same family, standing on the bottom edge of its band."""
    g=''.join({'baby':baby,'toddler':toddler,'girl':girl6,'boy':boy10,'teen':teen}[n]() for n in names)
    if rtl: g=f'<g transform="matrix(-1 0 0 1 {2*xs+w} 0)">{g}</g>'
    top={'baby':420,'toddler':350,'girl':240,'boy':185,'teen':110}
    t=min(top[n] for n in names)
    return f'<svg class="people" viewBox="{xs} {t} {w} {F-t}" role="img" aria-label="{title}">{g}</svg>'

def germ(c=RED,x=48,y=48,r=27):
    import math
    o=[]
    for i in range(9):
        a=i*2*math.pi/9; o.append(line(f'M{x+r*.8*math.cos(a):.1f} {y+r*.8*math.sin(a):.1f}L{x+(r+9)*math.cos(a):.1f} {y+(r+9)*math.sin(a):.1f}',c,6)); o.append(dot(f'{x+(r+11)*math.cos(a):.1f}',f'{y+(r+11)*math.sin(a):.1f}',5.5,c))
    o+=[dot(x,y,r,c),dot(x-9,y-4,5.5,WHITE),dot(x+9,y-4,5.5,WHITE),dot(x-8,y-3,2.6,INK),dot(x+8,y-3,2.6,INK),line(f'M{x-7} {y+13}q7 -7 14 0',WHITE,3.4)]
    return ''.join(o)

def _s(g): return f'<svg viewBox="0 0 96 96" aria-hidden="true">{g}</svg>'
ICONS={
 'baby':_s(face(48,52,30,"#F3C6A0",smile=2)+line('M45 24q-2 -14 9 -13q9 3 4 10',"#6B3F22",5)),
 'germ':_s(germ()),
 'plaster':_s(f'<g transform="rotate(-35 48 48)"><rect x="6" y="32" width="84" height="32" rx="16" fill="#EDB28A"/><rect x="33" y="32" width="30" height="32" fill="#F9DCC6"/>'+''.join(dot(41+a*7,41+b*7,1.9,"#C9855A") for a in range(3) for b in range(3))+'</g>'),
 'ruler':_s(f'<rect x="28" y="4" width="40" height="88" rx="4" fill="{Y}"/>'+''.join(f'<rect x="28" y="{12+i*9}" width="{22 if i%3==0 else 13}" height="3.2" fill="{RED if i%3==0 else INK}"/>' for i in range(9))),
 'steth':_s(line('M24 10h-6v22a18 18 0 0 0 36 0V10h-6',INK,6)+line('M36 50v12a18 18 0 0 0 36 0v-6',INK,6)+dot(72,46,13,RED)+dot(72,46,6,WHITE)),
 'talk':_s(shape('M8 14h52q6 0 6 6v26q0 6 -6 6H30l-14 13V52H8q-6 0 -6 -6V20q0 -6 6 -6z',BLUE)+shape('M44 40h42q6 0 6 6v24q0 6 -6 6h-6v13L67 76H44q-6 0 -6 -6V46q0 -6 6 -6z',Y)+''.join(dot(53+i*12,58,3.6,INK) for i in range(3))),
}

def thermometer():
    o=[f'<rect x="20" y="30" width="690" height="60" rx="30" fill="{WHITE}" stroke="{INK}" stroke-width="7"/>',dot(70,60,58,RED),f'<rect x="60" y="48" width="430" height="24" rx="12" fill="{RED}"/>']
    o+=[f'<rect x="{170+i*32}" y="34" width="4.5" height="{16 if i%5 else 26}" fill="{INK}"/>' for i in range(16)]
    o+=[dot(54,50,6,WHITE),dot(86,50,6,WHITE),dot(55,51,3.4,INK),dot(85,51,3.4,INK),line('M58 78q12 -11 24 0',WHITE,5)]
    return f'<svg class="thermo" viewBox="0 0 720 122" aria-hidden="true">{"".join(o)}</svg>'

def building(label,rtl=False):
    """A plain block with its fourth floor lit. A signpost, not a portrait of the real building."""
    o=[f'<rect x="70" y="0" width="260" height="560" fill="{BLUE}"/><rect x="290" y="0" width="40" height="560" fill="#163E88"/>']
    for fl in range(0,6):
        yy=470-fl*92
        if fl==0:
            o.append(f'<rect x="150" y="{yy-4}" width="80" height="94" fill="{INK}"/><rect x="188" y="{yy-4}" width="4" height="94" fill="{BLUE}"/>'); continue
        lit=fl==4
        if lit: o.append(f'<rect x="54" y="{yy+62}" width="292" height="12" fill="{WHITE}"/>')
        for wx in(98,164,230): o.append(f'<rect x="{wx}" y="{yy}" width="42" height="56" fill="{Y if lit else "#123672"}"/>')
        if lit: o.append(face(185,yy+34,15,"#F3C6A0")+f'<rect x="164" y="{yy+49}" width="42" height="7" fill="{BLUE}"/>')
    yy=470-4*92+30; tx=372
    o.append(f'<path d="M346 {yy}h34" stroke="{RED}" stroke-width="6" stroke-linecap="round"/>')
    g=''.join(o)
    if rtl: g=f'<g transform="matrix(-1 0 0 1 640 0)">{g}</g>'
    ax=640-396 if rtl else 396
    return f'<svg class="bldg" viewBox="0 0 640 560" role="img" aria-label="{label}">{g}<text x="{ax}" y="{yy+11}" text-anchor="start"{" direction=rtl" if rtl else ""}>{label}</text></svg>'.replace('direction=rtl','direction="rtl"')
