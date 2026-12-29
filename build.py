from PIL import Image,ImageDraw,ImageFilter,ImageChops
import base64,shutil
S='/mnt/user-data/uploads/1000251427.jpg';shutil.copy(S,'assets/template.jpg')
im=Image.open(S).convert('RGBA');k=4
m=Image.new('L',(im.width*k,im.height*k),255);d=ImageDraw.Draw(m)
d.rounded_rectangle([int(223.5*k),int(336.5*k),int(672.5*k),int(785.5*k)],14*k,fill=0)
P=[(558,855),(564,857),(580,928),(590,915),(608,882),(638,852),(678,828),(722,815),(775,812),(822,818),(862,838),(890,872),(880,790),(887,790),(915,885),(926,945),(918,1000),(895,1060),(620,1060),(582,1025),(570,975)]
d.polygon([((x/2+190)*k,(y/2+310)*k) for x,y in P],fill=255)
for x,y,a,c in [(240,354,1,1),(654,354,-1,1),(240,767,1,-1),(654,767,-1,-1)]:
    for r in [(x,y,x+25*a,y+1.5*c),(x,y,x+1.5*a,y+25*c)]:
        d.rectangle([min(r[0],r[2])*k,min(r[1],r[3])*k,max(r[0],r[2])*k,max(r[1],r[3])*k],fill=190)
o=im.copy();o.putalpha(m.resize(im.size,Image.LANCZOS));o.save('assets/template-overlay.png')
u=lambda f:'"data:image/'+("jpeg" if f.endswith("jpg") else "png")+';base64,'+base64.b64encode(open(f,'rb').read()).decode()+'"'
open('js/template-data.js','w').write(f"window.CIS_ASSETS={{base:{u(S)},overlay:{u('assets/template-overlay.png')}}};")
