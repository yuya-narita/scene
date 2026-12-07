  const ZIP_TEXT_ENCODER=new TextEncoder();
  const ZIP_TEXT_DECODER=new TextDecoder('utf-8');

  function zipU16(view,offset,value){ view.setUint16(offset,value,true); }
  function zipU32(view,offset,value){ view.setUint32(offset,value>>>0,true); }

  function crc32(bytes){
    let crc=0xFFFFFFFF;
    for(let i=0;i<bytes.length;i++){
      crc^=bytes[i];
      for(let k=0;k<8;k++) crc=(crc>>>1)^((crc&1)?0xEDB88320:0);
    }
    return (crc^0xFFFFFFFF)>>>0;
  }
  // ZIP writer: DEFLATE JSON when supported; STORE media and fallback.
  async function packSceneZipEntry(name,data){
  // Only JSON benefits substantially; preserve existing media bytes.
  if(!/\.json$/i.test(name)||data.length<128||typeof CompressionStream!=='function'||typeof DecompressionStream!=='function')return {method:0,packed:data};
  try{
    new DecompressionStream('deflate-raw');
    const stream=new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    const packed=new Uint8Array(await new Response(stream).arrayBuffer());
    if(packed.length<data.length)return {method:8,packed};
  }catch(_){ /* Unsupported browser or compression failure: retain STORE. */ }
  return {method:0,packed:data};
}
async function makeStoreZip(entries,onProgress=null){
    const locals=[];
    const centrals=[];
    let offset=0;

    for(const entry of entries){
      const nameBytes=ZIP_TEXT_ENCODER.encode(entry.name);
      const data=entry.bytes instanceof Uint8Array ? entry.bytes : new Uint8Array(entry.bytes);
      const crc=crc32(data);
      const {method,packed}=await packSceneZipEntry(entry.name,data);

      const local=new Uint8Array(30+nameBytes.length+packed.length);
      const lv=new DataView(local.buffer);
      zipU32(lv,0,0x04034b50);
      zipU16(lv,4,20);
      zipU16(lv,6,0x0800); // UTF-8 names
      zipU16(lv,8,method);      // compression method
      zipU16(lv,10,0); zipU16(lv,12,0);
      zipU32(lv,14,crc);
      zipU32(lv,18,packed.length);
      zipU32(lv,22,data.length);
      zipU16(lv,26,nameBytes.length);
      zipU16(lv,28,0);
      local.set(nameBytes,30);
      local.set(packed,30+nameBytes.length);
      locals.push(local);

      const central=new Uint8Array(46+nameBytes.length);
      const cv=new DataView(central.buffer);
      zipU32(cv,0,0x02014b50);
      zipU16(cv,4,20);
      zipU16(cv,6,20);
      zipU16(cv,8,0x0800);
      zipU16(cv,10,method);
      zipU16(cv,12,0); zipU16(cv,14,0);
      zipU32(cv,16,crc);
      zipU32(cv,20,packed.length);
      zipU32(cv,24,data.length);
      zipU16(cv,28,nameBytes.length);
      zipU16(cv,30,0); zipU16(cv,32,0);
      zipU16(cv,34,0); zipU16(cv,36,0);
      zipU32(cv,38,0);
      zipU32(cv,42,offset);
      central.set(nameBytes,46);
      centrals.push(central);

      offset+=local.length;
      onProgress?.(locals.length,entries.length);
      if(onProgress)await new Promise(resolve=>setTimeout(resolve,0));
    }

    const centralOffset=offset;
    const centralSize=centrals.reduce((n,x)=>n+x.length,0);
    const end=new Uint8Array(22);
    const ev=new DataView(end.buffer);
    zipU32(ev,0,0x06054b50);
    zipU16(ev,4,0); zipU16(ev,6,0);
    zipU16(ev,8,entries.length);
    zipU16(ev,10,entries.length);
    zipU32(ev,12,centralSize);
    zipU32(ev,16,centralOffset);
    zipU16(ev,20,0);

    return new Blob([...locals,...centrals,end],{type:'application/zip'});
  }
export {crc32,makeStoreZip};
