"""Original regional Bible atlas sample; geography is computed, not generated.

Run with numpy/scipy/matplotlib/Pillow and pyproj/pyshp available.
All map units are projected WGS84 metres. The paper texture changes color only.
"""
from pathlib import Path
import base64, io, json, math, hashlib, re, textwrap, zipfile
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter, distance_transform_edt
import shapefile
from pyproj import Proj, Geod
from PIL import Image, ImageDraw
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap, LightSource
from matplotlib.path import Path as MPath
from matplotlib.patches import PathPatch, Rectangle
import matplotlib.patheffects as pe

ROOT=Path(__file__).resolve().parent
DATA=ROOT/'data'
OUT=ROOT.parent/'output'
OUT.mkdir(exist_ok=True)
PROJSTR='+proj=lcc +lat_0=30 +lon_0=33 +lat_1=27 +lat_2=33 +datum=WGS84 +units=m +no_defs'
P=Proj(PROJSTR)
G=Geod(ellps='WGS84')
EXTENT=(-440000.,440000.,-420000.,420000.)
W,H=1760,1680
DX=500.
PAPER='#f1e6ce'; INK='#392f27'; MUTED='#73624d'; SEA='#93b3b8'
plt.rcParams.update({'font.family':'DejaVu Serif','font.size':11,'svg.fonttype':'path',
                     'axes.unicode_minus':False,'svg.hashsalt':'BibleMaps-Exodus-v1'})

SITES=[
 dict(id='memphis',name='Memphis',lat=29.8555,lon=31.2610555556,kind='site',
      label='Memphis',offset=(-13,-7),ha='right',detail='UNESCO reference point for the Memphis archaeological site.',
      source='https://whc.unesco.org/en/list/86/maps/'),
 dict(id='qantir',name='Pi-Ramesses / Qantir',lat=30.798,lon=31.835,kind='site',
      label='Pi-Ramesses\n(Qantir)',offset=(-12,12),ha='right',
      detail='Getty TGN ancient-settlement reference point. This marker alone does not resolve Exodus chronology or the extent of biblical Rameses.',
      source='https://www.getty.edu/vow/TGNFullDisplay?subjectid=7033028&english=N&find=7002445&nation=&place='),
 dict(id='jerusalem',name='Jerusalem',lat=31+46/60+40/3600,lon=35+13/60+54/3600,kind='site',
      label='Jerusalem',offset=(-13,-12),ha='right',detail='UNESCO Old City reference point; not a particular biblical-era city boundary.',
      source='https://whc.unesco.org/en/list/148/maps/'),
 dict(id='jericho',name='Jericho / Tell es-Sultan',lat=31+52/60+16.7/3600,lon=35+26/60+38.6/3600,kind='site',
      label='Jericho\n(Tell es-Sultan)',offset=(13,10),ha='left',detail='UNESCO archaeological-property reference point.',
      source='https://whc.unesco.org/en/list/1687/maps/'),
 dict(id='beersheba',name='Tel Beer Sheba',lat=31+14/60+41/3600,lon=34+50/60+27/3600,kind='site',
      label='Tel Beer Sheba',offset=(-12,-9),ha='right',
      detail='UNESCO coordinate for the archaeological tel. Does not identify every patriarchal episode with this exact spot.',
      source='https://whc.unesco.org/en/list/1108/maps/'),
 dict(id='nuweiba',name='Nuweiba (modern)',lat=29.04681,lon=34.66340,kind='modern',
      label='Nuweiba\n(modern reference)',offset=(-13,13),ha='right',
      detail='Modern town reference from GeoNames. This is not a verified Exodus crossing coordinate.',
      source='https://www.geonames.org/350893/nuwaybi-a.html'),
 dict(id='musa',name='Jebel Musa — traditional Sinai',lat=28.53914,lon=33.97496,kind='candidate',
      label='Jebel Musa\n(traditional Sinai)',offset=(0,-27),ha='center',
      detail='GeoNames mountain reference. Its identification with biblical Mount Sinai is traditional, not established by the coordinate.',
      source='https://www.geonames.org/351820/jabal-musa.html'),
 dict(id='lawz',name='Jabal al-Lawz — proposed Sinai region',lat=28.66683,lon=35.34954,kind='candidate',
      label='Jabal al-Lawz\n(proposed Sinai region)',offset=(15,-12),ha='left',
      detail='GeoNames mountain reference. Arabian Sinai proposals include the Lawz range and Jabal al-Maqla; this regional marker is not a precise Maqla summit or camp coordinate.',
      source='https://www.geonames.org/104720/jabal-al-lawz.html'),
]

def clip_ring(points, bounds=(27.0,25.0,39.0,35.0)):
    """Sutherland-Hodgman clip in geographic coordinates before projection."""
    pts=list(points)
    for dim,edge,is_min in [(0,bounds[0],True),(0,bounds[2],False),(1,bounds[1],True),(1,bounds[3],False)]:
        if not pts:return []
        output=[]; a=pts[-1]; ai=(a[dim]>=edge if is_min else a[dim]<=edge)
        for b in pts:
            bi=(b[dim]>=edge if is_min else b[dim]<=edge)
            if ai!=bi:
                t=(edge-a[dim])/(b[dim]-a[dim]); q=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];q[dim]=edge
                output.append(q)
            if bi:output.append(b)
            a,ai=b,bi
        pts=output
    return pts

def rings_of(s):
    indices=list(s.parts)+[len(s.points)]
    return [s.points[a:b] for a,b in zip(indices[:-1],indices[1:])]

def project_ring(ring):
    p=clip_ring(ring)
    if len(p)<3:return None
    a=np.array(p); x,y=P(a[:,0],a[:,1]);return np.column_stack([x,y])

def signed_area(r):
    a=np.asarray(r);return .5*np.sum(a[:-1,0]*a[1:,1]-a[1:,0]*a[:-1,1])

def in_region(s):
    b=s.bbox;return b[0]<=39 and b[2]>=27 and b[1]<=35 and b[3]>=25

def to_pixels(r):
    return list(zip((r[:,0]-EXTENT[0])/DX,(EXTENT[3]-r[:,1])/DX))

land=shapefile.Reader(str(DATA/'ne_10m_land'/'ne_10m_land'))
land_paths=[]; mask=Image.new('L',(W,H),0)
for s in land.iterShapes():
    if not in_region(s):continue
    sm=Image.new('L',(W,H),0);d=ImageDraw.Draw(sm)
    rings=rings_of(s)
    for r in sorted(rings,key=lambda r:signed_area(r)>0):
        pr=project_ring(r)
        if pr is None:continue
        is_hole=signed_area(r)>0
        d.polygon(to_pixels(pr),fill=0 if is_hole else 255)
        land_paths.append(pr)
    mask=Image.fromarray(np.maximum(np.array(mask),np.array(sm)))
landmask=np.array(mask)>0

meta=json.loads((DATA/'gmrt-exodus-source.json').read_text())
hdr=meta['header']; elev=np.loadtxt(DATA/'gmrt-exodus-1000m.asc',skiprows=6)
xs=EXTENT[0]+(np.arange(W)+.5)*DX
ys=EXTENT[3]-(np.arange(H)+.5)*DX
xx,yy=np.meshgrid(xs,ys)
lon,lat=P(xx,yy,inverse=True)
col=(lon-hdr['xllcorner'])/hdr['cellsize']-.5
row=(hdr['yllcorner']+hdr['nrows']*hdr['cellsize']-lat)/hdr['cellsize']-.5
assert col.min()>=0 and col.max()<elev.shape[1]-1
assert row.min()>=0 and row.max()<elev.shape[0]-1
z=map_coordinates(elev,[row,col],order=1,mode='nearest')

# Genuine terrain shading, softened slightly; no painted or synthesized mountains.
zs=gaussian_filter(z,.60)
light=LightSource(azdeg=315,altdeg=42)
shade=light.hillshade(zs,vert_exag=3.0,dx=DX,dy=DX)
cmap=LinearSegmentedColormap.from_list('ochre',[(0,'#d6cba9'),(.12,'#e7d7b3'),(.32,'#d8bd90'),(.55,'#c29e77'),(.80,'#ae8b73'),(1,'#d3c0a9')])
landrgb=cmap(np.clip((z+400)/3400,0,1))[...,:3]
landrgb=landrgb*(.68+.43*shade[...,None])
# Quiet blue depth wash has no effect on shoreline geometry.
deep=np.clip(-z/2500,0,1)
shallow=np.array([.70,.80,.80]);deepc=np.array([.49,.65,.69])
waterrgb=shallow[None,None,:]*(1-deep[...,None]) + deepc[None,None,:]*deep[...,None]
rgb=np.where(landmask[...,None],landrgb,waterrgb)
# Fine neutral paper grain is decorative, not terrain data.
rng=np.random.default_rng(37)
grain=gaussian_filter(rng.normal(0,1,(H,W)),.6)
grain=grain/max(grain.std(),.001)
rgb=np.clip(rgb+grain[...,None]*.0045,0,1)

fig=plt.figure(figsize=(12,14.15),facecolor=PAPER)
left=.055;bottom=.160;aw=.89;ah=aw*12/14.15*840/880
ax=fig.add_axes([left,bottom,aw,ah]);ax.set_aspect('equal')
ax.imshow(rgb,extent=EXTENT,origin='upper',zorder=0,interpolation='lanczos')
ax.set_xlim(EXTENT[:2]);ax.set_ylim(EXTENT[2:]);ax.set_xticks([]);ax.set_yticks([])
for spine in ax.spines.values():spine.set_color('#a88b60');spine.set_linewidth(1.0)

# Small, measured geographic graticule.
for longitude in range(28,39,2):
    a=np.linspace(25,35,700);x,y=P(np.full_like(a,longitude),a)
    line,=ax.plot(x,y,color='#4c615c',lw=.4,alpha=.18,zorder=2);line.set_gid('grid-lon-'+str(longitude))
    x0,y0=P(longitude,33.65)
    if EXTENT[0]+10000<x0<EXTENT[1]-10000:
        t=ax.text(x0,EXTENT[3]-15000,f'{longitude}°E',ha='center',va='top',fontsize=8,color=MUTED);t.set_gid('grid-label-lon-'+str(longitude))
for latitude in range(26,35,2):
    a=np.linspace(27,39,700);x,y=P(a,np.full_like(a,latitude))
    line,=ax.plot(x,y,color='#4c615c',lw=.4,alpha=.18,zorder=2);line.set_gid('grid-lat-'+str(latitude))
    x0,y0=P(28.5,latitude)
    if EXTENT[2]+10000<y0<EXTENT[3]-10000:
        t=ax.text(EXTENT[0]+8000,y0,f'{latitude}°N',ha='left',va='center',fontsize=8,color=MUTED);t.set_gid('grid-label-lat-'+str(latitude))

for i,pr in enumerate(land_paths):
    verts=np.vstack([pr,pr[0]]);codes=np.full(len(verts),MPath.LINETO);codes[0]=MPath.MOVETO;codes[-1]=MPath.CLOSEPOLY
    pp=PathPatch(MPath(verts,codes),facecolor='none',edgecolor='#61736c',linewidth=.60,alpha=.85,zorder=3)
    ax.add_patch(pp)

# Natural Earth present-day reference hydrography. Modern canals are omitted.
lakes=shapefile.Reader(str(DATA/'ne_10m_lakes'/'ne_10m_lakes'))
for sr in lakes.iterShapeRecords():
    if not in_region(sr.shape):continue
    for r in rings_of(sr.shape):
        pr=project_ring(r)
        if pr is None:continue
        ax.fill(pr[:,0],pr[:,1],facecolor=SEA,edgecolor='#607e7b',lw=.60,zorder=4)
rivers=shapefile.Reader(str(DATA/'ne_10m_rivers_lake_centerlines'/'ne_10m_rivers_lake_centerlines'))
for sr in rivers.iterShapeRecords():
    d=sr.record.as_dict();name=d.get('name')
    if name not in ['Nile','Jordan','Rosetta Branch','Damietta Branch'] or d.get('featurecla')!='River':continue
    for ring in rings_of(sr.shape):
        a=np.array(ring);x,y=P(a[:,0],a[:,1])
        ax.plot(x,y,color='#5e8990',lw=1.45 if name=='Nile' else .90,alpha=.95,zorder=5)

def geo_text(text,lo,la,size=13,color=INK,style='normal',rotation=0,weight='normal',gid=None,ha='center'):
    x,y=P(lo,la)
    t=ax.text(x,y,text,fontsize=size,color=color,ha=ha,va='center',fontstyle=style,
              fontweight=weight,rotation=rotation,zorder=7,linespacing=1.3,
              path_effects=[pe.withStroke(linewidth=2.5,foreground=PAPER,alpha=.65)])
    if gid:t.set_gid(gid)
    return t

geo_text('G R E A T   S E A',30.65,32.58,18,color='#35545d',style='italic')
geo_text('Mediterranean Sea',30.65,32.27,11,color='#35545d',style='italic')
geo_text('E G Y P T',29.75,29.15,20,color='#806848')
geo_text('S I N A I',33.3,30.35,19,color='#806848')
geo_text('P E N I N S U L A',33.3,30.07,10,color='#806848')
geo_text('S O U T H E R N\nL E V A N T',36.7,33.22,12,color='#806848')
geo_text('N O R T H W E S T\nA R A B I A',36.25,27.30,12,color='#806848')
geo_text('Nile',30.75,28.8,13,color='#3e626a',style='italic',rotation=79)
geo_text('Nile Delta',30.75,30.68,11,color='#526d50',style='italic')
geo_text('Gulf of Suez',33.10,28.35,12,color='#35545d',style='italic',rotation=64)
geo_text('Gulf of Aqaba',34.80,28.67,10,color='#35545d',style='italic',rotation=73)
geo_text('R E D   S E A',34.3,26.76,17,color='#35545d',style='italic',rotation=58)
geo_text('Sea of Galilee',36.02,32.80,10,color='#3e626a',style='italic',ha='left')
glx,gly=P([35.61,35.96],[32.80,32.80]);ax.plot(glx,gly,color='#577b80',lw=.5,zorder=6)
geo_text('Salt Sea\n(Dead Sea)',36.10,31.40,10,color='#3e626a',style='italic',ha='left')
glx,gly=P([35.56,36.04],[31.45,31.40]);ax.plot(glx,gly,color='#577b80',lw=.5,zorder=6)
geo_text('Jordan',35.76,32.33,9,color='#3e626a',style='italic',rotation=88)

for s in SITES:
    x,y=P(s['lon'],s['lat']);s['projected_x_m']=float(x);s['projected_y_m']=float(y)
    marker='^' if s['kind']=='candidate' else 'o'
    face=INK if s['kind']=='site' else PAPER
    edge='#925b35' if s['kind']=='candidate' else INK
    line,=ax.plot(x,y,marker=marker,ms=7 if s['kind']=='candidate' else 4.8,
                   mfc=face,mec=edge,mew=1.25,linestyle='None',zorder=10)
    line.set_gid('candidate-'+s['id'] if s['kind']=='candidate' else 'site-'+s['id'])
    t=ax.annotate(s['label'],(x,y),xytext=s['offset'],textcoords='offset points',
                  ha=s['ha'],va='center',fontsize=10.5 if s['kind']!='candidate' else 10,
                  linespacing=1.3,color=edge,zorder=11,
                  arrowprops={'arrowstyle':'-','lw':.65,'color':edge,'shrinkA':2,'shrinkB':4},
                  path_effects=[pe.withStroke(linewidth=3.2,foreground=PAPER,alpha=.95)])
    t.set_gid('candidate-label-'+s['id'] if s['kind']=='candidate' else 'site-label-'+s['id'])

# True north at the symbol's own coordinate; matches the local meridian.
cx,cy=P(28.85,33.12);nx,ny=P(28.85,33.60);v=np.array([nx-cx,ny-cy]);v=v/np.linalg.norm(v)
ax.annotate('',xy=(cx+v[0]*40000,cy+v[1]*40000),xytext=(cx,cy),
            arrowprops=dict(arrowstyle='-|>',lw=1.3,color=INK,mutation_scale=18),zorder=8)
ax.text(cx+v[0]*49000,cy+v[1]*49000,'N',ha='center',va='center',fontsize=13,color=INK)

# A calibrated graphic scale (at 27N) is retained under proportional resizing.
scale_start=(-390000,-361000)
scale_rows=[]
for j,(unit,step,labelstep) in enumerate([('km',50000,50),('mi',50*1609.344,50)]):
    gx,gy=scale_start;gy-=j*37000
    end_lon,end_lat,_=G.fwd(33,27,90,step*2)
    px0,py0=P(33,27);px1,py1=P(end_lon,end_lat)
    projected_length=math.hypot(px1-px0,py1-py0)
    seg=projected_length/2
    for i in range(2):ax.add_patch(Rectangle((gx+i*seg,gy),seg,7000,facecolor=INK if i==0 else PAPER,edgecolor=INK,lw=.8,zorder=12))
    for i in range(3):ax.text(gx+i*seg,gy+13500,str(i*labelstep),fontsize=8.5,ha='center',color=INK,zorder=12)
    ax.text(gx+projected_length+9000,gy+3200,unit,fontsize=8.5,ha='left',va='center',color=INK,zorder=12)
    scale_rows.append(dict(unit=unit,ground_length_m=step*2,projected_length_m=projected_length))

# Compact symbol key stays in a quiet part of Egypt, separate from the map title.
lx,ly=-390000,-192000
ax.text(lx,ly,'MAP KEY',fontsize=9,color=MUTED,fontweight='bold')
for j,(m,face,color,txt) in enumerate([
    ('o',INK,INK,'Archaeological / city reference'),
    ('o',PAPER,INK,'Modern reference place'),
    ('^',PAPER,'#925b35','Traditional / proposed Sinai')]):
    y=ly-30000-j*29000
    ax.plot(lx+4000,y,marker=m,ms=6,mfc=face,mec=color,mew=1.1,zorder=10)
    ax.text(lx+18000,y,txt,fontsize=8.4,color=INK,va='center',zorder=10)

fig.text(.055,.962,'B I B L E   S T U D Y   G U I D E    /    M A P   S T U D Y   0 1',fontsize=9,color=MUTED)
fig.text(.055,.922,'The World of Exodus',fontsize=34,color=INK)
fig.text(.055,.895,'Egypt, Sinai & the southern Levant',fontsize=14,color=MUTED,fontstyle='italic')
fig.text(.055,.129,'GEOGRAPHIC REFERENCE  •  EXODUS 1–40',fontsize=10,fontweight='bold',color=INK)
fig.text(.055,.108,'Modern reference landforms and water outlines; ancient shorelines and river channels differed.',fontsize=9.1,color=MUTED)
fig.text(.055,.090,'The sea crossing, wilderness itinerary and identification of Sinai remain debated. No route is asserted here.',fontsize=9.1,color=MUTED)
fig.text(.055,.067,'WGS84 · Lambert conformal conic · graphic scales at 27°N · calculated local scale distortion < 0.14%',fontsize=8.4,color=MUTED)
fig.text(.055,.049,'Terrain: GMRT (CC BY 4.0), reprojected, shaded and colored · Water outlines: Natural Earth (public domain)',fontsize=8.2,color=MUTED)
fig.text(.055,.032,'Reference points: UNESCO, Getty TGN & GeoNames (CC BY 4.0) · Regional sample, 5 December 2026',fontsize=8.2,color=MUTED)

fig.savefig(OUT/'exodus-map-sample.png',dpi=220,facecolor=PAPER)
fig.savefig(OUT/'exodus-map-sample.svg',facecolor=PAPER,metadata={'Title':'The World of Exodus — geographic reference sample',
               'Description':'Original measured cartography. Modern reference base. Historical Sinai identifications are explicitly traditional or proposed.'})
plt.close(fig)

# Audit only the actual final projected footprint, not an assumed lon/lat box.
tx,ty=np.meshgrid(np.linspace(EXTENT[0],EXTENT[1],301),np.linspace(EXTENT[2],EXTENT[3],301))
tlon,tlat=P(tx,ty,inverse=True);factors=P.get_factors(tlon,tlat)
all_scale=np.r_[np.ravel(factors.meridional_scale),np.ravel(factors.parallel_scale)]
maxerr=float(np.max(abs(all_scale-1))*100)
assert maxerr<.14
roundtrip=[]
for s in SITES:
    lo,la=P(s['projected_x_m'],s['projected_y_m'],inverse=True)
    roundtrip.append(abs(lo-s['lon'])+abs(la-s['lat']))
assert max(roundtrip)<1e-9
_,_,jd=G.inv(SITES[2]['lon'],SITES[2]['lat'],SITES[3]['lon'],SITES[3]['lat'])
jp=math.hypot(SITES[2]['projected_x_m']-SITES[3]['projected_x_m'],SITES[2]['projected_y_m']-SITES[3]['projected_y_m'])
audit={'projection':PROJSTR,'projected_extent_m':EXTENT,'terrain_resample_spacing_m':DX,
       'source_terrain_cellsize_degrees':hdr['cellsize'],'display_size_px':[2640,3113],
       'map_aspect_ratio':880/840,'grid_scale_samples':301*301,'min_local_linear_scale':float(all_scale.min()),
       'max_local_linear_scale':float(all_scale.max()),'max_abs_local_scale_error_percent':maxerr,
       'viewport_lonlat_bounds':[float(tlon.min()),float(tlat.min()),float(tlon.max()),float(tlat.max())],
       'reference_scales':scale_rows,'site_projection_roundtrip_max_deg':max(roundtrip),
       'jerusalem_jericho_geodesic_distance_km':jd/1000,'jerusalem_jericho_projected_distance_km':jp/1000,
       'historical_route_drawn':False,'geography_generated_by_image_model':False,
       'cautions':['Projection distortion is not source-position accuracy.','Generalized reference water outlines are not reconstructed ancient shorelines.','Terrain grid was requested at about 1 km; 500 m render resampling does not add source detail.','Jabal al-Lawz marker is a regional mountain reference, not the Maqla summit.','Point symbols and labels are intentionally enlarged for readability.']}
(OUT/'exodus-map-verification.json').write_text(json.dumps(audit,indent=2))
(OUT/'exodus-map-sites.json').write_text(json.dumps(SITES,indent=2,ensure_ascii=False))
print(json.dumps({'outputs':[(p.name,p.stat().st_size) for p in OUT.glob('exodus-map-*')], 'verification':audit},indent=2))
