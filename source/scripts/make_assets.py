#!/usr/bin/env python3
"""Build the guide's original, editable SVG atlas and book-reading diagrams.

Uses only the Python standard library. Geographic figures are expressly
schematic. No web requests, external images, or copied cartography are used.
"""
from pathlib import Path
from html import escape
import re, textwrap, json, shutil

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'assets'
OUT.mkdir(exist_ok=True)
INK='#163346'; GOLD='#b0823d'; BLUE='#39728b'; GREEN='#5d7955'; MUTED='#5c6870'; PAPER='#fbf7ed'; LIGHT='#e8eef0'
FONT='DejaVu Sans, Arial, sans-serif'

def text(x,y,s,size=18,fill=INK,weight='normal',anchor='start'):
    return f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" fill="{fill}" font-weight="{weight}" text-anchor="{anchor}">{escape(str(s))}</text>'

def lines(x,y,s,width=65,size=18,fill=INK,lineheight=None):
    words=textwrap.wrap(str(s),width=width,break_long_words=False,break_on_hyphens=False) or ['']
    return ''.join(text(x,y+i*(lineheight or size*1.45),w,size,fill) for i,w in enumerate(words))

def rect(x,y,w,h,fill=PAPER,stroke='none',r=10):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>'

def line(x1,y1,x2,y2,color=GOLD,width=3,dash='',arrow=False):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}"'+(' marker-end="url(#arrow)"' if arrow else '')+'/>'

def svg(name,title,body,height=600,subtitle=''):
    data=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 {height}" role="img" aria-labelledby="title desc">
<title id="title">{escape(title)}</title><desc id="desc">{escape(subtitle or title)}</desc>
<defs><marker id="arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="{GOLD}"/></marker></defs>
<rect width="960" height="{height}" rx="16" fill="{PAPER}"/>
{text(36,45,title,26,INK,'bold')}
{text(36,74,subtitle,14,MUTED) if subtitle else ''}
{body}
</svg>'''
    (OUT/name).write_text(data,encoding='utf-8')

def panels(name,title,items,subtitle='',cols=2):
    rows=(len(items)+cols-1)//cols; body=''; boxw=(888-(cols-1)*20)/cols
    maxlines=max(len(textwrap.wrap(i[2],width=43 if cols==2 else 82)) for i in items)
    bh=max(150,84+maxlines*23); height=115+rows*(bh+18)
    for i,(head,ref,desc) in enumerate(items):
        x=36+(i%cols)*(boxw+20); y=100+(i//cols)*(bh+18)
        body+=rect(x,y,boxw,bh,'#ffffff')+rect(x,y,6,bh,GOLD,r=0)
        body+=text(x+18,y+31,head,21,INK,'bold')+text(x+18,y+59,ref,15,BLUE)
        body+=lines(x+18,y+88,desc,43 if cols==2 else 82,16)
    svg(name,title,body,height,subtitle)

def timeline(name,title,items,subtitle=''):
    body=''; height=115+len(items)*100
    body+=line(68,128,68,100+len(items)*100-60,BLUE,4)
    for i,(head,ref,desc) in enumerate(items):
        y=100+i*100
        body+=f'<circle cx="68" cy="{y+28}" r="18" fill="{GOLD}"/>'+text(68,y+35,str(i+1),17,'#fff','bold','middle')
        body+=text(106,y+24,head,21,INK,'bold')+text(106,y+49,ref,15,BLUE)
        body+=lines(106,y+73,desc,94,16)
    svg(name,title,body,height,subtitle)

def make_diagrams():
    timeline('prophetic-sequence.svg','The future sequence used in this guide',[
      ('The Church bears witness','Acts 1:8; Ephesians 3:1-12','The gospel goes to the nations; believers wait for Christ.'),
      ('Christ gathers His Church','1 Thessalonians 4:13-18; 1 Corinthians 15:51-58','Pretribulational placement is the preferred synthesis of several passages.'),
      ("Daniel's seventieth week",'Daniel 9:27','A future seven-year period; its start is not dated relative to the rapture.'),
      ('The Great Tribulation','Matthew 24:15-22; Daniel 12:1','The final half of the week follows the abomination of desolation.'),
      ("Christ's public return",'Zechariah 14:3-9; Revelation 19:11-21','The King defeats His enemies; His promised rule is manifested.'),
      ('The thousand-year kingdom','Revelation 20:1-6','Satan is bound; Christ reigns with His saints.'),
      ('Final rebellion and judgment','Revelation 20:7-15','Satan is judged; the dead stand before the great white throne.'),
      ('New heaven and new earth','Revelation 21-22','God dwells with His people; death and the curse are removed.')
    ],'Sequence, not a dated or proportionally scaled timeline. Some details are disputed among dispensational readers.')
    panels('covenants.svg','The covenants and their promises',[
      ('Noah','Genesis 9:8-17','Preservation of living creation; the covenant sign is the bow.'),
      ('Abraham','Genesis 12; Genesis 15; Genesis 17','Descendants, land, and blessing extending to all nations.'),
      ('Israel at Sinai','Exodus 19-24; Deuteronomy 28','National covenant responsibility, law, blessings, and sanctions.'),
      ('Restoration in the land','Deuteronomy 30:1-10','Return from scattering and a transformed heart.'),
      ('David','2 Samuel 7:8-16','An enduring house, throne, and kingdom, fulfilled in the Son of David.'),
      ('The new covenant','Jeremiah 31:31-34; Luke 22:20','Forgiveness, inward renewal, and the knowledge of God through Christ.')
    ],'Covenants are not interchangeable with a list of dispensations.')
    timeline('seed-line.svg','The promised line comes into focus',[
      ('The seed of the woman','Genesis 3:15','The Christian reading traces the promised victory to Christ.'),
      ('Abraham and the nations','Genesis 12:1-3; Galatians 3:16','The blessing reaches its central fulfillment in Christ.'),
      ('Isaac and Jacob','Genesis 17:19; Genesis 28:13-15','God identifies the family through which the covenant continues.'),
      ('Judah','Genesis 49:8-12','Royal preeminence is associated with Judah.'),
      ('David','2 Samuel 7:12-16; Psalms 89','God promises David an enduring royal house.'),
      ('Jesus Christ','Matthew 1:1-17; Luke 1:32-33; Hebrews 7:14','The Son of Abraham and Son of David fulfills the Messianic hope.')
    ],'A thematic selection, not an exhaustive genealogy. Many generations are omitted.')
    vals=[('Reuben',2,'3-4'),('Simeon and Levi',3,'5-7'),('Judah',5,'8-12'),('Zebulun',1,'13'),('Issachar',2,'14-15'),('Dan / prayer',3,'16-18'),('Gad',1,'19'),('Asher',1,'20'),('Naphtali',1,'21'),('Joseph',5,'22-26'),('Benjamin',1,'27')]
    body=''
    for i,(n,v,r) in enumerate(vals):
        y=105+i*41; body+=text(36,y+20,n,17)+rect(230,y,550,27,'#e8e2d5',r=3)+rect(230,y,550*v/5,27,GOLD if n in ['Judah','Joseph'] else BLUE,r=3)+text(800,y+20,str(v),17,INK,'bold')+text(847,y+20,r,15,MUTED)
    body+=text(36,593,'Modern verse counts illustrate prominence; verse lengths differ. Verse 18 is Jacob’s prayer.',14,MUTED)
    svg('genesis49-lengths.svg','Genesis 49: where the poem lingers',body,625,'Numbered verses per saying; Simeon and Levi receive one shared address.')
    panels('firstborn-privileges.svg',"Reuben's lost preeminence and the two leading lines",[
      ('Judah: the ruler','Genesis 49:8-12; 1 Chronicles 5:2',"The royal line develops through David and reaches Jesus Christ."),
      ('Joseph: the birthright','Genesis 48:5; 1 Chronicles 5:1-2','Ephraim and Manasseh receive two tribal inheritances.')
    ],'Levi’s later sacred service is a distinct development, not a third transfer stated in 1 Chronicles 5.')
    panels('judah-joseph.svg','Judah and Joseph: division and restoration',[
      ('Judah and the southern kingdom','1 Kings 12:21','The Davidic dynasty continues in Judah after the division.'),
      ('Joseph / Ephraim and the north','1 Kings 11:26; 1 Kings 12:20','Jeroboam is an Ephraimite; Ephraim later represents the northern kingdom.'),
      ('Two sticks joined','Ezekiel 37:15-23','Judah and Joseph become one in the prophet’s enacted sign.'),
      ('One king and one shepherd','Ezekiel 37:24-28','The chosen framework reads the promise as future Messianic restoration.')
    ],'The prophetic connection concerns the named biblical peoples; it does not identify modern replacement tribes.')
    panels('daniel-weeks.svg',"Daniel's seventy weeks",[
      ('Seven plus sixty-two weeks','Daniel 9:25','The sequence leads to Messiah the Prince. Seven-year units are the preferred reading.'),
      ('After the sixty-nine weeks','Daniel 9:26','Messiah is cut off; the city and sanctuary are destroyed.'),
      ('An interval','Daniel 9:26-27','This framework recognizes an unspecified interval before the final week.'),
      ('One final week','Daniel 9:27','The covenant and its midpoint crisis belong to a future seven-year period.')
    ],'Not to scale. Exact calendar calculations and the interval are interpretive questions.')
    panels('daniel-empires.svg','Daniel’s kingdoms and the everlasting kingdom',[
      ('Gold / lion: Babylon','Daniel 2:37-38; Daniel 7:4','Nebuchadnezzar is explicitly identified as the head of gold.'),
      ('Silver / bear: Medo-Persia','Daniel 2:39; Daniel 7:5; Daniel 8:20','The wider book names the Medes and Persians.'),
      ('Brass / leopard: Greece','Daniel 2:39; Daniel 7:6; Daniel 8:21','The goat is identified as Greece; later division follows.'),
      ('Iron / fourth beast: Rome','Daniel 2:40-43; Daniel 7:7-8','The Roman identification and final future phase are the traditional reading used here.'),
      ('The stone and the Son of man','Daniel 2:44-45; Daniel 7:13-14','God establishes a kingdom that outlasts and overcomes the human empires.'),
      ('The saints receive the kingdom','Daniel 7:18, 27','The vision’s conclusion is divine rule and the vindication of God’s people.')
    ],'Some identifications are supplied by comparison and interpretation; not every kingdom is named in each vision.')
    panels('feasts.svg','The feasts and Christian fulfillment',[
      ('Passover','Leviticus 23:4-5; 1 Corinthians 5:7','Christ our Passover is an explicit apostolic identification.'),
      ('Unleavened bread','Leviticus 23:6-8; 1 Corinthians 5:8','Paul applies the image to sincerity and truth.'),
      ('Firstfruits','Leviticus 23:9-14; 1 Corinthians 15:20','Christ’s resurrection is explicitly called the firstfruits.'),
      ('Weeks / Pentecost','Leviticus 23:15-22; Acts 2','The Spirit is poured out at Pentecost; the historical connection is direct.'),
      ('Trumpets and atonement','Leviticus 23:23-32','Associations with future gathering and national repentance are typological interpretations.'),
      ('Tabernacles','Leviticus 23:33-43; Zechariah 14:16-19','Zechariah explicitly places this feast in the nations’ future worship of the King.')
    ],'Seasonal patterns can illuminate theology; they do not establish a date for the rapture.')
    panels('gospels.svg','Four Gospel witnesses to one Lord',[
      ('Matthew','Matthew 1:1; Matthew 28:18-20','The Son of David and Abraham fulfills Scripture and commissions disciples among all nations.'),
      ('Mark','Mark 1:1; Mark 10:45','The Son of God serves, gives His life a ransom, and is vindicated in resurrection.'),
      ('Luke','Luke 1:1-4; Luke 19:10','An ordered account presents the Saviour seeking the lost and fulfilling God’s promises.'),
      ('John','John 1:1-18; John 20:30-31','The eternal Word becomes flesh; signs call the reader to believe and have life.')
    ],'Emphases complement one another; each Gospel contains more than a single theme.')
    panels('revelation-pattern.svg','Revelation: judgment and the reign of the Lamb',[
      ('The risen Christ and His churches','Revelation 1-3','Seven historical assemblies receive Christ’s correction, encouragement, and promises.'),
      ('The throne and the worthy Lamb','Revelation 4-5','Heaven’s worship identifies the Lamb as worthy to open the sealed book.'),
      ('Seals, trumpets, and conflict','Revelation 6-14','Judgments are interwoven with visions of preservation, witness, and the opposing powers.'),
      ('Bowls and Babylon’s fall','Revelation 15-18','God’s wrath reaches its completion against the rebellious world order.'),
      ('Return, kingdom, final judgment','Revelation 19-20','Christ triumphs, reigns, and judges. The premillennial order is followed in this guide.'),
      ('God with His people','Revelation 21-22','New creation and New Jerusalem answer the separation, death, and curse introduced in Genesis.')
    ],'A reading map, not a claim that every vision is sequential; interludes and recapitulation require study.')
    panels('genesis-revelation.svg','From the first creation to the new creation',[
      ('Creation and new creation','Genesis 1:1; Revelation 21:1','God’s work frames the beginning and completion of the biblical story.'),
      ('The serpent is judged','Genesis 3:1-15; Revelation 20:10','The deceiver’s opposition ends in final judgment.'),
      ('Death is abolished','Genesis 3:19; Revelation 21:4','The human return to dust gives way to life without death or mourning.'),
      ('The curse is removed','Genesis 3:17-19; Revelation 22:3','The final city is free from the curse.'),
      ('The tree of life','Genesis 3:22-24; Revelation 22:1-2','Exclusion from life gives way to the tree beside the river.'),
      ('God dwells with His people','Genesis 3:8-10; Revelation 21:3','Hiding and estrangement give way to unbroken fellowship.')
    ],'Canonical correspondences grounded in the cited texts.')
    # A schematic plan, with east at the right, not an architectural reconstruction.
    b=rect(42,125,876,390,'#f0e7d4',GOLD,0)+rect(90,210,380,210,'#fff',INK,0)
    b+=line(215,210,215,420,BLUE,5)+text(150,245,'Most holy',17,INK,'bold','middle')+text(340,245,'Holy place',19,INK,'bold','middle')
    b+=rect(123,290,58,35,GOLD,r=0)+text(151,354,'Ark',17,INK,'bold','middle')
    b+=rect(260,264,75,25,GOLD,r=0)+text(354,282,'Table',16)
    b+=rect(260,357,75,12,GOLD,r=2)+text(354,374,'Lampstand',16)
    b+=rect(230,308,30,30,GOLD,r=0)+text(282,329,'Incense altar',16)
    b+=f'<circle cx="570" cy="322" r="28" fill="{BLUE}"/>'+text(570,381,'Laver',17,INK,'bold','middle')
    b+=rect(680,283,84,78,GOLD,r=0)+text(722,391,'Brazen altar',17,INK,'bold','middle')
    b+=line(918,264,918,374,'#fff',8)+text(866,240,'EAST',16,BLUE,'bold','middle')+text(866,419,'Entrance',16,INK,'bold','middle')
    b+=text(45,557,'Exodus 25-30; Hebrews 9-10. Placement is schematic; dimensions and curtains are simplified.',16,MUTED)
    svg('tabernacle.svg','The tabernacle: approaching a holy God',b,600,'Orientation plan, not to scale. Hebrews supplies the primary Christian interpretation.')

def maps():
    # Original low-detail regional outlines. Coordinates are approximate plotting aids.
    def proj(lon,lat,bounds):
        lo,hi,bot,top=bounds
        return (65+(lon-lo)/(hi-lo)*830,125+(top-lat)/(top-bot)*480)
    def path(points,bounds,fill,stroke='none',width=2,closed=True):
        pts=[proj(*p,bounds) for p in points]
        d='M '+' L '.join(f'{x:.1f},{y:.1f}' for x,y in pts)+(' Z' if closed else '')
        return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'
    def dot(lon,lat,label,bounds,dx=8,dy=-8,color=INK):
        x,y=proj(lon,lat,bounds)
        return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="{color}"/>'+text(x+dx,y+dy,label,16,INK,'bold')
    def grid(bounds):
        b=rect(35,105,890,530,'#efe8d5',r=0)
        for i in range(5):
            x=65+i*207.5;b+=line(x,125,x,605,'#d9d1bd',1)
        for i in range(5):
            y=125+i*120;b+=line(65,y,895,y,'#d9d1bd',1)
        b+=text(860,145,'N ↑',21,INK,'bold')
        return b
    bd=(29,49,26,39); b=grid(bd)
    med=[(29,39),(35.7,39),(35.9,36),(35.3,34),(34.9,32.7),(34.3,31.3),(32,31.2),(29,31.1)]
    b+=path(med,bd,'#cbdfe5')
    b+=text(102,315,'Mediterranean',17,BLUE)+text(148,339,'Sea',17,BLUE)
    eup=[(39,38),(38.4,36.5),(40.2,35.3),(42,34.5),(43.5,33.4),(45,32),(47,30.3)]
    b+=path(eup,bd,'none',BLUE,3,False)+text(610,301,'Euphrates',17,BLUE)
    journey=[(46.1,30.96),(38.99,36.86),(35.26,32.21),(35.2,31.55),(31.8,30.4)]
    b+=path(journey,bd,'none',GOLD,4,False)
    for lon,lat,l,dx,dy in [(46.1,30.96,'Ur (southern proposal)',-145,56),(38.99,36.86,'Haran',10,-10),(35.26,32.21,'Shechem',-12,-18),(35.2,31.55,'Hebron',15,8),(31.8,30.4,'Egypt',-15,28)]:b+=dot(lon,lat,l,bd,dx,dy)
    b+=text(36,674,'Genesis 11:27-12:10; Genesis 13; Acts 7:2-4. Lines connect locations; actual travel routes are uncertain.',14,MUTED)
    svg('map-patriarchs.svg','The patriarchs: Mesopotamia, Canaan, and Egypt',b,710,'Approximate orientation schematic. Ur’s identification and the precise route are debated.')
    bd=(33.5,36.65,30.7,34.0); b=grid(bd)
    coast=[(33.5,34),(35.55,34),(35.2,33.4),(35.05,32.8),(34.8,32.1),(34.45,31.4),(34.1,30.7),(33.5,30.7)]
    b+=path(coast,bd,'#cbdfe5')
    jordan=[(35.6,33.45),(35.57,32.82),(35.56,32.5),(35.54,32),(35.5,31.73)]
    b+=path(jordan,bd,'none',BLUE,3,False)
    b+=path([(35.51,32.9),(35.64,32.9),(35.64,32.72),(35.52,32.7)],bd,'#aacbd7')
    b+=path([(35.43,31.77),(35.59,31.75),(35.57,31.25),(35.43,31.28)],bd,'#aacbd7')
    b+=dot(35.5,33.56,'Sidon',bd,-58,-13)
    # Offset labels have leader lines to approximate representative regions.
    # In particular, Naphtali is west of the upper Jordan and Zebulun inland.
    labels=[(35.16,33.2,'Asher',322,222),(35.46,33.12,'Naphtali',674,240),
      (35.25,32.78,'Zebulun',293,300),(35.35,32.5,'Issachar',298,342),
      (35.1,32.3,'West Manasseh',240,383),(35.15,32.08,'Ephraim',310,418),
      (34.95,31.82,'Dan',327,455),(35.28,31.9,'Benjamin',667,451),
      (35.05,31.5,'Judah',319,495),(34.85,31.15,'Simeon',262,550),
      (35.91,31.4,'Reuben',734,516),(35.98,32.0,'Gad',765,410),
      (35.97,32.8,'East Manasseh',755,292)]
    for lon,lat,l,lx,ly in labels:
        x,y=proj(lon,lat,bd)
        end=lx+len(l)*4.5+10 if lx<x else lx-len(l)*4.5-10
        b+=line(x,y,end,ly-5,GREEN,1.4)
        b+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.5" fill="{GREEN}"/>'
        b+=text(lx,ly,l,15,GREEN,'bold','middle')
    b+=text(80,490,'Mediterranean',15,BLUE)+text(129,512,'Sea',15,BLUE)
    b+=text(36,663,'Joshua 13-21. Levi’s cities are dispersed; Simeon’s allotment lies within Judah; Joseph has two portions.',14,MUTED)
    b+=text(36,688,'No tribal boundary lines are asserted. Dan’s later migration north (Judges 18) is not drawn.',14,MUTED)
    svg('map-tribes.svg','Israel’s tribal regions: an orientation',b,720,'Approximate labels, not a boundary atlas. Zebulun’s coastal access is not assumed.')
    bd=(34.0,36.3,31.1,33.3);b=grid(bd)
    b+=path([(34,33.3),(35.25,33.3),(35,32.7),(34.8,32.1),(34.4,31.1),(34,31.1)],bd,'#cbdfe5')
    b+=path([(35.6,33.3),(35.58,32.9),(35.57,32.7),(35.55,32.1),(35.5,31.7)],bd,'none',BLUE,3,False)
    b+=path([(35.51,32.91),(35.65,32.9),(35.65,32.72),(35.52,32.7)],bd,'#aacbd7')
    b+=path([(35.43,31.77),(35.59,31.75),(35.57,31.25),(35.43,31.28)],bd,'#aacbd7')
    for lon,lat,l,dx,dy in [(35.57,32.88,'Capernaum',13,-12),(35.3,32.7,'Nazareth',-94,20),(35.25,32.2,'Samaria',-65,-12),(35.44,31.87,'Jericho',15,-3),(35.23,31.78,'Jerusalem',-119,-1),(35.2,31.7,'Bethlehem',-115,23)]:b+=dot(lon,lat,l,bd,dx,dy)
    b+=text(710,255,'Galilee',23,GREEN,'bold')+text(620,520,'Judaea',23,GREEN,'bold')
    b+=text(36,673,'Matthew 2:1; Matthew 4:13-16; Luke 4:16; Luke 19:1; John 4. Selected places, not an itinerary.',14,MUTED)
    svg('map-gospels.svg','The Gospel landscape',b,710,'Approximate locations and simplified waterways. Individual journeys are not reconstructed.')
    bd=(10,38,29,44);b=grid(bd)
    b+=path([(10,39),(12,37),(15,36),(20,35),(24,34),(29,33),(34,31.4),(35.6,34.4),(35.8,36),(32,36),(28,36),(26,38),(23.7,38),(23,40),(20,40),(18,40),(16,39),(14,41),(12,42),(10,42)],bd,'#cbdfe5')
    places=[(12.5,41.9,'Rome',-30,-13),(22.42,40.94,'Berea',-72,18),(22.94,40.64,'Thessalonica',-100,42),(24.29,41.01,'Philippi',10,-24),(23.73,37.98,'Athens',-3,27),(22.88,37.94,'Corinth',-72,12),(27.34,37.94,'Ephesus',10,10),(35.89,36.2,'Antioch',-68,-12),(35.23,31.78,'Jerusalem',-96,23)]
    for lo,la,l,dx,dy in places:b+=dot(lo,la,l,bd,dx,dy)
    for lo,la,l in [(19,34,'Mediterranean Sea'),(29,39.5,'Asia Minor'),(31,30.4,'Egypt')]:
        x,y=proj(lo,la,bd);b+=text(x,y,l,20,BLUE if 'Sea' in l else GREEN,'bold','middle')
    b+=text(36,674,'Acts 13-28. Selected centers of apostolic ministry; coastline and positions are simplified.',14,MUTED)
    svg('map-acts.svg','Acts: the gospel across the Mediterranean',b,710,'An orientation map, not a reconstruction of every sea voyage or Roman boundary.')

def exodus_figures():
    timeline('exodus-journey.svg','Exodus: from bondage to the dwelling of God',[
      ('Oppression and the call of Moses','Exodus 1-6','God remembers His covenant and commissions the deliverer.'),
      ('Judgments and the Passover','Exodus 7-12','The LORD distinguishes His people and brings them out of Egypt.'),
      ('The sea and the song','Exodus 13-15','The people cross on dry ground and praise the LORD for deliverance.'),
      ('Provision in the wilderness','Exodus 16-18','Bread, water, conflict, and counsel teach dependence and order.'),
      ('Covenant and the sanctuary pattern','Exodus 19-31','God gives His words, covenant responsibilities, and instructions.'),
      ('Intercession, renewal, and glory','Exodus 32-40','After covenant failure, the dwelling is completed and filled with glory.')
    ],'Literary sequence, not a geographical route or a dated scale. Exact disputed sites are not identified.')
    panels('passover-christ.svg','Passover: explicit connections and their limits',[
      ('Christ our Passover','Exodus 12:1-14; 1 Corinthians 5:7','Paul expressly identifies Christ as our Passover, sacrificed for us.'),
      ('Unbroken bones','Exodus 12:46; John 19:33-36','John marks the unbroken bones as Scripture fulfilled. Read also Psalms 34:20.'),
      ('Unleavened sincerity and truth','Exodus 12:15-20; 1 Corinthians 5:6-8','Paul applies the leaven image to the purity and conduct of the assembly.'),
      ('Faith and the blood','Exodus 12:21-28; Hebrews 11:28','Hebrews explicitly describes Moses keeping the Passover by faith.'),
      ('The meal and remembrance','Exodus 12:24-27; Luke 22:14-20','At the Passover meal Jesus gives the remembrance of His body and blood.'),
      ('A lamb without blemish','Exodus 12:5; 1 Peter 1:18-19','Peter describes Christ with sacrificial-lamb language. Further detail-by-detail symbolism needs argument.')
    ],'New Testament identifications guide the study; attractive similarities are not all direct predictions.')

def book_structures():
    records=[]
    for p in sorted((ROOT/'source/books').glob('[0-9][0-9]-*.md')):
        s=p.read_text();title=s.splitlines()[0].lstrip('# ').strip()
        m=re.search(r'^## Structure\s*\n(.*?)(?=^## |\Z)',s,re.M|re.S)
        if not m: continue
        rows=[]
        for ln in m[1].splitlines():
            if not ln.strip().startswith('|'):continue
            cols=[a.strip().replace('**','') for a in ln.strip().strip('|').split('|')]
            if len(cols)<2 or re.match(r'^:?-+',cols[0]) or cols[0].lower() in ['chapter','chapters','passage','section','verses','collection']:continue
            rows.append(cols[:2])
        if not rows:continue
        body=''; y=105
        for i,(ref,label) in enumerate(rows):
            ref=ref.replace(title+' ','')
            wrap=textwrap.wrap(label,62,break_long_words=False)
            h=max(66,30+len(wrap)*23)
            body+=rect(36,y,888,h,'#fff')+rect(36,y,144,h,BLUE if i%2==0 else INK)
            body+=lines(49,y+30,ref,13,16,'#fff')+lines(202,y+30,label,62,17)
            y+=h+10
        name='outline-'+p.stem+'.svg';svg(name,title+' at a glance',body,y+20,'Reading route through the whole book; follow the references in the adjacent study.')
        records.append({'file':name,'book':title,'source':str(p.relative_to(ROOT)),'rows':rows})
    (ROOT/'source/data/outline-assets.json').write_text(json.dumps(records,indent=2),encoding='utf-8')

if __name__=='__main__':
    make_diagrams();maps();exodus_figures();book_structures()
    fonts=OUT/'fonts';fonts.mkdir(exist_ok=True)
    base=Path('/usr/share/fonts/truetype/dejavu')
    for name in ['DejaVuSerif.ttf','DejaVuSerif-Bold.ttf','DejaVuSerif-Italic.ttf','DejaVuSans.ttf','DejaVuSans-Bold.ttf']:
        if not (fonts/name).exists() and (base/name).exists():
            shutil.copy2(base/name,fonts/name)
    copyright=Path('/usr/share/doc/fonts-dejavu-core/copyright')
    if not (fonts/'LICENSE.txt').exists() and copyright.exists():
        shutil.copy2(copyright,fonts/'LICENSE.txt')
    print('Created',len(list(OUT.glob('*.svg'))),'SVG figures.')
