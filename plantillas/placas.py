# Genera las placas. Cada una: nombre -> html del cuerpo. Las que empiezan con "st-" son historias (1080x1920).
# Uso: python3 placas.py [nombre ...]
from playwright.sync_api import sync_playwright
import os,sys
LG='<img class=lg src=img/logo-navy.png>'
V='Beber con moderación. +18'
def al(s): return f'<div class=al style="{s}">{V}</div>'
def pr(f,s): return f'<img class=pr src=img/{f}.png style="{s}">'
def et(n,p,x,s): return f'<div class=et style="{s}"><i>{n}</i><b>{p}</b><div class=bc></div><u>{x}</u></div>'
E1=lambda s:et('Nivea Sun FPS 50, 200 ml','$24.641','Precio visto en una farmacia online el 26/12/2026',s)
E2=lambda s:et('Nivea Sun FPS 50, 200 ml','$17.200','Te lo llevo en Santa Fe',s)
P={
'como-1':pr('vino','right:34px;top:318px;height:1420px')+'<h1>No tenemos<b style="font-size:370px;line-height:.88">local.</b></h1>'+LG+al('left:300px;right:auto;bottom:66px'),
'como-2':pr('br','right:70px;top:470px;height:1240px')+'<h1 style="font-size:330px">Tenemos<b style="font-size:430px;line-height:.86">web.</b></h1><p style="top:790px;width:480px">Más de 280 productos, con el precio a la vista. Elegís y armás tu pedido desde el link del perfil.</p>'+LG,
'como-3':pr('off','right:60px;top:600px;height:1010px')+'<h1 style="font-size:300px">Tenemos<b style="font-size:282px;line-height:.9">WhatsApp.</b></h1><p style="top:700px;width:480px">Me mandás el pedido y te confirmo precio, forma de pago y día. Te contesto yo, Agustín.</p>'+LG,
'como-4':pr('off','left:80px;top:850px;height:560px')+pr('vino','left:395px;top:590px;height:1130px')+pr('br','right:64px;top:730px;height:800px')+'<h1 style="font-size:300px">Y te lo<b style="font-size:300px">llevo.</b></h1><p style="top:120px;left:690px;width:340px">A tu casa, en Santa Fe. Guardalo para cuando lo necesites.</p><img src=img/logo-navy.png style="position:absolute;left:690px;top:400px;height:92px">'+al('right:auto;left:692px;top:520px;bottom:auto'),
'mosquito':pr('off','right:56px;top:560px;height:1060px')+'<h1 style="font-size:238px;white-space:nowrap">Este año dejo<b>las piernas.</b></h1><p style="top:560px;width:460px;font-size:46px;line-height:1.22">Me paso a los tobillos.</p><p style="top:720px;width:420px;font-size:30px">Propósitos 2027 del mosquito de tu pieza.</p>'+LG,
'nivea-1':pr('fps50','right:76px;top:628px;height:860px')+'<h1 style="font-size:292px;line-height:1.02">¿Te dolió<b>el precio?</b></h1><p style="top:690px;width:500px;font-size:42px;line-height:1.28">Mandame la foto. Si te lo mejoro, te lo llevo y pagás cuando lo tenés en la mano.</p><p style="top:1010px;width:480px;font-size:30px">Si no puedo, te lo digo y compralo ahí tranquilo.</p>'+LG,
'nivea-4':pr('fps50','right:76px;top:575px;height:890px')+'<h1 style="font-size:268px">Queda todo<b style="font-size:250px;line-height:.95">enero de sol.</b></h1><h1 style="top:580px;font-size:236px">$17.200</h1><p style="top:830px;width:500px;font-size:38px">FPS 50, 200 ml. Te lo llevo y pagás cuando lo tenés en la mano.</p>'+LG,
'chamuyo':pr('br','right:64px;top:650px;height:1140px')+'<h1 style="font-size:280px;line-height:1.02">¿Y si es un<b style="font-size:306px;line-height:.95">chamuyo?</b></h1><p style="top:660px;width:470px">Buena pregunta. Por eso los Nivea los pagás recién cuando los tenés en la mano.</p><p style="top:910px;width:450px">Te lo llevo, lo revisás y ahí me pagás. Nada antes.</p>'+LG,
'pileta-1':pr('off','left:90px;top:800px;height:640px')+pr('vino','left:410px;top:640px;height:1130px')+pr('br','right:70px;top:760px;height:850px')+'<h1 style="font-size:222px">Los 4 que caen<b>a la pileta.</b></h1>'+al('left:66px;right:auto;top:520px;bottom:auto'),
'pileta-2':pr('br','right:64px;top:600px;height:1140px')+'<h1 style="font-size:282px">El que pide<b>protector.</b></h1><p style="top:660px;width:450px;font-size:42px">Nunca trajo uno. Nunca va a traer.</p>'+LG,
'pileta-3':'<div class=pr style="left:230px;top:640px;width:980px;height:980px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#FFD36B,#FF9A2E 55%,#F2602B)"></div><h1 style="font-size:282px">El que dice<b style="font-size:182px;line-height:1.1">“yo no me quemo”.</b></h1><p style="top:1010px;left:480px;width:520px;font-size:48px">A las ocho está color camarón.</p>'+LG,
'pileta-4':pr('off','right:56px;top:600px;height:1010px')+'<h1 style="font-size:262px">El que atrae<b style="font-size:226px;line-height:.95">los mosquitos.</b></h1><p style="top:660px;width:440px;font-size:42px">Sentate al lado. Mejor él que vos.</p>'+LG,
'pileta-5':pr('vino','right:44px;top:575px;height:1420px')+'<h1 style="font-size:282px">El que trae<b style="font-size:300px">buen vino.</b></h1><p style="top:680px;width:480px;font-size:42px">A ese invitalo siempre. Etiquetá a los cuatro.</p>'+LG+al('left:300px;right:auto;bottom:66px'),
'st-iluminado':pr('vino','right:60px;top:890px;height:1500px')+'<h1 style="font-size:292px;line-height:1.04">¿Cuánto<b>pagarías?</b></h1><p style="top:960px;width:480px;font-size:46px">En internet lo vi hasta $165.000. Mi precio está en el reel nuevo.</p>'+LG+al('left:66px;right:auto;bottom:auto;top:1630px;font-size:24px'),
'st-nivea1':pr('fps50','right:50px;top:900px;height:1180px')+'<h1 style="font-size:292px;line-height:1.02">¿Te dolió<b>el precio?</b></h1><p style="top:960px;width:480px;font-size:46px">Respondé con la foto del precio en tu farmacia. Te digo si te lo mejoro.</p>'+LG,
'st-web':pr('br','right:60px;top:900px;height:1200px')+'<h1 style="font-size:330px">Más de<b style="font-size:430px;line-height:.86">280</b></h1><p style="top:1000px;width:480px;font-size:46px">productos con el precio a la vista. Entrá desde el link del perfil.</p>'+LG,
'st-local':pr('vino','right:40px;top:640px;height:1560px')+'<h1>No tenemos<b style="font-size:370px;line-height:.88">local.</b></h1><p style="top:930px;width:500px;font-size:46px">Te cuento cómo comprar igual: está en el perfil.</p>'+LG+al('left:66px;right:auto;bottom:auto;top:1630px;font-size:24px'),
'st-mosquito':pr('off','right:56px;top:880px;height:1240px')+'<h1 style="font-size:238px;white-space:nowrap">Este año dejo<b>las piernas.</b></h1><p style="top:820px;width:460px;font-size:52px;line-height:1.22">Me paso a los tobillos.</p><p style="top:1010px;width:400px;font-size:34px">Propósitos 2027 del mosquito de tu pieza.</p>'+LG,
'st-chamuyo':pr('br','right:60px;top:900px;height:1200px')+'<h1 style="font-size:280px;line-height:1.02">¿Y si es un<b style="font-size:306px;line-height:.95">chamuyo?</b></h1><p style="top:930px;width:470px;font-size:46px">Los Nivea los pagás cuando los tenés en la mano. Nada antes.</p>'+LG,
'st-nivea4':pr('fps50','right:50px;top:860px;height:1180px')+'<h1 style="font-size:268px">Queda todo<b style="font-size:250px;line-height:.95">enero de sol.</b></h1><h1 style="top:830px;font-size:236px">$17.200</h1><p style="top:1090px;width:480px;font-size:44px">FPS 50, 200 ml. Pagás cuando lo tenés en la mano. Respondé y te lo reservo.</p>'+LG,
'st-pileta':pr('off','right:56px;top:880px;height:1240px')+'<h1 style="font-size:222px">Los 4 que caen<b>a la pileta.</b></h1><p style="top:900px;width:390px;font-size:44px">Seguro que sos uno. Están los cuatro en el perfil.</p>'+LG,
}
os.makedirs('out',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'))
    for k,h in P.items():
        if len(sys.argv)>1 and k not in sys.argv[1:]: continue
        st=k.startswith('st-');g=b.new_page(viewport={'width':1080,'height':1920 if st else 1350})
        open('_t.html','w').write(f'<meta charset=utf8><link rel=stylesheet href=placa.css><body class="{"st" if st else ""}">'+h);g.goto('file://'+os.path.abspath('_t.html'));g.wait_for_timeout(400);g.screenshot(path=f'out/{k}.jpg',type='jpeg',quality=94);g.close()
