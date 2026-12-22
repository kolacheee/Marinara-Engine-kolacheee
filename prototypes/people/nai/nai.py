import json,sys,io,zipfile,urllib.request,base64
H="https://image.novelai.net"
def anlas():
    d=json.load(urllib.request.urlopen(urllib.request.Request(H+"/user/subscription",headers={"User-Agent":"curl/8.5.0"})));t=d["trainingStepsLeft"]
    return t["fixedTrainingStepsLeft"]+t["purchasedTrainingSteps"],d["usage"]["percent"]
NEG="blurry, lowres, jpeg artifacts, gradient, smooth shading, 3d, realistic, text, watermark, hair, face, eyes, extra arms, extra legs, extra people"
def i2i(img,prompt,out,strength=.6,seed=1,noise=0,mask=None,model="nai-diffusion-5-full",neg=NEG,scale=6):
    from PIL import Image
    im=Image.open(img).convert('RGB') if isinstance(img,str) else img
    f=io.BytesIO();im.save(f,'PNG');b=base64.b64encode(f.getvalue()).decode()
    assert im.width*im.height<=1048576,im.size
    p=dict(width=im.width,height=im.height,n_samples=1,ucPreset=0,negative_prompt=neg,seed=seed,scale=scale,steps=28,sampler="k_euler_ancestral",noise_schedule="karras",params_version=3,
      v4_prompt={"caption":{"base_caption":prompt,"char_captions":[]},"use_coords":False,"use_order":True},v4_negative_prompt={"caption":{"base_caption":neg,"char_captions":[]},"use_coords":False,"use_order":True},
      image=b,strength=strength,noise=noise,extra_noise_seed=seed,color_correct=False)
    act="img2img"
    if mask is not None:
        g=io.BytesIO();mask.save(g,'PNG');p.update(mask=base64.b64encode(g.getvalue()).decode(),add_original_image=True,img2img=dict(strength=strength,noise=noise,extra_noise_seed=seed,color_correct=False));act="infill";model+="-inpainting"
    r=urllib.request.Request(H+"/ai/generate-image",data=json.dumps({"input":prompt,"model":model,"action":act,"parameters":p,"use_new_shared_trial":True}).encode(),headers={"Content-Type":"application/json","User-Agent":"curl/8.5.0"})
    import fcntl,time
    with open('/tmp/nai.lock','w') as lk:      # one drawing at a time
        fcntl.flock(lk,fcntl.LOCK_EX)
        for n in range(6):
            try: z=zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(r,timeout=100).read())); break
            except urllib.error.HTTPError as e: print('HTTP',e.code,e.read()[:200],flush=True); time.sleep(3+4*n)
            except Exception as e: print('net',repr(e)[:100],flush=True); time.sleep(3+4*n)
        else: raise RuntimeError('no drawing')
    open(out,'wb').write(z.read(z.namelist()[0]))
