from pathlib import Path
import subprocess as sp
import io
from PIL import Image, ImageDraw
d=Path('references/west303')
for prefix,num,start in [('b','162848',94),('climb','100416',6),('descent','170957',131)]:
 n=len(list(d.glob(prefix+'[0-9][0-9][0-9].jpg')))
 if not n:raise FileNotFoundError("Run node scripts/west-review.cjs --garage first")
 vid=next(Path('references/buildings').glob('*/*'+num+'.mp4'))
 sp.run(['ffmpeg','-loglevel','error','-y','-ss',str(start),'-i',str(vid),'-framerate','2','-i',str(d/(prefix+'%03d.jpg')),'-filter_complex','[0:v]fps=2,scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2,setsar=1[a];[1:v]scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2,setsar=1[b];[a][b]hstack=shortest=1,fps=24','-t',str(n/2),'-an','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-movflags','+faststart',str(d/(prefix+'.mp4'))],check=True)

out=Image.new('RGB',(1280,6*396),'#162521')
for i,(file,t,label) in enumerate([('descent',5,'170957  02:16'),('b',8.5,'162848  01:42.5'),('b',7,'162848  01:41'),('b',10,'162848  01:44'),('climb',2,'100416  00:08'),('climb',0,'100416  00:06')]):
 a=Image.open(io.BytesIO(sp.check_output(['ffmpeg','-loglevel','error','-ss',str(t),'-i',str(d/(file+'.mp4')),'-frames:v','1','-f','image2pipe','-vcodec','mjpeg','-'])))
 out.paste(a,(0,i*396));ImageDraw.Draw(out).text((15,i*396+366),label+' '*78+'3D    60 deg    1x',font_size=18)
out.save(d/'comparison.jpg',quality=94)
