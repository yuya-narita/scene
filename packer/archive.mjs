import {crc32} from './zip-write.mjs';
export const maxBytes=160*1024*1024;
const invalid=()=>{throw Error('ZIPの構造または内容が不正です。');};
export async function readArchive(file){
  if(file.size>maxBytes)throw Error('取り込み上限は160 MiBです。');
  const bytes=new Uint8Array(await file.arrayBuffer()), v=new DataView(bytes.buffer);
  const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
  let end=bytes.length-22;
  while(end>=0 && bytes.length-end<=65557){
    if(u32(end)===0x06054b50 && end+22+u16(end+20)===bytes.length)break;
    end--;
  }
  if(end<0||bytes.length-end>65557||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10))invalid();
  const count=u16(end+10), entries=new Map();
  let offset=u32(end+16), total=0;
  const central=offset;
  if(count>1500||offset+u32(end+12)!==end)invalid();
  for(let i=0;i<count;i++){
    if(offset+46>end||u32(offset)!==0x02014b50)invalid();
    const flags=u16(offset+8),method=u16(offset+10),crc=u32(offset+16);
    const packed=u32(offset+20),size=u32(offset+24),n=u16(offset+28),local=u32(offset+42);
    const raw=bytes.subarray(offset+46,offset+46+n);
    offset+=46+n+u16(offset+30)+u16(offset+32);
    let name;
    try{name=new TextDecoder('utf-8',{fatal:true}).decode(raw);}
    catch{if(flags&2048)invalid();name=new TextDecoder('shift_jis').decode(raw);}
    if(offset>end||!name||/[\\:\x00-\x1f]/.test(name)||name.startsWith('/')||name.split('/').some(x=>x==='..'||x==='.')||entries.has(name))invalid();
    if((flags&1)||![0,8].includes(method))throw Error('暗号化または未対応の圧縮方式です。');
    total+=size;
    if(size>32*1024*1024||total>maxBytes)throw Error('展開後のファイル容量が上限を超えます。');
    if(local+30>central||u32(local)!==0x04034b50||u16(local+8)!==method||u16(local+26)!==n)invalid();
    const start=local+30+n+u16(local+28);
    if(start+packed>central||!raw.every((b,i)=>bytes[local+30+i]===b))invalid();
    entries.set(name,async()=>{
      let data=bytes.subarray(start,start+packed);
      if(method===8){
        const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
        const out=new Uint8Array(size);
        let at=0;
        while(true){
          const {done,value}=await stream.read();
          if(done)break;
          if(at+value.length>size){await stream.cancel();invalid();}
          out.set(value,at);at+=value.length;
        }
        if(at!==size)invalid();
        data=out;
      }
      if(data.length!==size||crc32(data)!==crc)invalid();
      return data;
    });
  }
  if(offset!==end)invalid();
  return entries;
}
