from pathlib import Path
from PIL import Image
import subprocess
root=Path('references')
import os
d=Path(os.getenv('REVIEW_DIR',root/'west308'))
clip=next((root/'buildings').glob('*/*140832*mp4'))
subprocess.run(['ffmpeg','-v','error','-y','-i',str(clip),'-vf',"select='between(n,149,154)',scale=640:360",'-fps_mode','passthrough','-start_number','149',str(d/'raw%d.png')],check=True)
for name,rows in [('approach',['far','front','near','east']),('sequence',range(149,155))]:
 cols=2 if name=='approach' else 3
 out=Image.new('RGB',(640*cols,360*len(rows)))
 for j,key in enumerate(rows):
  filename=f'{key}.jpg' if cols==2 else f'court{key}.jpg'
  pics=[d/'before'/filename,d/filename]
  if cols==3:pics.insert(0,d/f'raw{key}.png')
  for i,path in enumerate(pics):
   a=Image.open(path)
   assert a.size==(640,360)
   out.paste(a,(640*i,360*j))
 out.save(d/(name+'.jpg'),quality=96)
