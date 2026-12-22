"""Line drawings for the site. The 3D child is in js/grow.js."""
DEEP,GOLD,WHITE="#0E3448","#EFB02E","#F4F1EA"

def mark():
    return f'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#1B5069"/><rect x="13" y="36" width="9" height="16" rx="4.5" fill="{WHITE}"/><rect x="27.500" y="26" width="9" height="26" rx="4.500" fill="{WHITE}"/><rect x="42" y="28" width="9" height="24" rx="4.500" fill="{WHITE}"/><circle cx="46.500" cy="17" r="6.500" fill="{GOLD}"/></svg>'

def _i(d): return '<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">'+''.join(f'<path pathLength="1" d="{x}"/>' for x in d.split('|'))+'</svg>'
ICONS={
 'baby':_i('M17 19h14l3 7v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V26z|M16 19v-4h16v4|M20 15c0-4 2-4 2-8a2 2 0 0 1 4 0c0 4 2 4 2 8|M14 31h7M14 37h7'),
 'germ':_i('M20 28V9a4 4 0 0 1 8 0v19a9 9 0 1 1-8 0z|M24 16v20|M33 11h4M33 17h4M33 23h4|M24 33a3 3 0 1 0 .01 0'),
 'plaster':_i('M24 5l15 5v12c0 10-6 17-15 21C15 39 9 32 9 22V10z|M17 24l5 5 10-11'),
 'ruler':_i('M16 4h16v40H16z|M16 11h6M16 18h9M16 25h6M16 32h9M16 39h6'),
 'steth':_i('M13 6h-3v11a9 9 0 0 0 18 0V6h-3|M19 26v6a9 9 0 0 0 18 0v-4|M37 28a4 4 0 1 0-.01 0'),
 'talk':_i('M7 9h26v18H18l-7 7v-7H7z|M38 18h3v18h-4v6l-6-6H21'),
}
STAR='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6.200 12.600 13.800 2-10 9.800 2.400 13.800L24 35.700l-12.400 6.500L14 28.400 4 18.600l13.800-2z"/></svg>'

def building(label,rtl=False):
    """Six floors in section. The lift goes up to the fourth. A signpost, not a portrait of the real building."""
    W,F,B=300,72,470; o=[]
    for fl in range(6):
        y=B-(fl+1)*F; lit=fl==4
        o.append(f'<rect class="{"lit" if lit else "fl"}" x="20" y="{y}" width="{W}" height="{F}"/>')
        for x in (44,96,214,266): o.append(f'<rect class="{"wl" if lit else "wn"}" x="{x}" y="{y+16}" width="30" height="40"/>')
    o.append(f'<rect class="sh" x="150" y="{B-6*F}" width="40" height="{6*F}"/><rect class="car" x="154" y="{B-F+6}" width="32" height="{F-10}" rx="3" style="--up:{-4*F}px"/>')
    o.append(f'<path class="fl" d="M0 {B}h{W+40}"/><path class="ptr" d="M{W+20} {B-4.5*F}h44"/>')
    g=''.join(o)
    if rtl: g=f'<g transform="matrix(-1 0 0 1 580 0)">{g}</g>'
    x=580-(W+76) if rtl else W+76
    return f'<svg class="bldg" data-view viewBox="0 20 580 456" role="img" aria-label="{label}">{g}<text x="{x}" y="{B-4.5*F+11}" text-anchor="start"{" direction=\"rtl\"" if rtl else ""}>{label}</text></svg>'
