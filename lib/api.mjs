import { createHmac, timingSafeEqual } from 'node:crypto';
import { data } from './script.mjs';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}});
const equal=(a,b)=>{const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&timingSafeEqual(x,y)};
export const tokenFor=(secret,id)=>createHmac('sha256',secret).update('navidad-2026:'+id).digest('hex');
const assigned=(actorId)=>data.lines.flatMap(l=>l.assignments.filter(a=>a.actorId===actorId).map(a=>({...l,filename:a.filename,assignments:undefined})));
const allActors=()=>data.actors.map(a=>({...a,lines:assigned(a.id)}));
export function validWav(bytes){
 if(bytes.byteLength<46||bytes.byteLength>3969044)return false;
 const v=new DataView(bytes); const s=(o,n)=>String.fromCharCode(...new Uint8Array(bytes,o,n));
 return s(0,4)==='RIFF'&&s(8,4)==='WAVE'&&s(12,4)==='fmt '&&v.getUint32(4,true)===bytes.byteLength-8&&v.getUint32(16,true)===16&&v.getUint16(20,true)===1&&v.getUint16(22,true)===1&&v.getUint32(24,true)===44100&&v.getUint32(28,true)===88200&&v.getUint16(32,true)===2&&v.getUint16(34,true)===16&&s(36,4)==='data'&&v.getUint32(40,true)===bytes.byteLength-44&&(bytes.byteLength-44)%2===0;
}
export async function handle(req,store,secret){
 if(!secret||secret.length<16)return json({error:'El director debe configurar ADMIN_PASSWORD (mínimo 16 caracteres) en Netlify y volver a desplegar.'},503);
 const url=new URL(req.url), action=url.searchParams.get('action')||'info', auth=req.headers.get('Authorization')||'';
 const admin=equal(auth,'Admin '+secret); let actor=null;
 if(!admin&&auth.startsWith('Actor ')){const [id,t]=auth.slice(6).split(':');actor=data.actors.find(a=>a.id===id&&equal(t,tokenFor(secret,id)));}
 if(!admin&&!actor)return json({error:'Acceso inválido. Solicita un enlace privado nuevo al director o revisa tu contraseña.'},401);
 const id=admin?url.searchParams.get('actor'):actor.id;
 const code=url.searchParams.get('code');
 const line=id&&assigned(id).find(l=>l.code===code); const key=line?`${id}/${line.filename}`:null;
 try{
  if(req.method==='GET'&&action==='info'){
   const {blobs}=await store.list(actor?{prefix:actor.id+'/'}:{});
   const delivered=blobs.map(b=>b.key);
   if(admin)return json({admin:true,actors:allActors().map(a=>({...a,token:tokenFor(secret,a.id)})),scenes:data.scenes,delivered});
   return json({admin:false,actor:{...actor,lines:assigned(actor.id)},scenes:data.scenes,delivered});
  }
  if(!key)return json({error:'Intervención no asignada.'},403);
  if(req.method==='GET'&&action==='audio'){
   const bytes=await store.get(key,{type:'arrayBuffer'});if(!bytes)return json({error:'No hay grabación guardada.'},404);
   return new Response(bytes,{headers:{...headers,'Content-Type':'audio/wav','Content-Disposition':`attachment; filename="${line.filename}"`}});
  }
  if(req.method==='POST'&&action==='audio'&&!admin){
   if(Number(req.headers.get('content-length'))>3969044)return json({error:'El archivo supera 45 segundos.'},413);
   const bytes=await req.arrayBuffer();if(!validWav(bytes))return json({error:'Formato inválido. Graba desde la aplicación (WAV mono 44.1 kHz, 16 bits, máximo 45 s).'},400);
   await store.set(key,bytes,{metadata:{actor:id,code,uploadedAt:new Date().toISOString()}});return json({ok:true,key});
  }
  if(req.method==='DELETE'&&action==='audio'){await store.delete(key);return json({ok:true,key});}
  return json({error:'Operación no permitida.'},405);
 }catch(e){console.error('voices storage',e?.message);return json({error:'No se pudo acceder al almacenamiento. Reintenta; si persiste, avisa al director.'},500);}
}
