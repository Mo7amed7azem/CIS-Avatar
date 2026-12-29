const art={};for(const k in CIS_ASSETS){art[k]=new Image();art[k].src=CIS_ASSETS[k]}
function render(ctx,W){
  const k=W/894,H=ctx.canvas.height;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);ctx.imageSmoothingQuality='high';
  if(!state.img){ctx.drawImage(art.base,0,0,W,H);return}
  const{x,y,s,r}=FRAME,p=scaleOf();ctx.save();ctx.scale(k,k);ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+s,y,x+s,y+s,r);ctx.arcTo(x+s,y+s,x,y+s,r);ctx.arcTo(x,y+s,x,y,r);ctx.arcTo(x,y,x+s,y,r);
  // 1px bleed avoids a seam under the antialiased overlay edge
  ctx.lineWidth=2;ctx.clip();ctx.translate(x+s/2+state.x,y+s/2+state.y);ctx.rotate(p.a);ctx.scale(state.flip?-p.s:p.s,p.s);
  ctx.drawImage(state.img,-state.img.width/2,-state.img.height/2);ctx.restore();ctx.drawImage(art.overlay,0,0,W,H);
}
function exportPNG(done){const c=document.createElement('canvas');c.width=2000;c.height=Math.round(2000*1120/894);render(c.getContext('2d'),2000);c.toBlob(done,'image/jpeg',.9)}
