const $=id=>document.getElementById(id),cv=$('view'),ctx=cv.getContext('2d'),say=t=>$('msg').textContent=t;
let job=0,queued=false;
function draw(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render(ctx,894);$('zoom').value=state.zoom;$('rot').value=state.rot})}
function reset(){Object.assign(state,{zoom:1,rot:0,flip:false,x:0,y:0});draw()}
function ready(on){$('tools').disabled=$('save').disabled=!on;cv.classList.toggle('on',on);$('pick').textContent=on?'Replace photo':'Upload photo'}
async function open(f){if(!f)return;const n=++job;say('Opening photo…');
  try{const img=await loadPhoto(f);if(n!==job)return;state.img=img;reset();ready(true);say('Drag to move. Pinch or scroll to zoom.')}catch(e){if(n===job)say(e.message)}}
$('pick').onclick=()=>$('file').click();$('file').onchange=e=>{open(e.target.files[0]);e.target.value=''};
for(const t of ['dragover','dragleave','drop'])addEventListener(t,e=>{e.preventDefault();$('drop').classList.toggle('over',t==='dragover');if(t==='drop')open(e.dataTransfer.files[0])});
$('zoom').oninput=e=>{zoomAt(+e.target.value,448,561);draw()};
$('rot').oninput=e=>{state.rot=+e.target.value;clamp();draw()};
$('flip').onclick=()=>{state.flip=!state.flip;draw()};$('reset').onclick=reset;
$('remove').onclick=()=>{job++;state.img=null;reset();ready(false);say('Photo removed.')};
const pts=new Map(),at=e=>{const r=cv.getBoundingClientRect(),k=894/r.width;return{x:(e.clientX-r.left)*k,y:(e.clientY-r.top)*k}};
cv.onpointerdown=e=>{if(!state.img)return;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,at(e))};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;const before=[...pts.values()];pts.set(e.pointerId,at(e));const now=[...pts.values()];
  const mid=a=>({x:(a[0].x+(a[1]||a[0]).x)/2,y:(a[0].y+(a[1]||a[0]).y)/2}),gap=a=>Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
  const m=mid(before),n=mid(now);state.x+=n.x-m.x;state.y+=n.y-m.y;
  if(now.length>1&&gap(before))zoomAt(state.zoom*gap(now)/gap(before),n.x,n.y);else clamp();draw()};
cv.onpointerup=cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.addEventListener('wheel',e=>{if(!state.img)return;e.preventDefault();const p=at(e);zoomAt(state.zoom*Math.exp(-e.deltaY*.0015),p.x,p.y);draw()},{passive:false});
$('save').onclick=()=>exportPNG(b=>{if(!b)return say('Export failed. Close other tabs and try again.');const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='CIS-GenXI-avatar.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)});
art.base.decode().then(draw);
