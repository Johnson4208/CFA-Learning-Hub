import base64, hashlib, io, json, pathlib, urllib.request, urllib.parse, time
from PIL import Image, ImageOps
manifest=json.loads(pathlib.Path("research/portraits.json").read_text())
for p in manifest:
    if p.get('status') == 'local': continue
    time.sleep(3)
    try:
        name=p["file"].replace(" ","_")
        digest=hashlib.md5(name.encode()).hexdigest()
        url="https://upload.wikimedia.org/wikipedia/commons/"+digest[0]+"/"+digest[:2]+"/"+urllib.parse.quote(name,safe="")
        request=urllib.request.Request(url,headers={"User-Agent":"CFA-Learning-Hub educational portrait archive/1.0 (public GitHub project)"})
        with urllib.request.urlopen(request,timeout=20) as r:
            raw=r.read(12_000_001)
        if len(raw)>12_000_000: raise ValueError("file too large")
        im=ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert("RGB")
        im.thumbnail((280,340),Image.Resampling.LANCZOS)
        out=io.BytesIO()
        im.save(out,format="JPEG",quality=78,optimize=True)
        data=out.getvalue()
        enc=base64.b64encode(data).decode()
        chunks=[enc[i:i+3000] for i in range(0,len(enc),3000)]
        print("PORTRAIT_BEGIN "+p["id"]+" "+str(len(chunks))+" "+hashlib.sha256(data).hexdigest(),flush=True)
        for i,chunk in enumerate(chunks): print("PORTRAIT_CHUNK "+p["id"]+" "+str(i)+" "+chunk,flush=True)
        print("PORTRAIT_END "+p["id"],flush=True)
    except Exception as e: print("PORTRAIT_ERROR "+p["id"]+" "+str(e),flush=True)
