async function loadPhoto(file){
  if(file.size>60e6) throw Error('That file is over 60 MB. Choose a smaller photo.');
  const decode=async b=>{try{return await createImageBitmap(b,{imageOrientation:'from-image'})}catch(e){
    const i=new Image(),u=URL.createObjectURL(b);i.src=u;try{await i.decode();return i}finally{URL.revokeObjectURL(u)}}};
  let img;
  try{img=await decode(file)}catch(e){
    if(!/\.(heic|heif)$/i.test(file.name)&&!/hei[cf]/.test(file.type)) throw Error("Couldn't open this file. It may be damaged or unsupported.");
    if(!window.HeicTo) throw Error('The HEIC converter did not load. Connect to the internet and reload.');
    try{img=await decode(await HeicTo({blob:file,type:'image/jpeg',quality:.95}))}catch(x){throw Error("Couldn't convert this HEIC photo. Try exporting it as JPG.")}
  }
  const s=Math.min(1,4096/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c;
}
