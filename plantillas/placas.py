# Genera las placas. Cada una: nombre -> html del cuerpo. Uso: python3 placas.py
from playwright.sync_api import sync_playwright
import os
AL='<div class=al>Beber con moderación. +18</div>'
LG='<img class=lg src=img/logo-navy.png>'
P={
'como-1':'<img class=pr src=img/vino.png style="right:34px;top:318px;height:1420px"><h1>No tenemos<b style="font-size:370px;line-height:.88">local.</b></h1>'+LG+'<div class=al style="left:300px;right:auto;bottom:66px">Beber con moderación. +18</div>',
'como-2':'<img class=pr src=img/br.png style="right:70px;top:470px;height:1240px"><h1 style="font-size:330px">Tenemos<b style="font-size:430px;line-height:.86">web.</b></h1><p style="top:790px;width:480px">Más de 280 productos, con el precio a la vista. Elegís y armás tu pedido desde el link del perfil.</p>'+LG,
'como-3':'<img class=pr src=img/off.png style="right:60px;top:600px;height:1010px"><h1 style="font-size:300px">Tenemos<b style="font-size:282px;line-height:.9">WhatsApp.</b></h1><p style="top:700px;width:480px">Me mandás el pedido y te confirmo precio, forma de pago y día. Te contesto yo, Agustín.</p>'+LG,
'como-4':'<img class=pr src=img/off.png style="left:80px;top:850px;height:560px"><img class=pr src=img/vino.png style="left:395px;top:590px;height:1130px"><img class=pr src=img/br.png style="right:64px;top:730px;height:800px"><h1 style="font-size:300px">Y te lo<b style="font-size:300px">llevo.</b></h1><p style="top:120px;left:690px;width:340px">A tu casa, en Santa Fe. Guardalo para cuando lo necesites.</p><img src=img/logo-navy.png style="position:absolute;left:690px;top:400px;height:92px"><div class=al style="right:auto;left:692px;top:520px;bottom:auto">Beber con moderación. +18</div>',
'mosquito':'<img class=pr src=img/off.png style="right:56px;top:560px;height:1060px"><h1 style="font-size:238px;white-space:nowrap">Este año dejo<b>las piernas.</b></h1><p style="top:560px;width:460px;font-size:46px;line-height:1.22">Me paso a los tobillos.</p><p style="top:720px;width:420px;font-size:30px">Propósitos 2027 del mosquito de tu pieza.</p>'+LG,
}
os.makedirs('out',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));g=b.new_page(viewport={'width':1080,'height':1350})
    for k,h in P.items():
        open('_t.html','w').write('<meta charset=utf8><link rel=stylesheet href=placa.css>'+h);g.goto('file://'+os.path.abspath('_t.html'));g.wait_for_timeout(400);g.screenshot(path=f'out/{k}.jpg',type='jpeg',quality=94)
