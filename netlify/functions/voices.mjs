import {getStore} from '@netlify/blobs';
import {handle} from '../../lib/api.mjs';
export default async (req)=>{
 const secret=process.env.ADMIN_PASSWORD;
 try{return await handle(req, getStore({name:'navidad-2026-voces',consistency:'strong'}), secret);}
 catch(e){console.error('voices initialization',e?.message);return new Response(JSON.stringify({error:'Almacenamiento no disponible. Verifica el despliegue y la configuración en Netlify.'}),{status:503,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});}
};
