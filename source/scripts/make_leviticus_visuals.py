#!/usr/bin/env python3
"""Build fifteen original, editable Leviticus teaching diagrams.

Run from any directory:
    python source/scripts/make_leviticus_visuals.py
    python source/scripts/make_leviticus_visuals.py --render-dir /tmp/leviticus-atlas

The biblical source is the bundled KJV Pure Cambridge Edition text. All chart
wording is editorial paraphrase unless explicitly marked as a quotation. No
web chart, map, teacher's artwork, or generated raster image is reproduced.
Pillow measures the bundled DejaVu font before SVG text is placed. The optional
preview renderer uses PyMuPDF; the SVGs themselves have no external dependency.
"""
from __future__ import annotations

import argparse
from functools import lru_cache
from html import escape
import json
import math
from pathlib import Path
import xml.etree.ElementTree as ET

from PIL import ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets"
WIDTH = 960
MARGIN = 32
INNER = WIDTH - 2 * MARGIN

INK = "#163346"
GOLD = "#b0823d"
BLUE = "#39728b"
GREEN = "#5d7955"
MUTED = "#5c6870"
PAPER = "#fbf7ed"
LIGHT = "#e8eef0"
PALE_GOLD = "#f0e5d1"
PALE_GREEN = "#e9efe5"
RED = "#9b5149"
PALE_RED = "#f3e7e3"
WHITE = "#ffffff"
FONT = "DejaVu Sans, Arial, sans-serif"

CATALOG: list[dict] = []


@lru_cache(maxsize=64)
def font(size: float, bold: bool = False):
    path = OUT / "fonts" / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")
    # Fourfold measurement preserves accurate widths for fractional font sizes.
    return ImageFont.truetype(str(path), round(size * 4))


def width(text: str, size: float = 19, bold: bool = False) -> float:
    return font(size, bold).getlength(text) / 4


def wrap(text: str, available: float, size: float = 19, bold: bool = False) -> list[str]:
    result = []
    for paragraph in str(text).split("\n"):
        if not paragraph:
            result.append("")
            continue
        current = ""
        for word in paragraph.split():
            candidate = f"{current} {word}".strip()
            if width(candidate, size, bold) <= available - 3:
                current = candidate
            else:
                if current:
                    result.append(current)
                if width(word, size, bold) > available - 3:
                    raise ValueError(f"Unbreakable text wider than its cell: {word!r}")
                current = word
        if current:
            result.append(current)
    return result or [""]


def para_height(text: str, available: float, size: float = 19, bold: bool = False) -> float:
    return len(wrap(text, available, size, bold)) * size * 1.32


class Canvas:
    def __init__(self, filename, title, subtitle, caption, refs, chapters, kind, limits):
        self.meta = dict(filename=filename, title=title, caption=caption,
                         scripture_basis=refs, chapter_placements=chapters,
                         type=kind, limits=limits)
        self.parts = []
        self.bounds = []
        self.serial = 0
        y = 27
        y = self.para(MARGIN, y, INNER, title, 29, INK, True)
        y = self.para(MARGIN, y + 9, INNER, subtitle, 17.5, MUTED)
        self.y = y + 23

    def rect(self, x, y, w, h, fill=WHITE, stroke="none", radius=10, sw=1.5):
        self.parts.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
        self.bounds.append((x, y, x+w, y+h, "rectangle"))

    def text(self, x, baseline, s, size=19, fill=INK, bold=False, anchor="start"):
        s = str(s)
        self.parts.append(f'<text x="{x:.2f}" y="{baseline:.2f}" font-family="{FONT}" font-size="{size}" fill="{fill}" font-weight="{"bold" if bold else "normal"}" text-anchor="{anchor}">{escape(s)}</text>')
        b = font(size, bold).getbbox(s, anchor="ls")
        shift = width(s, size, bold) * (1 if anchor == "end" else .5 if anchor == "middle" else 0)
        self.bounds.append((x + b[0]/4 - shift, baseline + b[1]/4,
                            x + b[2]/4 - shift, baseline + b[3]/4, s))

    def para(self, x, y, w, text, size=19, fill=INK, bold=False, align="start"):
        lines = wrap(text, w, size, bold)
        for i, s in enumerate(lines):
            xpos = x if align == "start" else x+w/2 if align == "middle" else x+w
            self.text(xpos, y + size + i*size*1.32, s, size, fill, bold, align)
        return y + len(lines)*size*1.32

    def line(self, x1, y1, x2, y2, color=BLUE, sw=2.5, arrow=False, dash=""):
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{color}" stroke-width="{sw}" stroke-dasharray="{dash}"/>')
        self.bounds.append((min(x1,x2), min(y1,y2), max(x1,x2), max(y1,y2), "line"))
        if arrow: self.arrowhead(x1,y1,x2,y2,color)

    def arrowhead(self,x1,y1,x2,y2,color=BLUE):
        distance=math.hypot(x2-x1,y2-y1)
        if distance==0: return
        ux,uy=(x2-x1)/distance,(y2-y1)/distance
        points=[(x2,y2),(x2-9*ux+4*uy,y2-9*uy-4*ux),(x2-9*ux-4*uy,y2-9*uy+4*ux)]
        coords=" ".join(f"{x:.2f},{y:.2f}" for x,y in points)
        self.parts.append(f'<polygon points="{coords}" fill="{color}"/>')
        self.bounds.append((min(p[0] for p in points),min(p[1] for p in points),max(p[0] for p in points),max(p[1] for p in points),"arrow"))

    def path(self, points, color=BLUE, sw=2.5, arrow=True):
        d = "M " + " L ".join(f"{x:.2f},{y:.2f}" for x,y in points)
        self.parts.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linejoin="round"/>')
        self.bounds.append((min(p[0] for p in points), min(p[1] for p in points), max(p[0] for p in points), max(p[1] for p in points), "path"))
        if arrow: self.arrowhead(*points[-2],*points[-1],color)

    def circle(self, x, y, r, label, fill=GOLD, size=19):
        self.parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>')
        self.bounds.append((x-r,y-r,x+r,y+r,"circle"))
        self.text(x,y+size*.36,label,size,WHITE,True,"middle")

    def card_height(self, w, head, body="", ref="", size=19):
        h = 17 + para_height(head,w-36,21,True)
        if body: h += 8 + para_height(body,w-36,size)
        if ref: h += 9 + para_height(ref,w-36,17)
        return h+17

    def card(self, x, y, w, head, body="", ref="", fill=WHITE, accent=BLUE, h=None, size=19):
        natural = self.card_height(w,head,body,ref,size)
        if h is not None and h < natural-.01:
            raise ValueError(f"Card {head!r} needs height {natural:.1f}; only {h:.1f} supplied")
        h = natural if h is None else h
        self.rect(x,y,w,h,fill)
        self.rect(x,y,5,h,accent,radius=0)
        cursor = self.para(x+18,y+15,w-36,head,21,INK,True)
        if body: cursor = self.para(x+18,cursor+8,w-36,body,size)
        if ref: self.para(x+18,cursor+9,w-36,ref,17,BLUE)
        return y+h

    def band(self, y, heading, body, fill=LIGHT, size=18):
        h = 28 + para_height(heading,INNER-36,20,True) + 7 + para_height(body,INNER-36,size)
        self.rect(MARGIN,y,INNER,h,fill)
        cy = self.para(MARGIN+18,y+14,INNER-36,heading,20,INK,True)
        self.para(MARGIN+18,cy+7,INNER-36,body,size)
        return y+h

    def table(self, y, columns, rows, sizes=None, header_size=18.5, body_size=18.5, highlights=None):
        # columns: (label, width); each row supplies one text string per column.
        assert abs(sum(w for _,w in columns)-INNER)<.1
        hh = max(para_height(h,w-28,header_size,True) for h,w in columns)+26
        self.rect(MARGIN,y,INNER,hh,BLUE,radius=7)
        x = MARGIN
        for heading,w in columns:
            self.para(x+14,y+12,w-28,heading,header_size,WHITE,True)
            x += w
        y += hh
        for i,row in enumerate(rows):
            ss = sizes or [body_size]*len(columns)
            rh = max(para_height(cell,w-28,ss[j],j==0) for j,(cell,(_,w)) in enumerate(zip(row,columns)))+28
            fill = (highlights or {}).get(i,WHITE if i%2==0 else LIGHT)
            self.rect(MARGIN,y,INNER,rh,fill,radius=0)
            x = MARGIN
            for j,(cell,(_,w)) in enumerate(zip(row,columns)):
                self.para(x+14,y+13,w-28,cell,ss[j],INK,j==0)
                if j:
                    self.line(x,y+10,x,y+rh-10,"#d5dcdd",1)
                x += w
            self.line(MARGIN,y+rh,MARGIN+INNER,y+rh,"#d5dcdd",1)
            y += rh
        return y

    def note(self,y,body,size=17,fill=MUTED):
        return self.para(MARGIN,y+15,INNER,body,size,fill)

    def save(self,y):
        height = int(y+29)
        for x0,y0,x1,y1,label in self.bounds:
            if x0 < -1 or y0 < -1 or x1 > WIDTH+1 or y1 > height+1:
                raise ValueError(f"{self.meta['filename']}: out-of-bounds object {label!r}: {(x0,y0,x1,y1)}, H={height}")
        if height > 1180:
            raise ValueError(f"{self.meta['filename']} is too tall for comfortable print reading: {height}")
        description = self.meta['caption'] + " " + " ".join(self.meta['limits'])
        svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {height}" width="{WIDTH}" height="{height}" role="img" aria-labelledby="title desc">
<title id="title">{escape(self.meta['title'])}</title>
<desc id="desc">{escape(description)}</desc>
<rect width="{WIDTH}" height="{height}" rx="15" fill="{PAPER}"/>
{''.join(self.parts)}
</svg>'''
        ET.fromstring(svg)
        (OUT/self.meta['filename']).write_text(svg,encoding="utf-8")
        self.meta.update(width=WIDTH,height=height,text_lines=sum(1 for *_,label in self.bounds if label not in {"line","path","rectangle","circle","arrow"}))
        CATALOG.append(self.meta)


def book_map():
    c = Canvas("leviticus-book-map.svg","Leviticus: the shape of the book",
        "A chapter map of worship, priesthood, purity, holiness, and life in the land.",
        "Eight reading units cover all twenty-seven chapters; chapter 16 brings the sanctuary-cleansing rites into focus.",
        ["Leviticus 1–27"],[],"structure map",
        ["This is an editorial reading outline, not an inspired division, dated timeline, or travel map."])
    y=c.y
    groups=[(1,7,"Offerings","Approaching God through the sacrifices He prescribes.",BLUE),
            (8,10,"Priests begin their service","Consecration, accepted worship, and a warning about unauthorized fire.",GREEN),
            (11,15,"Clean and unclean","Food, childbirth, skin and garment conditions, houses, and discharges.",BLUE),
            (16,16,"The Day of Atonement","The high priest, the sanctuary, the people, and the two goats.",GOLD),
            (17,22,"Holiness in daily life","Blood, marriage, neighbors, worship, and the priestly household.",GREEN),
            (23,23,"The appointed times","The weekly Sabbath and the LORD’s annual observances.",GOLD),
            (24,26,"Community, land, and covenant","Lamp and bread; justice; Sabbath years; Jubilee; blessings and discipline.",BLUE),
            (27,27,"Vows and devoted things","Valuations, redemption, firstlings, devoted property, and tithes.",GREEN)]
    cw=INNER/27
    for start,end,_,_,col in groups:
        for chapter in range(start,end+1):
            x=MARGIN+(chapter-1)*cw
            c.rect(x,y,cw-1,37,col,radius=2)
            c.text(x+(cw-1)/2,y+25,chapter,16,WHITE,True,"middle")
    y+=53
    for start,end,title,body,col in groups:
        label=str(start) if start==end else f"{start}–{end}"
        h=max(77,28+para_height(body,INNER-341,18.5),28+para_height(title,222,19,True))
        c.rect(MARGIN,y,INNER,h,WHITE)
        c.rect(MARGIN,y,87,h,col,radius=8)
        c.text(MARGIN+43.5,y+h/2+7,label,23,WHITE,True,"middle")
        c.para(137,y+14,222,title,19,INK,True)
        c.para(373,y+14,INNER-341,body,18.5)
        y+=h+9
    y=c.note(y,"Reading question: How may a holy God dwell among a people who need cleansing? Follow the movement from prescribed worship to a holy way of life. Leviticus 11:44–45; 16:16; 19:2; 26:11–12.")
    c.save(y)


def five_offerings():
    c=Canvas("leviticus-five-offerings.svg","The five principal offerings",
        "Read the prescribed gift and ritual before assigning a typological meaning.",
        "The five familiar offering categories differ in their materials, purposes, and treatment; the text also provides specific alternatives.",
        ["Leviticus 1–7"],[1,2,3],"comparison table",
        ["The table is a guide to the principal laws, not a complete list of every occasion or exception.","Leviticus 4:31 describes sin-offering fat as a sweet savour; the usual sweet/non-sweet shorthand is not an absolute textual division.","Leviticus 5:1–13 uses trespass language while prescribing sin offerings, including a flour alternative."])
    y=c.table(c.y,[("Offering",174),("Prescribed gift",246),("Main emphasis",225),("Distinguishing feature",251)],[
        ("BURNT\nLeviticus 1", "Unblemished male cattle or flock animal; turtledoves or young pigeons.", "Accepted approach and atonement (1:4).", "Animal portions consumed on the altar; no shared meal."),
        ("MEAT / GRAIN\nLeviticus 2", "Fine flour, oil, and frankincense; prepared grain forms.", "A gift with a memorial portion offered to God.", "No blood in this rite. Salt required; leaven and honey not burned."),
        ("PEACE\nLeviticus 3; 7", "Unblemished herd or flock animal, male or female.", "Thanksgiving, vow, or voluntary offering.", "Fat to the altar; priestly portions and a regulated meal."),
        ("SIN\nLeviticus 4–5", "Animal depends on case; birds or flour for specified poor persons.", "Atonement and forgiveness for the stated offenses.", "Blood placement and who may eat vary with the case."),
        ("TRESPASS\nLeviticus 5–7", "An unblemished ram in the laws of 5:14–6:7.", "Atonement for the stated guilt and violations.", "Restitution plus a fifth where prescribed; see 5:16; 6:5.")
    ])
    y=c.band(y+18,"Two reading safeguards","KJV “meat offering” here means a grain gift. The categories are useful, but do not erase the wording or exceptions of each passage.",PALE_GOLD)
    y=c.note(y,"Check the details: Leviticus 4:31 calls sin-offering fat a “sweet savour.” Leviticus 5:6–13 includes a sin offering within trespass language and permits flour when even birds are beyond the offerer’s means.")
    c.save(y)


def blood_and_portions():
    c=Canvas("leviticus-blood-and-portions.svg","Where do the blood and portions go?",
        "Different sacrifices distribute blood, altar portions, and food differently.",
        "A ritual comparison distinguishes blood at the outer altar, blood brought toward the sanctuary, altar burning, outside-camp burning, and priestly or shared food.",
        ["Leviticus 1–7"],[4,5,6,7],"ritual comparison table",
        ["This summarizes representative rites; the bird burnt offering and the poor person’s flour sin offering have distinct procedures.","A sin offering whose blood is brought into the sanctuary is not eaten (Leviticus 6:30)."])
    y=c.table(c.y,[("Offering / case",186),("Blood",236),("Burned",229),("Food or retained portion",245)],[
        ("BURNT\n1:5–9; 7:8","Cattle / flock: around the burnt-offering altar.","The prepared animal on the altar.","No sacrificial meal; the priest receives the hide."),
        ("GRAIN\n2:1–3; 6:23","None in the grain rite.","Memorial portion. A priest’s own grain offering is all burned.","Remainder for priests, except the priest’s own offering."),
        ("PEACE\n3; 7:11–34","Around the burnt-offering altar.","Specified fat and organs.","Breast and right shoulder for priests; clean participants eat."),
        ("Sin: priest / congregation\n4:3–21","Before the veil and on incense-altar horns; rest at outer altar base.","Fat on altar; carcass outside the camp.","Not eaten: sanctuary-blood rule (6:30)."),
        ("Sin: ruler / common person\n4:22–35; 6:26–29","On burnt-offering altar horns; rest at its base.","Specified fat on the altar.","Priestly eating in the holy place, under the stated rules."),
        ("TRESPASS\n7:1–7","Around the burnt-offering altar.","Specified fat and organs.","Male priests eat in a holy place.")
    ],body_size=18)
    y=c.note(y,"Do not turn this table into a rule that every individual sin-offering rite sheds blood: Leviticus 5:11–13 expressly permits a flour sin offering. Bird burnt offerings also differ from cattle and flock procedures (1:14–17).")
    c.save(y)


def ritual_roles():
    c=Canvas("leviticus-ritual-roles.svg","Who does what in a burnt offering?",
        "The cattle rite of Leviticus 1:3–9; preparation actions are grouped by role.",
        "Two lanes distinguish the worshipper’s stated actions from the priests’ handling of blood, altar preparation, and altar burning.",
        ["Leviticus 1:3–9","Leviticus 1:14–17","Leviticus 2:1–3"],[1,6],"two-lane ritual sequence",
        ["This cattle procedure is not a universal template for every offering.","The hand on the head is stated with acceptance and atonement in 1:4; the diagram does not assume that every hand-laying text explicitly describes transfer of sins."])
    y=c.y
    lane_w=412; left=71; right=516
    c.rect(left,y,lane_w,48,BLUE); c.rect(right,y,lane_w,48,GREEN)
    c.text(left+lane_w/2,y+31,"WORSHIPPER",20,WHITE,True,"middle")
    c.text(right+lane_w/2,y+31,"AARON’S SONS / PRIESTS",20,WHITE,True,"middle")
    y+=65
    steps=[
        ("Bring; lay a hand","An unblemished male is brought to the door; the offerer lays his hand on its head.","Leviticus 1:3–4",0),
        ("Kill; present the blood","The offerer kills the bullock; the priests bring the blood and sprinkle it around the altar.","Leviticus 1:5",2),
        ("Prepare the animal","Flay and cut it into pieces; wash the inward parts and legs.","Leviticus 1:6, 9",0),
        ("Prepare the altar; burn","Priests arrange fire, wood, and parts; the priest burns the offering on the altar.","Leviticus 1:7–9",1)]
    row_heights=[max(131,c.card_height(INNER-39 if side==2 else lane_w,head,body,ref,18.5)) for head,body,ref,side in steps]
    c.line(48,y+23,48,y+sum(row_heights[:-1])+3*17+25,GOLD,3)
    for i,(head,body,ref,side) in enumerate(steps):
        h=row_heights[i]
        c.circle(48,y+25,15,i+1,size=17)
        if side==2:
            c.card(left,y,INNER-39,head,body,ref,fill=PALE_GOLD,accent=GOLD,h=h,size=18.5)
        else:
            x=left if side==0 else right
            c.card(x,y,lane_w,head,body,ref,accent=BLUE if side==0 else GREEN,h=h,size=18.5)
            if i==0:
                c.para(right+22,y+37,lane_w-44,"Blood and altar service belong to the priests.",18,MUTED)
        y+=h+17
    y=c.band(y+2,"Why the qualification matters","Birds: the priest performs the distinctive head-and-blood procedure (1:14–17). Grain: the worshipper brings the gift and the priest burns its memorial; there is no slaughter (2:1–3).",LIGHT,18)
    c.save(y)


def holiness_and_cleanness():
    c=Canvas("leviticus-holiness-and-cleanness.svg","Two distinctions, not one scale",
        "Leviticus 10:10 distinguishes holy / unholy and clean / unclean.",
        "Consecration and ritual cleanness answer different questions. Ordinary bodily events may require purification without implying a personal moral offense.",
        ["Leviticus 10:10–11","Leviticus 11:24–28","Leviticus 12","Leviticus 15:31","Leviticus 16:16","Leviticus 21:22","Leviticus 22:1–9"],[10,11,12,15],"conceptual distinction diagram",
        ["Common here explains the KJV contrast unholy; it does not mean morally evil in every use.","The chart does not portray defiled holy things as an acceptable condition; sanctuary defilement requires cleansing.","Ritual classification is not a modern medical diagnosis or a measure of a person’s dignity."])
    y=c.y
    c.para(MARGIN,y,INNER,"1  STATUS: set apart for God?",21,INK,True); y+=40
    h=max(c.card_height(300,"COMMON / ORDINARY","Not consecrated for sacred use."),c.card_height(300,"HOLY / CONSECRATED","Set apart for God’s service."))
    c.card(MARGIN,y,300,"COMMON / ORDINARY","Not consecrated for sacred use.",fill=LIGHT,h=h)
    c.card(628,y,300,"HOLY / CONSECRATED","Set apart for God’s service.",fill=PALE_GOLD,accent=GOLD,h=h)
    c.line(351,y+h/2,608,y+h/2,arrow=True)
    c.para(366,y+h/2-50,228,"consecration",18,BLUE,True,align="middle")
    y+=h+31
    c.para(MARGIN,y,INNER,"2  CONDITION: fit for the stated ritual access?",21,INK,True); y+=40
    h=max(c.card_height(300,"UNCLEAN","Restricted until the required cleansing is complete."),c.card_height(300,"CLEAN","Eligible under the applicable worship rules."))
    c.card(MARGIN,y,300,"UNCLEAN","Restricted until the required cleansing is complete.",fill=LIGHT,h=h)
    c.card(628,y,300,"CLEAN","Eligible under the applicable worship rules.",fill=PALE_GREEN,accent=GREEN,h=h)
    c.line(351,y+h/2,608,y+h/2,arrow=True)
    c.para(366,y+h/2-65,228,"washing, waiting,\nand prescribed rites",18,BLUE,True,align="middle")
    y+=h+28
    y=c.table(y,[("Example",256),("What the distinction prevents",640)],[
        ("Childbirth / discharges\nLeviticus 12; 15","Ritual uncleanness is not, by itself, a charge that the person committed a moral offense."),
        ("A priest becomes unclean\nLeviticus 22:1–9","Consecrated office does not remove the requirement for cleansing before holy food is eaten."),
        ("A defiled sanctuary\nLeviticus 16:16","What belongs to God can be defiled by Israel’s uncleanness and must be cleansed.")
    ],body_size=18.5)
    y=c.note(y,"Moral disobedience and deliberate profaning remain serious matters. The distinction guards careful reading; it does not make sin harmless. Leviticus 15:31; 19:1–18; 22:2, 9.")
    c.save(y)


def priestly_service():
    c=Canvas("leviticus-priestly-service.svg","Priestly service: preparation and boundaries",
        "Chapters 8–10 move from consecration to service, then to judgment and instruction.",
        "A three-stage inauguration sequence is paired with a conceptual diagram of access to the tabernacle and the inner sanctuary.",
        ["Leviticus 8–10","Leviticus 16:2–4, 12–17, 34","Leviticus 21:17–23","Hebrews 9:6–7"],[8,9,10,21],"sequence and access schematic",
        ["Access bands are conceptual, not an architectural plan or scale drawing.","Once yearly describes the annual inner-sanctuary rite, not a claim of exactly one physical entry during that day.","The warning about wine in Leviticus 10:8–11 does not prove intoxication caused Nadab and Abihu’s deaths."])
    y=c.y
    cards=[("CHAPTER 8","Seven days of consecration","Moses washes, clothes, anoints, and offers sacrifices. Aaron and his sons remain at the door.","8:1–13, 30–36",BLUE),
           ("CHAPTER 9","The eighth day: service","Aaron offers for himself and the people. God’s glory appears; fire consumes the offering.","9:1–7, 22–24",GREEN),
           ("CHAPTER 10","Unauthorized fire","Nadab and Abihu die. Priests must distinguish, guard holiness, and teach God’s statutes.","10:1–11",RED)]
    cw=(INNER-36)/3
    hs=[c.card_height(cw,head+"\n"+sub,body,ref,18) for head,sub,body,ref,col in cards]
    h=max(hs)
    for i,(head,sub,body,ref,col) in enumerate(cards):
        c.card(MARGIN+i*(cw+18),y,cw,head+"\n"+sub,body,ref,accent=col,h=h,size=18)
    y+=h+27
    c.para(MARGIN,y,INNER,"ACCESS TO GOD’S PRESENCE",21,INK,True); y+=41
    c.rect(MARGIN,y,INNER,290,LIGHT)
    c.para(MARGIN+18,y+15,INNER-36,"Worshippers bring prescribed gifts to the door.",20,INK,True)
    c.para(MARGIN+18,y+48,INNER-36,"Leviticus 1:3; 8:3–4",17,BLUE)
    c.rect(MARGIN+52,y+85,INNER-104,184,WHITE,BLUE)
    c.para(MARGIN+70,y+100,INNER-140,"Priests carry out their regular sanctuary service.",19,INK,True)
    c.para(MARGIN+70,y+130,INNER-140,"Hebrews 9:6; Leviticus 24:1–9",17,BLUE)
    c.rect(MARGIN+105,y+167,INNER-210,83,PALE_GOLD,GOLD)
    c.para(MARGIN+123,y+180,INNER-246,"Within the veil: the high priest, under the annual rite.",18.5,INK,True)
    c.para(MARGIN+123,y+212,INNER-246,"Leviticus 16:2, 12–17, 34; Hebrews 9:7",17,BLUE)
    y+=308
    y=c.band(y,"Service restrictions do not define a person’s worth","Leviticus 21:17–23 limits certain altar and veil duties for Aaron’s descendants with blemishes, while 21:22 still permits them to eat the holy and most holy food.",PALE_GREEN,18)
    c.save(y)


def examination():
    c=Canvas("leviticus-examination.svg","Examination and re-examination",
        "A selected skin-condition case in Leviticus 13:1–8; follow the priest’s decisions.",
        "The diagram follows the initial white-spot case, including seven-day observation, a second seven-day period, and later re-examination if spreading occurs.",
        ["Leviticus 13:1–8","Leviticus 13:9–44","Leviticus 13:47–59"],[13],"branching decision flow",
        ["This diagram covers only Leviticus 13:1–8, not every skin, hair, burn, garment, or house case.","KJV leprosy here must not be automatically equated with a single modern disease.","This is an ancient priestly classification diagram, not modern medical advice."])
    y=c.y
    c.card(220,y,520,"A person is brought to the priest","A rising, scab, or bright spot is examined.","Leviticus 13:1–3",fill=LIGHT)
    y+=c.card_height(520,"A person is brought to the priest","A rising, scab, or bright spot is examined.","Leviticus 13:1–3")+23
    h=max(c.card_height(428,"White hair + deeper appearance","The priest pronounces the person unclean.","13:3",18),c.card_height(428,"Not deeper + hair not white","The person is shut up for seven days.","13:4",18))
    c.path([(480,y-23),(480,y-10),(246,y-10),(246,y-1)])
    c.path([(480,y-10),(714,y-10),(714,y-1)])
    c.card(MARGIN,y,428,"White hair + deeper appearance","The priest pronounces the person unclean.","13:3",PALE_RED,RED,h,18)
    c.card(500,y,428,"Not deeper + hair not white","The person is shut up for seven days.","13:4",LIGHT,BLUE,h,18)
    y+=h+23
    h=c.card_height(428,"Day 7: unchanged; not spreading","The priest shuts the person up seven more days.","13:5",18)
    c.line(714,y-22,714,y-2,arrow=True)
    c.card(500,y,428,"Day 7: unchanged; not spreading","The priest shuts the person up seven more days.","13:5",LIGHT,BLUE,h,18)
    c.para(47,y+24,392,"Observation is part of the law. The priest does not treat every mark as an immediate verdict of uncleanness.",19,MUTED)
    y+=h+23
    h=c.card_height(428,"Day 14: dimmed; not spreading","Pronounced clean as a scab; the person washes his clothes.","13:6",18)
    c.line(714,y-22,714,y-2,arrow=True)
    c.card(500,y,428,"Day 14: dimmed; not spreading","Pronounced clean as a scab; the person washes his clothes.","13:6",PALE_GREEN,GREEN,h,18)
    c.para(47,y+26,392,"The named signs and decisions belong to this particular case. Other conditions receive other instructions.",19,MUTED)
    y+=h+23
    c.path([(714,y-22),(714,y-10),(480,y-10),(480,y-2)])
    y=c.card(220,y,520,"If spreading appears afterward","The priest examines again and pronounces the person unclean.","13:7–8",PALE_RED,RED,size=18)
    y=c.note(y,"Scope: the other cases in 13:9–44 and the garment rules in 13:47–59 must be read separately. This figure is a reading aid for the KJV text, not a diagnostic tool.")
    c.save(y)


def restoration():
    c=Canvas("leviticus-restoration.svg","From healing to restored worship",
        "Leviticus 14:1–32: the prescribed cleansing after the condition has healed.",
        "The rite moves from examination outside the camp to the bird ceremony, washing and waiting, and the eighth-day offerings.",
        ["Leviticus 14:1–32","Leviticus 14:33–57"],[14],"staged restoration flow",
        ["Healing precedes the cleansing rite; the ceremony is not presented as a modern medical treatment.","The house laws in 14:33–57 are a separate case.","The released live bird is part of the purification rite; detailed Christological assignments beyond explicit New Testament teaching are typological inference."])
    y=c.y
    steps=[
        ("OUTSIDE THE CAMP","The priest goes out and sees that the condition is healed.","14:2–3"),
        ("TWO BIRDS; SEVEN SPRINKLINGS","One clean bird is killed over running water in an earthen vessel. The living bird, cedar, scarlet, and hyssop are dipped; the person is sprinkled seven times; the live bird is released.","14:4–7"),
        ("WASH; SHAVE; ENTER THE CAMP","Wash clothes, shave, and bathe. The person may enter the camp but remains outside his own tent seven days.","14:8"),
        ("ON THE SEVENTH DAY","Shave again, including head, beard, and eyebrows; wash clothes and bathe.","14:9"),
        ("ON THE EIGHTH DAY","Bring the prescribed offerings. Blood and oil are put on the right ear, right thumb, and right great toe; the remaining oil is put on the head.","14:10–20")]
    x=82; w=846
    for i,(head,body,ref) in enumerate(steps):
        h=c.card_height(w,head,body,ref,18.5)
        c.circle(48,y+27,15,i+1,size=17)
        c.card(x,y,w,head,body,ref,fill=PALE_GOLD if i==4 else WHITE,accent=GOLD if i==4 else BLUE,size=18.5)
        if i<len(steps)-1: c.line(48,y+43,48,y+h+10,arrow=True)
        y+=h+17
    y=c.band(y,"Provision for poverty","The reduced offering still includes a lamb for the trespass offering, flour, and oil; two birds replace the other two lambs. The same eighth-day blood-and-oil pattern remains (14:21–32).",PALE_GREEN,18)
    c.save(y)


def day_of_atonement():
    c=Canvas("leviticus-day-of-atonement.svg","The Day of Atonement: one rite, two goats",
        "Seventh month, tenth day • an annual cleansing of sanctuary and people (Leviticus 16).",
        "The two goats have complementary roles within the people’s sin-offering provision: blood for sanctuary cleansing and a living goat bearing confessed iniquities away.",
        ["Leviticus 16:1–34","Hebrews 9:7–14, 24–28","Hebrews 13:11–12"],[16],"ritual sequence with parallel roles",
        ["This is a selective ritual sequence, not a count of physical entries into the inner sanctuary.","Leviticus 16 does not identify the scapegoat as Satan.","The Christological comparison rests on Hebrews; the diagram does not treat every ritual detail as independently decoded prophecy."])
    y=c.y
    y=c.band(y,"1  PREPARE AND ASSIGN","Aaron washes and wears linen. The bull is for himself and his house; two goats are taken for the people’s sin offering. Lots distinguish the LORD’s goat and the live scapegoat (16:3–10).",LIGHT,18)
    y+=16
    y=c.band(y,"2  THE PRIEST’S OWN SIN OFFERING","The bull is killed. Incense covers the mercy seat within the veil; the bull’s blood is sprinkled for Aaron and his house (16:11–14).",WHITE,18)
    y+=23
    cw=431
    h=max(c.card_height(cw,"3  THE GOAT THAT IS SLAIN","Its blood is brought within the veil for the people. The holy place, tent, and altar are cleansed from Israel’s uncleanness and transgressions.","16:15–19",18.5),c.card_height(cw,"4  THE GOAT SENT AWAY","After reconciling the sanctuary, Aaron confesses Israel’s iniquities over the live goat. It is sent by a fit man to an uninhabited land.","16:20–22",18.5))
    c.card(MARGIN,y,cw,"3  THE GOAT THAT IS SLAIN","Its blood is brought within the veil for the people. The holy place, tent, and altar are cleansed from Israel’s uncleanness and transgressions.","16:15–19",PALE_GOLD,GOLD,h,18.5)
    c.card(497,y,cw,"4  THE GOAT SENT AWAY","After reconciling the sanctuary, Aaron confesses Israel’s iniquities over the live goat. It is sent by a fit man to an uninhabited land.","16:20–22",PALE_GREEN,GREEN,h,18.5)
    c.line(466,y+h/2,491,y+h/2,arrow=True)
    y+=h+18
    y=c.band(y,"5  COMPLETE THE DAY’S SERVICE","Aaron removes the linen, washes, changes garments, and offers burnt offerings. Sin-offering carcasses go outside the camp; the responsible attendants wash (16:23–28).",WHITE,18)
    y+=16
    y=c.band(y,"THE NEW TESTAMENT CONNECTION","Hebrews contrasts the annual rite with Christ’s own blood and His once-for-all accomplishment of eternal redemption (9:7–14, 24–28). Jesus suffered outside the gate (13:11–12).",LIGHT,18)
    y=c.note(y,"Both goats belong to the people’s sin-offering provision (16:5). Cleansing and removal are complementary features of the rite. The yearly observance includes self-affliction and rest (16:29–34).")
    c.save(y)


def feast_calendar():
    c=Canvas("leviticus-feast-calendar.svg","The appointed times in Leviticus 23",
        "Use the chapter’s own numbered months and counting instructions.",
        "Seven annual observances are arranged by their stated dates or counting basis; the weekly Sabbath is shown separately.",
        ["Leviticus 23:1–44"],[23],"calendar comparison table",
        ["The wave-sheaf date is stated relative to the Sabbath; the chart does not silently choose among disputed calendar interpretations.","This is not a conversion to Gregorian dates, a rapture timetable, or a prediction for a modern year.","The eighth-day assembly is distinguished from the seven days of Tabernacles."])
    y=c.band(c.y,"WEEKLY RHYTHM: THE SABBATH","Six days for work; the seventh is a Sabbath of rest and a holy convocation (23:3). This stands before the annual observances.",LIGHT,18)
    y=c.table(y+20,[("Annual observance",248),("When the text places it",312),("What to notice",336)],[
        ("1  PASSOVER\n23:4–5","Month 1, day 14, at even.","The LORD’s Passover precedes the seven days of unleavened bread."),
        ("2  UNLEAVENED BREAD\n23:6–8","Month 1, day 15; seven days.","Holy convocations on the first and seventh days."),
        ("3  FIRSTFRUITS SHEAF\n23:9–14","The morrow after the Sabbath; at the beginning of harvest.","The priest waves the first sheaf; the text gives no numbered day here."),
        ("4  WEEKS / PENTECOST\n23:15–22","Count fifty days from the wave-sheaf day; seven complete Sabbaths.","A new grain offering: two wave loaves baked with leaven."),
        ("5  TRUMPETS\n23:23–25","Month 7, day 1.","A memorial of blowing of trumpets and a holy convocation."),
        ("6  DAY OF ATONEMENT\n23:26–32","Month 7, day 10; evening of the ninth to the next evening.","Afflict your souls; do no work. Compare the rite in chapter 16."),
        ("7  TABERNACLES\n23:33–43","Month 7, day 15; seven days, then an eighth-day assembly.","Dwell in booths; remember Israel’s deliverance and wilderness dwelling.")
    ],body_size=18)
    y=c.note(y,"The common spring / autumn grouping is a reading aid. Firstfruits and Weeks are tied to harvest and counting; the later observances have dates in month 7. Modern civil calendars should not replace these textual anchors.")
    c.save(y)


def feasts_and_fulfillment():
    c=Canvas("leviticus-feasts-and-fulfillment.svg","Feasts and fulfillment: weigh each connection",
        "Explicit interpretation, historical connection, and future inference are different kinds of evidence.",
        "The chart identifies direct New Testament Christology and future prophetic statements while distinguishing the guide’s dispensational synthesis from explicit feast identifications.",
        ["Leviticus 23","1 Corinthians 5:7–8","1 Corinthians 15:20–23","Acts 2:1–4","1 Thessalonians 4:16–17","Hebrews 9:7–14","Romans 11:25–29","Zechariah 12:10","Zechariah 14:16–19"],[23],"evidence comparison table",
        ["The preferred pretribulational, premillennial reading is a synthesis, not a claim that Leviticus 23 explicitly dates the rapture.","An explicit resurrection firstfruits image does not, by itself, settle all ancient calendar questions.","The future significance of Atonement for Israel is an association across passages, distinct from Hebrews’ direct explanation of Christ’s sacrifice."])
    y=c.table(c.y,[("Observance",181),("Biblical connection",435),("How strongly is it stated?",280)],[
        ("PASSOVER","Christ is called our Passover, sacrificed for us.\n1 Corinthians 5:7","EXPLICIT CHRISTOLOGY"),
        ("UNLEAVENED BREAD","Keep the feast with sincerity and truth, not malice and wickedness.\n1 Corinthians 5:8","EXPLICIT APOSTOLIC APPLICATION"),
        ("FIRSTFRUITS","The risen Christ is the firstfruits of those who slept.\n1 Corinthians 15:20–23","EXPLICIT RESURRECTION IMAGE"),
        ("WEEKS / PENTECOST","The Spirit is given when Pentecost is fully come.\nActs 2:1–4","EXPLICIT HISTORICAL CONNECTION"),
        ("TRUMPETS","The rapture includes a trumpet. Equating it with this feast adds a typological inference.\n1 Thessalonians 4:16–17","PROPOSED FUTURE ASSOCIATION"),
        ("ATONEMENT","Hebrews explains Christ’s better sacrifice. Israel’s future repentance is a further association.\nHebrews 9; Zechariah 12:10; Romans 11:25–29","EXPLICIT CHRISTOLOGY; FUTURE LINK INFERRED"),
        ("TABERNACLES","Nations come to worship the King and keep the feast.\nZechariah 14:16–19","EXPLICIT FUTURE OBSERVANCE")
    ],body_size=18)
    y=c.band(y+19,"Use the pattern without turning it into a date","The guide favors a future kingdom and the gathering of the Church before the tribulation. Neither that framework nor this chart supplies a feast-day prediction for Christ’s return.",PALE_GOLD,18)
    c.save(y)


def sabbath_and_jubilee():
    c=Canvas("leviticus-sabbath-and-jubilee.svg","Sabbath rhythms and the Jubilee",
        "The text states a seventh day, a seventh year, and a fiftieth year.",
        "Nested counting diagrams show six-and-one rhythms and seven sabbaths of years followed by the sanctified fiftieth year, with the stated agricultural provision.",
        ["Leviticus 23:3","Leviticus 25:1–22","Deuteronomy 15:1–3"],[25],"counting and cycle diagram",
        ["This displays the stated forty-nine-year count and fiftieth-year Jubilee; it does not settle disputed reconstructions of how subsequent cycles were counted.","No historical starting date or modern Jubilee date is asserted.","The seventh-year debt release in Deuteronomy 15 is distinct from Leviticus 25’s Jubilee laws."])
    y=c.y
    for title,unit,ref in [("A WEEK OF DAYS","DAY","Leviticus 23:3"),("A WEEK OF YEARS","YEAR","Leviticus 25:1–7")]:
        c.para(MARGIN,y,INNER,title,21,INK,True); y+=38
        bw=(INNER-6*10)/7
        for i in range(7):
            x=MARGIN+i*(bw+10)
            c.rect(x,y,bw,87,PALE_GOLD if i==6 else LIGHT)
            c.text(x+bw/2,y+31,f"{unit} {i+1}",17.5,INK,True,"middle")
            c.para(x+7,y+46,bw-14,"REST" if i==6 else "work" if unit=="DAY" else "cultivate",17,BLUE,False,"middle")
        c.para(MARGIN,y+97,INNER,ref,17,BLUE)
        y+=137
    c.para(MARGIN,y,INNER,"SEVEN SABBATHS OF YEARS",21,INK,True); y+=39
    bw=(INNER-6*10)/7
    for i in range(7):
        x=MARGIN+i*(bw+10)
        c.rect(x,y,bw,76,LIGHT)
        c.text(x+bw/2,y+29,f"{i*7+1}–{(i+1)*7}",22,INK,True,"middle")
        c.text(x+bw/2,y+55,"7 years",17,BLUE,False,"middle")
    y+=94
    c.para(MARGIN,y,INNER,"7 × 7 = 49 years counted  →  Sanctify the 50th year",23,INK,True,align="middle")
    y+=51
    y=c.band(y,"JUBILEE: RETURN AND RELEASE UNDER THE STATED LAWS","Sound the trumpet on the Day of Atonement, month 7, day 10. Proclaim liberty; return to family and possession. The land rests (25:8–13). The detailed property and servant rules supply the limits.",PALE_GOLD,18)
    y+=17
    y=c.table(y,[("Provision before the land rests",300),("What the text promises",596)],[
        ("The sixth year\n25:20–22","God commands a blessing sufficient for three years. The people eat the old crop until the new harvest is available."),
        ("Debt release is a distinct law\nDeuteronomy 15:1–3","The seventh-year release of debts should not be silently relabeled as a universal Jubilee cancellation.")
    ],body_size=18)
    y=c.note(y,"Counting limit: the relationship between successive Jubilee cycles is debated. This figure shows the wording of Leviticus 25:8–10 and makes no claim about a currently identifiable Jubilee year.")
    c.save(y)


def redemption():
    c=Canvas("leviticus-redemption.svg","Redemption: what returns, and on what terms?",
        "Leviticus 25 regulates particular kinds of property and Israelite service.",
        "A comparison of land, houses, and service shows why the Jubilee is not a blanket rule that every possession, every servant, and every debt is released in the same way.",
        ["Leviticus 25:23–55","Leviticus 27:16–25","Ruth 4:3–17","Hebrews 2:14–17","1 Peter 1:18–19","Galatians 3:13–14"],[25,27],"legal distinctions and typology table",
        ["The chart describes ancient Israelite covenant law; it does not endorse the institution of slavery.","Foreign bondservants in 25:44–46 are not included in the same Israelite Jubilee-release rule.","Vowed fields in Leviticus 27 have additional rules and must not be treated as ordinary land sales.","The Christ connection is theological typology supported by the cited New Testament texts, not an exact identity of every civil provision."])
    y=c.table(c.y,[("Case",255),("Way back / release",362),("Boundary or exception",279)],[
        ("Ancestral fields\n25:23–28","Kin or owner may redeem; unredeemed land returns at Jubilee.","The land belongs to God; value reflects remaining crop years."),
        ("Village houses\n25:31","Treated like the fields: redemption and Jubilee return.","Distinct from houses inside walled cities."),
        ("Walled-city houses\n25:29–30","Redemption is available for one full year.","After that year, the sale is permanent; no Jubilee return."),
        ("Levites’ city houses\n25:32–34","A continuing right of redemption; Jubilee return.","Their cities’ pasture fields may not be sold."),
        ("Poor Israelites in service\n25:39–43, 47–55","Serve as hired servants; kin or self may redeem from a resident foreigner; Jubilee release.","Foreign bondservants have a different rule (25:44–46).")
    ],body_size=18)
    y+=19
    cw=438
    h=max(c.card_height(cw,"RUTH: REDEMPTION IN A FAMILY","Boaz acquires the family property and takes Ruth as wife; the line leads to David.","Ruth 4:3–17",18),c.card_height(cw,"CHRIST: THE GREATER REDEEMER","He shares our humanity and redeems by His blood from the curse of the law.","Hebrews 2:14–17; 1 Peter 1:18–19; Galatians 3:13–14",18))
    c.card(MARGIN,y,cw,"RUTH: REDEMPTION IN A FAMILY","Boaz acquires the family property and takes Ruth as wife; the line leads to David.","Ruth 4:3–17",LIGHT,BLUE,h,18)
    c.card(490,y,cw,"CHRIST: THE GREATER REDEEMER","He shares our humanity and redeems by His blood from the curse of the law.","Hebrews 2:14–17; 1 Peter 1:18–19; Galatians 3:13–14",PALE_GOLD,GOLD,h,18)
    y+=h
    y=c.note(y,"Read vowed fields separately (Leviticus 27:16–25). These civil distinctions strengthen the reading of redemption imagery without making every feature of Ruth or Leviticus an explicit prediction of Christ.")
    c.save(y)


def covenant_outcomes():
    c=Canvas("leviticus-covenant-outcomes.svg","Leviticus 26: covenant outcomes",
        "The chapter sets obedience, escalating refusal, and covenant remembrance in relation.",
        "A branching comparison follows blessings for obedience, increasingly severe covenant discipline after repeated refusal, and the promises of covenant remembrance.",
        ["Leviticus 26:1–46","2 Chronicles 36:20–21","Romans 11:25–29"],[26],"branching covenant sequence",
        ["The sanctions address Israel under the covenant; the chart does not turn them into a mechanical promise of wealth or health to every believer.","The repeated sevenfold language is not, by itself, a formula for assigning modern prophetic dates.","The future national-restoration connection is the guide’s dispensational reading in conversation with Romans 11; it is distinguished from the direct statements of Leviticus 26."])
    y=c.y
    left=32; lw=292; right=351; rw=577
    ly=c.card(left,y,lw,"IF ISRAEL WALKS IN GOD’S STATUTES","Rain in season; abundant produce (26:4–5).\nPeace; enemies defeated (26:6–8).\nFruitfulness; covenant established (26:9–10).\nGod’s dwelling; fellowship and freedom (26:11–13).","",PALE_GREEN,GREEN,size=18.5)
    ly=c.para(left+18,ly+23,lw-36,"The chapter begins with loyalty to the LORD: no idols; keep His Sabbaths; reverence His sanctuary (26:1–2).",18,MUTED)
    c.para(left+18,ly+21,lw-36,"Sevenfold language recurs in the warnings (26:18, 21, 24, 28).",18,MUTED)
    stages=[("REFUSAL","Terror, disease, enemies eating the crop, and defeat.","26:14–17"),
            ("STILL WILL NOT HEARKEN","Pride broken; sky and earth unyielding; strength spent in vain.","26:18–20"),
            ("WALKING CONTRARY","Wild beasts, bereavement, reduced numbers, and desolate roads.","26:21–22"),
            ("NOT REFORMED","Sword, pestilence, enemy power, and bread rationed by weight.","26:23–26"),
            ("CONTINUING CONTRARY","Siege horrors; ruined worship sites; desolation, scattering, and the land’s rest.","26:27–39")]
    ry=y
    for i,(head,body,ref) in enumerate(stages):
        h=62+para_height(body,rw-36,18)
        c.rect(right,ry,rw,h,WHITE if i<4 else PALE_RED)
        c.rect(right,ry,5,h,RED,radius=0)
        c.text(right+18,ry+32,head,19,INK,True)
        c.text(right+rw-18,ry+32,ref,17,BLUE,False,"end")
        c.para(right+18,ry+45,rw-36,body,18)
        if i<4: c.line(right+rw/2,ry+h+1,right+rw/2,ry+h+14,arrow=True)
        ry+=h+17
    y=ry+4
    y=c.band(y,"CONFESSION, HUMILITY, AND COVENANT REMEMBRANCE","When they confess and their uncircumcised hearts are humbled, God remembers His covenant with Jacob, Isaac, and Abraham, and the land (26:40–42). Even in enemy lands He will not utterly destroy them or break His covenant (26:44–45).",PALE_GOLD,18)
    y=c.note(y,"Later Scripture: 2 Chronicles 36:20–21 connects exile with the land’s Sabbaths. The guide reads Romans 11:25–29 as supporting Israel’s future restoration; this is a canonical connection, not a date calculation from “seven times.”")
    c.save(y)


def and_hebrews():
    c=Canvas("leviticus-and-hebrews.svg","Leviticus and the better work of Christ",
        "Let the New Testament identify the central fulfillment of the sacrificial patterns.",
        "Six explicit comparisons in Hebrews connect Levitical priesthood and sacrifice to the living High Priest, His own blood, heavenly access, and His once-for-all offering.",
        ["Leviticus 4:11–12","Leviticus 16","Hebrews 7:23–28","Hebrews 9:1–14, 24–28","Hebrews 10:1–22","Hebrews 13:11–13"],[16,17],"canonical comparison table",
        ["The comparisons are anchored in Hebrews; they do not license an invented prophetic meaning for every material, number, or movement.","The Levitical rites had their commanded covenant function, while Hebrews distinguishes that function from Christ’s completed work."])
    y=c.table(c.y,[("Levitical pattern",323),("Christ and His work",353),("Hebrews makes the connection",220)],[
        ("Priests die and are replaced; the high priest offers for his own sins.\nLeviticus 16:6, 11","Jesus lives to intercede. He is holy and undefiled and needs no offering for His own sin.","7:23–28"),
        ("The annual rite is repeated; sacrifices do not perfect the conscience.\nLeviticus 16:34","Christ offers Himself once; His people are sanctified through that offering.","9:9; 10:1–14"),
        ("Animal blood serves the commanded purification rites.\nLeviticus 16:14–19","His own blood obtains eternal redemption and purges the conscience.","9:12–14"),
        ("An earthly sanctuary; restricted entry within the veil.\nLeviticus 16:2, 12–17","Christ enters heaven itself, appearing in God’s presence for us.","9:1–8, 24"),
        ("The bodies of these sin offerings are burned outside the camp.\nLeviticus 4:11–12; 16:27","Jesus suffers outside the gate to sanctify the people by His own blood.","13:11–13"),
        ("Approach is regulated by priesthood, cleansing, and sacrifice.\nLeviticus 16","Believers draw near with confidence through Jesus’ blood and their great High Priest.","10:19–22")
    ],body_size=18.5)
    y=c.band(y+19,"The interpretive center","Read the shadows in light of the Son. Hebrews supplies firm Christological ground while leaving room to label more detailed devotional correspondences as inference.",PALE_GOLD,18)
    c.save(y)


GUIDE_INTRO = """# Leviticus Visual Atlas

Bible Study Guide · edition 1.3.0

This atlas contains fifteen original, editable SVG teaching visuals. It is designed for the offline HTML guide and the printed PDF. The charts explain textual structure, ritual sequence, comparisons, distinctions, and explicitly supported connections to Christ. They are not copied from a teacher’s published chart or notes. The complete generator and the source text are included in the package.

## Reading conventions

- **KJV source:** `source/data/TEXT-PCE.txt`, the bundled Pure Cambridge Edition text. Chart prose is original editorial paraphrase; references direct readers to the full text. Quotation marks identify brief exact phrases where used.
- **Theological framework:** the guide favors dispensational, pretribulational, premillennial interpretation. Explicit biblical identifications are distinguished from typological proposals and future associations. A diagram does not convert an inference into an explicit statement of Scripture.
- **Typography and color:** DejaVu Sans with the established ink, blue, green, and gold guide palette. Color supports the labels; meaning does not depend on color alone. Each SVG contains a title and accessible description.
- **Map restraint:** Leviticus is not a travel narrative. No fabricated route map is added. The priestly access graphic is a conceptual schematic, while the existing tabernacle illustration can supply spatial orientation.
- **Numbering:** verse and chapter numbers are modern navigation aids. The chapter-range outline is an editorial reading structure. The annual feast chart follows the text’s own month numbers and counting instructions.

## Rebuild and inspect

```bash
python source/scripts/make_leviticus_visuals.py
python source/scripts/make_leviticus_visuals.py --render-dir /tmp/leviticus-atlas
```

The generator uses Pillow to measure text against the bundled DejaVu fonts. It checks every text line and drawn element against the final SVG viewBox, parses each SVG as XML, and rejects figures that become excessively tall for the PDF layout. The optional preview step uses PyMuPDF to rasterize the final SVG files for inspection. No network connection is needed to rebuild the charts.

The SVGs preserve real text and vector geometry. Each file can be edited independently; rerunning the generator restores the scripted source version. `source/data/leviticus-visuals.json` records captions, Scripture bases, suggested chapter placements, chart types, interpretive limits, and dimensions.

## Teaching the atlas

"""


EXPLANATIONS = {
"leviticus-book-map.svg": "Use the chapter strip to keep the detailed laws inside the book’s larger movement. The eight units cover all twenty-seven chapters. Chapter 16 is highlighted for its subject, not as a claim that every other chapter forms a formally proven literary chiasm.",
"leviticus-five-offerings.svg": "Begin with materials, purpose, and distinguishing features. Do not start by assigning one doctrinal label to each sacrifice and forcing every verse into it. KJV ‘meat’ in the grain laws is food, not necessarily animal flesh. Leviticus 4:31 and 5:1–13 prevent two common overstatements about sweet savour and sin/trespass terminology.",
"leviticus-blood-and-portions.svg": "Ask where the blood goes, what is burned, and who may eat. These are separate questions. Burning on the altar and burning outside the camp have different places in the rite. The prohibition on eating an offering whose blood enters the sanctuary is explicit in Leviticus 6:30. The poor person’s flour sin offering is an express exception to an overly simple blood-only ritual summary.",
"leviticus-ritual-roles.svg": "Read vertically to see why the offerer is not a spectator and why the priest’s role remains distinct. This chart is expressly confined to the cattle burnt offering. Birds and grain have their own instructions. The hand-laying text is shown with acceptance and atonement without claiming that every instance explains a formal transfer of guilt.",
"leviticus-holiness-and-cleanness.svg": "Keep consecration and purity from collapsing into one moral ladder. Childbirth, ordinary bodily conditions, and some forms of contact can create ritual uncleanness without proving personal wrongdoing. At the same time, Leviticus treats disobedience, sanctuary defilement, and profaning holy things seriously. A priest can retain his office while temporarily restricted from holy food.",
"leviticus-priestly-service.svg": "Compare the seven days of preparation, eighth-day inauguration, and chapter 10 judgment. The lower access bands show relational restrictions rather than measured architecture. The annual inner-sanctuary rite includes prescribed movements and should not be summarized as exactly one physical entry on that day. The adjacent wine instruction does not establish that Nadab and Abihu were drunk.",
"leviticus-examination.svg": "Trace one selected case rather than pretending a compact flowchart reproduces the whole chapter. The two seven-day periods and the possibility of later spreading are essential. Other skin, hair, garment, and house cases require their own verses. The KJV disease vocabulary belongs to the text’s ancient categories and should not be used as a modern clinical protocol.",
"leviticus-restoration.svg": "Notice the starting condition: the person has healed before the priest begins the cleansing sequence. Follow changes in location and time: outside the camp, entrance to the camp, seven days outside the person’s own tent, and eighth-day worship. The poorer person’s rite changes the cost of the prescribed gifts while retaining the stated blood-and-oil pattern.",
"leviticus-day-of-atonement.svg": "Read the two goats together under Leviticus 16:5. The slain goat and live goat serve complementary functions. The live-goat confession follows the cleansing of the sanctuary in the narrated sequence. Hebrews supplies the central fulfillment in Christ’s blood, priesthood, and once-for-all work; it does not identify the scapegoat as Satan.",
"leviticus-feast-calendar.svg": "Locate each observance by its actual textual anchor. Do not insert a fixed day number for the firstfruits sheaf without acknowledging the interpretive issue in ‘the morrow after the Sabbath.’ Keep the weekly Sabbath separate from the conventional list of seven annual observances, and keep the eighth-day assembly distinct from the seven days of Tabernacles.",
"leviticus-feasts-and-fulfillment.svg": "Compare the kind of evidence, not merely an attractive sequence. Paul explicitly calls Christ our Passover; Acts explicitly places Pentecost at the giving of the Spirit; Zechariah explicitly describes future Tabernacles worship. A proposed equation of Trumpets with a rapture date does not have that same explicit status. The framework remains pretribulational and premillennial without a hidden calendar claim.",
"leviticus-sabbath-and-jubilee.svg": "Count only what the text supplies: six plus one, seven sabbaths of years, forty-nine counted years, and the sanctified fiftieth. The figure does not manufacture a known starting date or settle all reconstructions of later cycle counts. Deuteronomy 15’s seventh-year debt release is distinguished from Jubilee instead of being silently merged with it.",
"leviticus-redemption.svg": "The exceptions are part of the teaching. Fields, village houses, walled-city houses, Levite houses, and Israelite service do not follow an identical rule. Foreign bondservants have a different provision in 25:44–46. Ruth’s family redemption and the New Testament’s redemption language illuminate Christ without turning every civil clause into an explicit messianic prediction. Vowed fields in chapter 27 require their own laws.",
"leviticus-covenant-outcomes.svg": "Read the repeated conditional refusals that move the chapter through increasingly severe discipline. The ending is indispensable: confession, humility, remembered patriarchal covenants, and God’s refusal to utterly destroy His people or break His covenant. The guide’s future-Israel reading draws a canonical connection with Romans 11; repeated ‘seven times’ is not a standalone date-setting formula.",
"leviticus-and-hebrews.svg": "Use this chart as the anchor for messianic interpretation. Each row rests on an express comparison made in Hebrews: the living High Priest, the once-for-all offering, His own blood, the heavenly sanctuary, suffering outside the gate, and confidence to draw near. Detailed devotional correspondences elsewhere should be identified as typology or inference rather than given the same evidential weight."
}


def write_catalog_and_guide():
    data={"edition":"1.3.0","source":"source/data/TEXT-PCE.txt (KJV Pure Cambridge Edition)",
          "generator":"source/scripts/make_leviticus_visuals.py",
          "palette":{"ink":INK,"gold":GOLD,"blue":BLUE,"green":GREEN,"paper":PAPER},
          "visuals":CATALOG}
    (ROOT/"source/data/leviticus-visuals.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    chunks=[GUIDE_INTRO]
    for i,item in enumerate(CATALOG,1):
        chapters=", ".join(map(str,item["chapter_placements"])) or "Book overview / atlas"
        chunks.append(f"### {i}. {item['title']}\n\n")
        chunks.append(f"**File:** `assets/{item['filename']}`  \n**Type:** {item['type']}  \n**Suggested chapters:** {chapters}  \n**Scripture:** {'; '.join(item['scripture_basis'])}\n\n")
        chunks.append(item["caption"]+"\n\n"+EXPLANATIONS[item["filename"]]+"\n\n")
        chunks.append("**Limits:** "+" ".join(item["limits"])+"\n\n")
    chunks.append("## Editorial validation\n\nAll fifteen SVGs are generated with measured text wrapping and checked for XML validity and canvas bounds on every build. These checks cannot replace visual review of the final HTML and PDF layouts. The source and captions state the limits of condensed charts so that a schematic does not overrule the fuller biblical text.\n")
    (ROOT/"source/LEVITICUS-VISUAL-ATLAS.md").write_text("".join(chunks),encoding="utf-8")


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--render-dir",type=Path,help="Optionally render PNG previews with PyMuPDF")
    args=parser.parse_args()
    OUT.mkdir(parents=True,exist_ok=True)
    for build in [book_map,five_offerings,blood_and_portions,ritual_roles,
                  holiness_and_cleanness,priestly_service,examination,restoration,
                  day_of_atonement,feast_calendar,feasts_and_fulfillment,
                  sabbath_and_jubilee,redemption,covenant_outcomes,and_hebrews]:
        build()
    write_catalog_and_guide()
    if args.render_dir:
        import fitz
        args.render_dir.mkdir(parents=True,exist_ok=True)
        for item in CATALOG:
            with fitz.open(OUT/item["filename"]) as svg:
                with fitz.open("pdf",svg.convert_to_pdf()) as pdf:
                    pdf[0].get_pixmap(matrix=fitz.Matrix(1.25,1.25),alpha=False).save(args.render_dir/Path(item["filename"]).with_suffix(".png"))
    print(json.dumps({"visuals":len(CATALOG),"validation":"XML and measured bounds passed",
                      "dimensions":[[i["filename"],i["width"],i["height"]] for i in CATALOG]},indent=2))


if __name__ == "__main__":
    main()
