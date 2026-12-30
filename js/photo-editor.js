const FRAME={x:223.5,y:336.5,s:449,r:14};
const state={img:null,zoom:1,rot:0,flip:false,x:0,y:0};
const scaleOf=()=>{const a=state.rot*Math.PI/180,n=FRAME.s*(Math.abs(Math.cos(a))+Math.abs(Math.sin(a)));return{a,n,s:n/Math.min(state.img.width,state.img.height)*state.zoom}};
function clamp(){ // keeps the window fully covered at any rotation
  const{a,n,s}=scaleOf(),c=Math.cos(a),q=Math.sin(a),lim=(v,d)=>{const m=Math.max(0,(d*s-n)/2);return Math.max(-m,Math.min(m,v))};
  const u=lim(state.x*c+state.y*q,state.img.width),v=lim(-state.x*q+state.y*c,state.img.height);
  state.x=u*c-v*q;state.y=u*q+v*c;
}
function zoomAt(z,px,py){z=Math.max(1,Math.min(5,z));const f=z/state.zoom,dx=px-(FRAME.x+FRAME.s/2),dy=py-(FRAME.y+FRAME.s/2);
  state.x=dx-(dx-state.x)*f;state.y=dy-(dy-state.y)*f;state.zoom=z;clamp()}
