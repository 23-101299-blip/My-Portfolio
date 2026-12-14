import re,base64,os
# Builds ../index.html from index.template.html, inlining the small UI images from img/.
t=open('index.template.html').read()
def r(m):
    k=m.group(1);w=f'img/{k}.webp';p=w if os.path.exists(w) else f'img/{k}.png'
    return f'data:image/{"webp" if p.endswith("webp") else "png"};base64,'+base64.b64encode(open(p,'rb').read()).decode()
s=re.sub(r'%%IMG_(\w+)%%',r,t)
i=s.index('<div id="smooth-wrapper">') if '<div id="smooth-wrapper">' in s else s.index('<div id="app">')
open('../index.html','w').write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aly Gameel Portfolio</title>'+s[:i]+'</head><body>'+s[i:]+'\n</body></html>\n')
print('built ../index.html')
