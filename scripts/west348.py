"""Uncropped fixed-model-camera replay at the joint fit stations."""
from PIL import Image, ImageDraw
from pathlib import Path
import subprocess
root=Path('references')
d=root/'west348'
rows=[('162848',k,t) for k,t in zip(['p86','p87','p88','p885','p89'],[86,87,88,88.5,89])]
rows += [('100416',k,t) for k,t in zip(['v1445','v1525','v157','v1625','v165'],[14.45,15.25,15.7,16.25,16.5])]
sheet=Image.new('RGB',(1920,390*len(rows)),'#16242a')
for i,(film,key,t) in enumerate(rows):
 source=next((root/'buildings').glob('2026121*/*'+film+'.mp4'))
 ref=d/f'{key}.png'
 subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',str(source),'-frames:v','1','-vf','scale=640:-2','-y',str(ref)],check=True)
 for j,(src,title) in enumerate([(ref,f'{film}  {t}s'),(d/'before'/f'{key}.jpg','347'),(d/f'{key}.jpg','348')]):
  with Image.open(src) as im:
   assert im.size==(640,360)
   sheet.paste(im,(640*j,390*i))
  ImageDraw.Draw(sheet).text((640*j+8,390*i+363),title,font_size=16)
sheet.save(d/'review.jpg',quality=94)
focus=Image.new('RGB',(1920,390*4))
for j,k in enumerate([1,2,7,8]):
 focus.paste(sheet.crop((0,k*390,1920,(k+1)*390)),(0,j*390))
focus.save(d/'focus.jpg',quality=94)
sheet.thumbnail((870,2000))
sheet.save('/tmp/p348.jpg',quality=92)
