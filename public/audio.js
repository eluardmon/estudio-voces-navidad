export const MAX_SECONDS=45;
export function encodeWav(chunks,rate){
 const size=chunks.reduce((n,c)=>n+c.length,0),src=new Float32Array(size);let offset=0;for(const c of chunks){src.set(c,offset);offset+=c.length;}
 const n=Math.min(44100*MAX_SECONDS,Math.floor(size*44100/rate));const b=new ArrayBuffer(44+n*2),v=new DataView(b);const str=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 str(0,'RIFF');v.setUint32(4,b.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,44100,true);v.setUint32(28,88200,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const pos=i*rate/44100,k=Math.floor(pos),f=pos-k,s=Math.max(-1,Math.min(1,src[k]*(1-f)+(src[Math.min(k+1,size-1)]||0)*f));v.setInt16(44+i*2,s<0?s*32768:s*32767,true);}
 return new Blob([b],{type:'audio/wav'});
}
export function saveFile(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}
// Standard ZIP, stored (no compression); individual WAVs retain original bytes.
const crcTable=Uint32Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=i&1?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
function crc32(a){let c=0xffffffff;for(const x of a)c=crcTable[(c^x)&255]^(c>>>8);return(c^0xffffffff)>>>0;}
export async function makeZip(files){const parts=[],central=[];let offset=0,centralSize=0;const enc=new TextEncoder();for(const f of files){const name=enc.encode(f.name),bytes=new Uint8Array(await f.blob.arrayBuffer()),crc=crc32(bytes);const lh=new Uint8Array(30+name.length),l=new DataView(lh.buffer);l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,33,true);l.setUint32(14,crc,true);l.setUint32(18,bytes.length,true);l.setUint32(22,bytes.length,true);l.setUint16(26,name.length,true);lh.set(name,30);parts.push(lh,bytes);const ch=new Uint8Array(46+name.length),c=new DataView(ch.buffer);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,33,true);c.setUint32(16,crc,true);c.setUint32(20,bytes.length,true);c.setUint32(24,bytes.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);ch.set(name,46);central.push(ch);offset+=lh.length+bytes.length;centralSize+=ch.length;}
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true);return new Blob([...parts,...central,end],{type:'application/zip'});}
