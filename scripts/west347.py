"""Complete half-second sequences, with aligned 346 and 347 model walks."""
from pathlib import Path
from PIL import Image,ImageDraw
import subprocess
root=Path('references')
d=root/'west347'
focus=Image.new('RGB',(1920,390*6))
for film,prefix,t0,first,count,selection in [
 ('162848','westGate',78,15,24,[4,20]),
 ('100416','path',21,0,29,[8,14]),
 ('170957','return',108,0,40,[18,26])]:
 source=next((root/'buildings').glob('2026121*/*'+film+'.mp4'))
 # Decode once in time order for every direction.
 subprocess.run(['ffmpeg','-v','error','-ss',str(t0),'-i',str(source),
                 '-vf','fps=2:start_time=0:round=up,scale=640:-2','-frames:v',str(count),
                 '-start_number','0','-y',str(d/(film+'-%03d.png'))],check=True)
 sheet=Image.new('RGB',(1920,390*count),'#16242a')
 for i in range(count):
  name=f'{prefix}{i+first:03}.jpg'
  for j,(src,title) in enumerate([(d/f'{film}-{i:03}.png',f'{film}   {t0+i/2:.1f}s'),
                                 (d/'before'/name,'346'),(d/name,'347')]):
   with Image.open(src) as im:
    assert im.size==(640,360),src
    sheet.paste(im,(640*j,390*i))
   ImageDraw.Draw(sheet).text((640*j+8,390*i+363),title,font_size=16)
  if i in selection:
   k=['162848','100416','170957'].index(film)*2+selection.index(i)
   focus.paste(sheet.crop((0,i*390,1920,(i+1)*390)),(0,k*390))
 sheet.save(d/(film+'.jpg'),quality=92)
focus.save(d/'review.jpg',quality=94)
focus.thumbnail((960,1300))
focus.save('/tmp/p347.jpg',quality=94)
