"""Compare complete video frames and matching walk poses without cropping."""
from pathlib import Path
import sys
import subprocess
from PIL import Image, ImageDraw

side = "--side-flight" in sys.argv
rail = "--rail-turn" in sys.argv
dest = Path("references/west361" if side else "references/west360" if rail else "references/west359")
frames = [('near',98.4),('pivot',99.2),('panel',103.8),('lookBack',165)]
if rail:
    frames = [('rising',100.0),('start',101.58),('close',102.5),('front',102.9)]
if side:
    frames = [('cross',99.65),('side',100.12),('first',101.58),('back',156)]
version = 361 if side else 360 if rail else 359
sheet = Image.new('RGB',(1440,1200),'#12232d')
draw = ImageDraw.Draw(sheet)
for i,(name,t) in enumerate(frames):
    still = dest / (name+'.png')
    if name in ('lookBack','back'):
        source = next(Path('references/buildings/20261217').glob('*121318*.mp4'))
        args = ['-i',str(source),'-vf',rf'select=eq(n\,{t})']
        caption = f'121318  frame {t}'
    else:
        source = next(Path('references/buildings/20261218').glob('*100416.mp4'))
        args = ['-ss',str(t),'-i',str(source)]
        caption = f'100416  {t}s'
    subprocess.run(['ffmpeg','-loglevel','error','-y',*args,'-frames:v','1',str(still)],check=True)
    for j,(label,path) in enumerate([(caption,still),(str(version-1),dest/'before'/f'{name}.jpg'),(str(version),dest/'after'/f'{name}.jpg')]):
        draw.text((j*480+7,i*300+7),label,fill='white')
        frame = Image.open(path)
        frame.thumbnail((480,270))
        sheet.paste(frame,(j*480,i*300+30))
sheet.save(dest/'focus.jpg',quality=94)
