/* Oman Outlet | 3.3 | Easy Orders */
(()=>{
'use strict';
const storeOrigins = ['https://kayaegy.myeasyorders.com', 'https://oman-ae.com', 'https://www.oman-ae.com'];
if(!storeOrigins.includes(location.origin)||window.__ooStore33)return;
window.__ooStore33=true;
function theme(id,css){
 if(document.getElementById(id))return;
 const style=document.createElement('style');
 style.id=id;style.textContent=css;document.head.append(style);
}
theme("oman-v3-style","@font-face{font-family:OmanText;src:url(https://raghdacanva-maker.github.io/oman-outlet/brand/fonts/Alexandria-VF.ttf);font-weight:100 900;font-display:swap}\n@font-face{font-family:OmanTitle;src:url(https://raghdacanva-maker.github.io/oman-outlet/brand/fonts/ArefRuqaa-Bold.ttf);font-weight:700;font-display:swap}\n.oo-product #product-id{--ink:#382518;--cream:#fff7e9;--gold:#f3d9a3;background:#f5ead8 url(https://raghdacanva-maker.github.io/oman-outlet/img/st-satinw.webp) center top/cover fixed!important;min-height:74svh;padding:0 0 30px!important;font:400 16px/1.75 OmanText,sans-serif;color:var(--ink);direction:rtl}\n.oo-product #product-id>div.hidden:first-child:has(a[href=\"/\"]),.oo-product #product-id>#oman-easyorders-storefront{display:none!important}\n.oo-product #product-id>.product_container{display:block!important;width:100%!important;max-width:1160px!important;margin:auto!important;padding:32px 24px 4px!important}\n.oo-product #product-id .p_content_container{display:grid!important;grid-template-columns:minmax(0,43fr) minmax(0,57fr)!important;gap:clamp(22px,4vw,62px);align-items:start}\n.oo-product #product-id .p_gallery_container,.oo-product #product-id .p_details_container{grid-column:auto!important;min-width:0;margin:0!important}\n.oo-product #product-id .p_gallery_container{position:sticky!important;top:120px!important;align-self:start;display:grid;place-items:center;padding:20px 0}\n.oo-product #product-id .p_gallery_container img{max-height:320px!important;width:auto!important;object-fit:contain!important}\n.oo-product #product-id .p_gallery_container.oo-ready>:not(.oo-photo){display:none!important}\n.oo-product #product-id img.oo-photo[hidden]{display:none!important}\n.oo-product #product-id img.oo-photo{display:block!important;width:100%!important;max-width:350px!important;height:clamp(232px,37svh,320px)!important;object-position:center;filter:drop-shadow(-5px 9px 8px #39241840);margin:auto}\n.oo-product #product-id .p_details_container{position:relative!important;top:auto!important;padding:32px clamp(20px,3vw,40px) 28px!important;border-radius:22px;background:linear-gradient(#2c1d1478,#2c1d14a8),url(https://raghdacanva-maker.github.io/oman-outlet/img/st-c-black.webp) center/cover;color:var(--cream);box-shadow:0 9px 26px #3623121c;overflow-wrap:anywhere}\n.oo-product #product-id h1.product_name{font:700 clamp(30px,3.3vw,43px)/1.36 OmanTitle,serif!important;margin:0 0 10px!important;letter-spacing:0!important;color:var(--cream)!important}\n.oo-product #product-id .p_details_container .relative.flex-col>p{color:var(--cream)!important;font:400 15px/1.8 OmanText,sans-serif!important;margin:0 0 12px!important}\n.oo-product #product-id .p_details_container .relative.flex-col>a:first-child{display:none}\n.oo-product #product-id .p_details_container :is(div.text-skin-primary,div.text-skin-primary>*,p.line-through,p.line-through *){color:var(--gold)!important;font-family:OmanText,sans-serif}\n.oo-product #product-id .p_details_container p.line-through{font-size:14px!important;opacity:.8}\n.oo-product #product-id .p_details_container div.text-skin-primary>p{font-size:25px!important}\n.oo-product #product-id .p_details_container :is(.checkout_btn,.add_to_cart_btn){min-height:48px!important;padding:8px 12px!important;border-radius:12px!important;white-space:normal;font:600 16px/1.45 OmanText,sans-serif!important;cursor:pointer}\n.oo-product #product-id .p_details_container .checkout_btn{color:var(--ink)!important;background:#dbb975 url(https://raghdacanva-maker.github.io/oman-outlet/img/st-btn.webp) center/cover!important;border:1px solid #ffdfa454!important}\n.oo-product #product-id .p_details_container .add_to_cart_btn{color:var(--cream)!important;background:#301e1490!important;border:1px solid #f9dfb5!important;flex:1;min-width:0}\n.oo-product #product-id .p_details_container div:has(>.checkout_btn){margin-top:18px!important;gap:10px!important}\n.oo-product #product-id .p_details_container div:has(>.add_to_cart_btn){display:flex!important;gap:10px!important;margin:0!important}\n.oo-product #product-id .add_to_cart_btn+div{color:#382518!important;background:#fff6e7!important;border-radius:12px!important;padding:2px 4px!important;margin:0!important;gap:3px!important;min-width:110px}\n.oo-product #product-id .add_to_cart_btn+div :is(p,button){color:#382518!important;line-height:1.4}\n.oo-product #product-id .add_to_cart_btn+div button{background:transparent!important;display:grid;place-items:center;margin:0!important;width:34px;height:40px}\n.oo-product #product-id .p_details_container button:disabled{opacity:.53;cursor:default}\n.oo-product #product-id .p_details_container button:focus-visible{outline:2px solid #f9deb1;outline-offset:3px}\n.oo-product #product-id .p_details_container :is(.checkout_btn,.add_to_cart_btn):hover{filter:brightness(1.1)}\n.oo-product #product-id .oo-details{margin-top:20px}\n.oo-product #product-id .oo-details dl{margin:0}\n.oo-product #product-id .oo-details dl>div{border-top:1px solid #ffefcf42;padding:12px 0;display:grid;grid-template-columns:90px minmax(0,1fr);gap:12px;align-items:center}\n.oo-product #product-id .oo-details dt{font:700 19px/1.4 OmanTitle,serif;color:var(--gold)}\n.oo-product #product-id .oo-details dd{font:400 14px/1.75 OmanText,sans-serif;color:var(--cream);margin:0}\n.oo-product #product-id .oo-seals{border-top:1px solid #ffefcf42;display:flex;padding:20px 0 0;gap:4px;color:var(--cream)}\n.oo-seals div{flex:1;text-align:center;font-size:12px;line-height:1.6}\n.oo-seals img{margin:0 auto 6px;width:46px;height:46px;object-fit:contain}\n.oo-product #product-id .oo-old-description{display:none!important}\n.oo-product #product-id .oo-related{max-width:1160px;margin:30px auto 0;padding:0 22px}\n.oo-product #product-id .oo-related h2{font:700 32px/1.45 OmanTitle,serif;color:var(--ink);text-align:center;margin-bottom:14px}\n.oo-related .oo-row{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 1px 16px}\n.oo-product #product-id .oo-row>a{display:grid;grid-template-rows:auto 1fr auto;gap:8px;flex:0 0 calc((100% - 64px)/5);min-width:0;scroll-snap-align:start;text-align:center;text-decoration:none;padding:16px 10px 12px;background:#fffaf0c7;border-radius:17px;border:1px solid #fff;box-shadow:0 5px 12px #57361d14;color:var(--ink)}\n.oo-product #product-id .oo-row img{height:150px!important;width:100%!important;object-fit:contain;filter:drop-shadow(-2px 4px 4px #39241833)}\n.oo-row strong{font:600 14px/1.55 OmanText,sans-serif;align-self:center}\n.oo-row span{background:#d6af6b url(https://raghdacanva-maker.github.io/oman-outlet/img/st-btn.webp) center/cover;color:#382518;padding:8px;border-radius:9px;font:600 13px/1.7 OmanText,sans-serif}\n.oo-related .oo-switch{display:flex;justify-content:center;gap:18px;margin:6px auto 16px}\n.oo-related .oo-switch button{background:#3a291c;color:#fff8ec;border-radius:50%;width:40px;height:40px;font:24px/1 sans-serif}\n.oo-product #product-id .oo-return{display:none}\n@media(max-width:850px){\n.oo-product #product-id{background-image:url(https://raghdacanva-maker.github.io/oman-outlet/img/st-satin.webp)!important;background-attachment:scroll}\n.oo-product #product-id>.product_container{max-width:610px!important;padding:0 12px 6px!important}\n.oo-product #product-id .p_content_container{grid-template-columns:minmax(0,1fr)!important;gap:0}\n.oo-product #product-id .p_gallery_container{position:relative!important;top:auto!important;padding:12px 0}\n.oo-product #product-id .p_gallery_container img{max-height:220px!important}\n.oo-product #product-id img.oo-photo{height:clamp(156px,26svh,220px)!important;max-width:272px!important}\n.oo-product #product-id .p_details_container{padding:20px 16px!important;border-radius:16px}\n.oo-product #product-id h1.product_name{font-size:29px!important}\n.oo-product #product-id .p_details_container .relative.flex-col>p{font-size:14px!important}\n.oo-product #product-id .oo-details dl>div{grid-template-columns:77px minmax(0,1fr);gap:8px}\n.oo-product #product-id .oo-details dt{font-size:17px}\n.oo-product #product-id .oo-related{padding:0 12px}\n.oo-product #product-id .oo-row>a{flex-basis:calc((100% - 16px)/2)}\n.oo-product #product-id .oo-row img{height:118px!important}\n.oo-product #product-id .oo-return:not([hidden]){position:fixed;inset:auto 14px calc(12px + env(safe-area-inset-bottom)) 14px;display:block;background:#362419;color:#fff3de;z-index:19;border:1px solid #b8955f;border-radius:14px;padding:12px;box-shadow:0 4px 12px #27190b33;font:500 15px/1.5 OmanText,sans-serif}\n}\n@media(max-width:370px){\n.oo-product #product-id .p_details_container :is(.checkout_btn,.add_to_cart_btn){font-size:14px!important;padding-inline:5px!important}\n.oo-product #product-id .add_to_cart_btn+div{min-width:96px}\n.oo-product #product-id .add_to_cart_btn+div button{width:29px}\n}\n\n.oo-product #product-id .p_gallery_container:not(.oo-ready) .sphinx_product_active_img{object-fit:contain!important;max-height:320px!important}\n.oo-product #product-id .p_gallery_container:not(.oo-ready) .sphinx_product_images_grid img{max-height:85px!important}\n.oo-product #product-id .p_gallery_container.oo-ready{background:none!important}\n.oo-product #product-id .p_details_container div:has(>.checkout_btn):has(>div>.add_to_cart_btn){display:flex;flex-direction:column-reverse}\n.oo-product #product-id .p_details_container div:has(>.add_to_cart_btn){flex-direction:row-reverse}\n.oo-product #product-id .oo-related a:focus-visible{outline:2px solid #382518;outline-offset:-3px}\n.oo-product #product-id .oo-row{direction:rtl}\n.oo-product #product-id .oo-details .oo-seals img{width:46px!important;height:46px!important;object-fit:contain!important}\n.oo-product #product-id .p_details_container form{color:#382518;background:#fffaf2;padding:14px;border-radius:12px}\n@media(max-width:850px){.oo-product #product-id .p_gallery_container:not(.oo-ready) .sphinx_product_active_img{max-height:220px!important}}\n/* Oman Outlet storefront navigation */\n:root{--oo-ink:#392719;--oo-milk:#fffaf1;--oo-gold:#a77d38;--oo-edge:#d9c9b0;--oo-paper:#f5ecdc;--oo-type:OmanText,Tahoma,sans-serif;--oo-title:OmanTitle,serif;--oo-texture:url(https://raghdacanva-maker.github.io/oman-outlet/img/st-btnc.webp);--oo-dark:url(https://raghdacanva-maker.github.io/oman-outlet/img/st-btnk.webp);--oo-silk:url(https://raghdacanva-maker.github.io/oman-outlet/img/st-satinw.webp)}\n.app_container>footer>div.max-w-7xl.mx-auto.px-4.py-8,.app_container>footer:has(>div.max-w-7xl.mx-auto.px-4.py-8:only-child){display:none!important}\nhtml.oo-branded .app_container header.default_header,html.oo-branded .app_container .sticky:has(>header.default_header:only-child){display:none!important}\nhtml.oo-product #product-id{padding-bottom:36px!important}\nhtml.oo-menu-open,html.oo-menu-open body{overflow:hidden!important}\nhtml.oo-menu-open .oo-return,body:has(.oo-cart) .oo-return{display:none!important}\n#oo-shop-nav,#oo-shop-menu{font:400 15px/1.6 var(--oo-type);color:var(--oo-ink);text-align:start}\n#oo-shop-nav{display:grid;grid-template-columns:46px minmax(0,1fr) 46px;align-items:center;gap:10px;background:var(--oo-milk) var(--oo-texture) center/100% 100%;padding:9px clamp(12px,4vw,52px) 14px;position:relative;z-index:22;border-bottom:1px solid #bfa57c77;box-shadow:0 5px 13px #39271916}\n#oo-shop-nav .oo-logo{justify-self:center;width:min(170px,100%)}\n#oo-shop-nav img{width:100%;height:54px;object-fit:contain}\n:is(#oo-shop-nav,#oo-shop-menu) button{cursor:pointer;font-family:inherit}\n:is(#oo-shop-nav,#oo-shop-menu) .oo-icon{position:relative;border:1px solid transparent;background:none;color:inherit;display:grid;place-items:center;border-radius:50%;width:44px;height:44px}\n:is(#oo-shop-nav,#oo-shop-menu) .oo-icon:hover{background:#ffffff78;border-color:var(--oo-edge)}\n.oo-icon svg{width:23px;height:23px;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;fill:none}\n.oo-count:not([hidden]){position:absolute;left:-1px;top:-1px;padding:1px 4px;min-width:19px;border-radius:20px;background:var(--oo-ink);color:#fff7e7;font:bold 11px/17px var(--oo-type)}\n#oo-shop-menu{position:fixed;inset:0 0 0 auto;width:min(91vw,402px);max-width:100%;height:100%;height:100dvh;max-height:100dvh;margin:0;padding:0;border:0;background:var(--oo-milk) url(https://raghdacanva-maker.github.io/oman-outlet/img/st-c-ivory.webp) center top/cover;box-shadow:-16px 0 65px #32231333}\n#oo-shop-menu[open]{display:flex;flex-direction:column}\n#oo-shop-menu::backdrop{background:#24170bac;backdrop-filter:blur(3px)}\n.oo-menu-top{padding:calc(8px + env(safe-area-inset-top)) 18px 12px;border-bottom:1px solid #ceb992}\n.oo-menu-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}\n.oo-menu-head a{color:var(--oo-ink);font:700 24px/1.4 var(--oo-title)}\n#oo-shop-menu input.oo-search{font:400 16px/1.6 var(--oo-type);height:49px;width:100%;background:#fffcf6ec;border:1px solid #c8b28e;border-radius:13px;padding:9px 14px;color:#302013}\n#oo-shop-menu input::placeholder{color:#72604d;font-size:14px}\n.oo-menu-items{overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:12px;padding:18px 17px calc(28px + env(safe-area-inset-bottom))}\n#oo-shop-menu .oo-ribbon{width:100%;padding:0 21px 0 18px;display:flex;align-items:center;justify-content:space-between;color:#fff7e9;background:#3b291b url(https://raghdacanva-maker.github.io/oman-outlet/img/st-c-black.webp) center/cover;min-height:77px;border:0;clip-path:polygon(0 0,96% 0,100% 100%,4% 100%);font:700 24px/1.4 var(--oo-title)}\n#oo-shop-menu .oo-ribbon:nth-child(3n+1){background-image:linear-gradient(#3a170946,#3a170946),url(https://raghdacanva-maker.github.io/oman-outlet/img/st-c-orange.webp)}\n#oo-shop-menu .oo-ribbon:nth-child(3n){background-image:url(https://raghdacanva-maker.github.io/oman-outlet/img/st-c-navy.webp)}\n.oo-ribbon img,.oo-result img{display:block;aspect-ratio:1/1;object-fit:contain;width:62px;height:62px;filter:drop-shadow(-3px 4px 3px #2417092b)}\n#oo-shop-menu .oo-menu-back{text-align:right;font-size:14px;font-weight:600;padding:9px 2px}\n#oo-shop-menu .oo-result{display:flex;flex:none;align-items:center;gap:12px;padding:9px 14px;min-height:52px;border-radius:13px;background:#fffaf1ed;color:var(--oo-ink);border:1px solid var(--oo-edge);text-decoration:none;text-align:right}\n#oo-shop-menu .oo-result:hover{border-color:#936b26}\n:is(#oo-shop-menu,#oo-shop-nav,.checkout_container,.oo-cart) :is(a,button,input,textarea,select):focus-visible{outline:2px solid #a37322!important;outline-offset:2px}\n@media(prefers-reduced-motion:no-preference){#oo-shop-menu[open]{animation:ooReveal .25s ease-out}@keyframes ooReveal{from{transform:translateX(100%)}}}\n@media(max-width:850px){#oo-shop-nav{padding:5px 12px 8px}#oo-shop-nav img{height:47px}.oo-product #product-id{padding-bottom:84px!important}}\n\n\n/* Style only the platform cart dialog */\n.oo-cart{font:400 15px/1.65 var(--oo-type);color:var(--oo-ink);direction:rtl}\n.oo-cart .bg-gray-500.bg-opacity-75{background:#281a10a1!important;backdrop-filter:blur(3px)}\n.oo-cart .pointer-events-none.fixed.inset-y-0{padding:0!important;width:min(94vw,432px)!important;max-width:100%!important}\n.oo-cart .pointer-events-auto{max-width:100%!important}\n.oo-cart .oo-bag-body{background:#f7eee0 var(--oo-silk) center/cover!important;height:100%!important;max-height:100dvh;overscroll-behavior:contain;box-shadow:9px 0 44px #1e12072e}\n.oo-cart .oo-bag-body>.flex-1{padding:0!important;min-height:135px;overscroll-behavior:contain}\n.oo-cart .oo-bag-body>.flex-1>div:first-child{position:sticky;z-index:2;top:0;display:flex;align-items:center!important;justify-content:space-between;background:#382617 var(--oo-dark) center/cover;padding:calc(13px + env(safe-area-inset-top)) 19px 15px;color:#fffaea;border-bottom:2px solid #c3a266;box-shadow:0 3px 14px #36261423}\n.oo-cart h2{font:700 27px/1.5 var(--oo-title)!important;color:var(--oo-milk)!important}\n.oo-cart h2+div{height:auto!important}\n.oo-cart h2+div button{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid #f6e7c961;background:#ffffff12;color:#fff!important;margin:0!important;padding:7px!important}\n.oo-cart .oo-bag-body>.flex-1 .mt-8{margin-top:0!important}\n.oo-cart ul:has(.cart-item){margin:0!important;padding:16px 14px 6px;display:grid;gap:12px}\n.oo-cart .cart-item{border-radius:17px;border:1px solid #ccb68e91!important;background:#fffdf7ed;box-shadow:0 4px 15px #49311b0c;padding:13px!important;gap:11px;align-items:flex-start;min-width:0}\n.oo-cart .cart-item>a,.checkout_container .checkout_cart_item>a:first-child{flex:none;width:76px!important;height:76px!important;aspect-ratio:1/1;background:#f8f0df;border:1px solid #e8dcc7;border-radius:12px!important}\n.oo-cart .cart-item>a>div,.checkout_container .checkout_cart_item>a>div{background:var(--oo-milk);border:0!important}\n.oo-cart .cart-item img,.checkout_container :is(.checkout_cart_item,.checkout_mobile_total_toggle) img{object-fit:contain!important;object-position:center!important;width:100%!important;height:100%!important;aspect-ratio:1/1;padding:6px;background:#fbf5e9}\n.oo-cart .cart-item>a+div{margin:0!important;min-width:0}\n.oo-cart .cart-item .justify-between{flex-wrap:wrap;gap:4px 10px}\n.oo-cart .cart-item h3,.checkout_container .checkout_cart_item p.truncate{color:var(--oo-ink)!important;font:600 14px/1.65 var(--oo-type)!important;white-space:normal!important;overflow-wrap:anywhere}\n.oo-cart .cart-item h3+p{margin:0!important;color:#785018;font-weight:600;white-space:nowrap;font-size:14px}\n.oo-cart .cart-item .text-gray-500{color:#735e48;font-size:13px}\n.oo-cart .cart-item-quantity-counter{gap:2px;align-items:center;max-width:100%}\n:is(.oo-cart .cart-item-quantity-counter,.checkout_container .checkout_cart_item) button{border-radius:10px!important;min-width:35px;height:36px;display:grid;place-items:center;background:#fffaf2;border:1px solid #dfceb1;color:var(--oo-ink);padding:6px!important;cursor:pointer}\n:is(.oo-cart .cart-item-quantity-counter,.checkout_container .checkout_cart_item) p.w-10{width:31px;font-size:14px;font-weight:600;color:var(--oo-ink)}\n.oo-cart .cart-item-quantity-counter button:nth-of-type(3),.checkout_cart_item button[aria-label=\"Remove item\"]{background:#fff3ee!important;border-color:#e8cec3!important;color:#973922!important}\n:is(.oo-cart,.checkout_container) button:disabled{opacity:.52;cursor:not-allowed}\n.oo-cart .oo-bag-body>div:has(>dl){flex:none;padding:14px 19px calc(15px + env(safe-area-inset-bottom))!important;background:#fffbf3;border-top:1px solid #d7c299;box-shadow:0 -4px 18px #3d2b1512}\n.oo-cart dl{padding:4px 0 13px!important;border:0!important;font-size:15px}\n.oo-cart dl dt,.checkout_container dt{color:#63513f!important}\n.oo-cart dl dd,.checkout_container dd{color:var(--oo-ink)!important;font-weight:600}\n.oo-cart dl dd{font-size:18px}\n.oo-cart dl~div{margin-top:8px!important}\n.oo-cart .oo-bag-body dl+div>button,.checkout_form button.checkout_buy_now{width:100%;border-radius:14px!important;min-height:52px;padding:12px 16px!important;color:#fff7e7!important;font:600 16px/1.6 var(--oo-type)!important;border:1px solid #77552b!important;background:#342317 var(--oo-dark) center/cover!important;box-shadow:inset 0 0 0 3px #372316,inset 0 0 0 4px #bc985f88,0 4px 12px #432b1119;cursor:pointer}\n.oo-cart dl~div p button{color:#764f1c!important;padding:6px 5px;text-underline-offset:4px}\n@media(max-width:370px){.oo-cart ul:has(.cart-item){padding:10px 8px}.oo-cart .cart-item{padding:10px!important;gap:8px}.oo-cart .cart-item>a,.checkout_container .checkout_cart_item>a:first-child{width:60px!important;height:60px!important}.oo-cart .cart-item-quantity-counter button{min-width:31px;margin-inline-start:0}.oo-cart .cart-item-quantity-counter p.w-10{width:25px}}\n@media(max-height:480px){.oo-cart .oo-bag-body>.flex-1{overflow-y:visible!important;flex:none!important}.oo-cart .oo-bag-body{overflow-y:auto!important}}\n\n/* Keep the EasyOrders form, validation, order summary and submission intact. */\n.app_container>div:has(>.checkout_container),.app_container>div:has(>header .checkout_header){min-height:100svh;background:#f5ecdc var(--oo-silk) center/cover fixed!important;color:var(--oo-ink);font-family:var(--oo-type)}\n.checkout_bg_left,.checkout_bg_right{display:none!important}\nheader:has(>.checkout_header){background:#fff9ef var(--oo-texture) center/100% 100%!important;border:0!important;border-bottom:1px solid #bca17869!important;box-shadow:0 4px 16px #482e1012}\n.checkout_header{justify-content:center!important;padding:9px 14px!important;min-height:65px}\n.checkout_header>a{display:block;width:168px;height:52px;background:url(https://raghdacanva-maker.github.io/oman-outlet/brand/logo-horizontal.webp) center/contain no-repeat}\n.checkout_header>a>div{opacity:0}\n.checkout_container{direction:rtl;width:100%;max-width:1120px!important;column-gap:26px!important;align-items:start;min-width:0;padding:38px 22px 55px!important;font:400 15px/1.75 var(--oo-type);color:var(--oo-ink)}\n.checkout_order_summary,.checkout_form{min-width:0;border-radius:22px!important;padding:clamp(20px,2.6vw,32px)!important;background:#fffaf2f5!important;border:1px solid #cfb992ae!important;box-shadow:0 10px 30px #4c301214}\n.checkout_order_summary>div,.checkout_form>div{min-width:0;width:100%;max-width:none!important}\n.checkout_container .checkout_form .contact-info-heading{background:transparent!important;border:none!important;outline:none!important;box-shadow:none!important;padding:0!important}\n.checkout_container :is(.contact-info-heading,.checkout_order_summary) h2{font:700 clamp(23px,2.1vw,29px)/1.55 var(--oo-title)!important;color:var(--oo-ink)!important;padding-bottom:13px;margin:0 0 16px;border-bottom:1px solid #dcc6a2}\n.checkout_container .checkout_form :is(.global_input,textarea,select):not([type=checkbox]):not([type=radio]):not([type=hidden]){min-height:52px;background:#fffefb!important;color:#312318;font:400 16px/1.6 var(--oo-type);border-radius:13px!important;box-shadow:0 2px 4px #51381807;width:100%;min-width:0}\n.checkout_container .checkout_form :is(.global_input,textarea,select):not([aria-invalid=true]):not([class*=\"border-red\"]):not(:user-invalid){border:1px solid #d7c6a9!important}\n.checkout_container .checkout_form :is(.global_input,textarea,select):focus{border-color:#a77d38!important;outline:2px solid #ad823a38!important;outline-offset:1px}\n.checkout_container .checkout_form :is(.global_input,textarea,select):is([aria-invalid=true],:user-invalid){border-color:#a93c2d!important}\n.checkout_form .global_input::placeholder,.checkout_form textarea::placeholder{color:#786653;opacity:1}\n.checkout_form .contact-info-heading input[type=tel]{text-align:start}\n.checkout_form .checkout_buy_now{margin-top:18px}\n.checkout_container .checkout_cart_item{gap:14px;min-width:0;align-items:center;padding-block:16px!important;border-color:#dfceb7!important}\n.checkout_container .checkout_cart_item>a>span{background:var(--oo-ink)!important;color:#fffaf1!important;border-color:#fbf0da!important;font-weight:600}\n.checkout_container .checkout_cart_item .tabular-nums{font-size:14px;color:#714b12;white-space:nowrap}\n.checkout_container .checkout_cart_item button{min-width:35px}\n.checkout_container dl{padding:18px 0 0!important;border-color:#d7bf99!important}\n.checkout_container dl>div{font:500 14px/1.7 var(--oo-type)}\n.checkout_container dl>div:last-child.border-t{padding:17px 0 3px!important;border-color:#d7bf99!important}\n.checkout_container dl>div:last-child.border-t :is(dt,dd){font-weight:700;color:var(--oo-ink)!important}\n.checkout_container .shipping_cost{color:#4c6039!important}\n.checkout_container .checkout_mobile_bottom_summary{margin-top:18px!important;border-top:1px solid var(--oo-edge);padding-top:12px}\n.checkout_container :is(.checkout_mobile_total_toggle,.checkout_order_summary_toggle){color:var(--oo-ink)!important;min-height:54px}\n.checkout_container :is(.checkout_mobile_total_toggle,.checkout_order_summary_toggle) .text-skin-primary{color:#674719}\n.checkout_order_summary_toggle[aria-expanded=true]{border-bottom:1px solid var(--oo-edge)}\n.checkout_container .checkout_mobile_total_toggle img{padding:3px}\n@media(max-width:1023px){\n .checkout_container{max-width:620px!important;padding:18px 14px calc(32px + env(safe-area-inset-bottom))!important;row-gap:14px!important}\n .checkout_container .checkout_order_summary{padding:3px 17px!important;border-radius:15px!important}\n .checkout_order_summary_content{padding-bottom:18px}\n .checkout_container .checkout_form{padding:21px 17px 24px!important;border-radius:18px!important}\n .checkout_header{min-height:58px;padding:6px!important}\n .checkout_header>a{width:146px;height:48px}\n .checkout_container .checkout_form .contact-info-heading h2{font-size:22px!important;line-height:1.6!important}\n .checkout_container .checkout_cart_item>div>div:first-child{flex-wrap:wrap;gap:4px 8px}\n .checkout_container .checkout_cart_item>div>div:first-child>div:first-child{flex-basis:115px}\n .checkout_container .checkout_cart_item{align-items:start;gap:10px}\n .checkout_form button.checkout_buy_now{margin-top:14px}\n}\n@media(max-width:370px){\n .checkout_container{padding-inline:9px!important}\n .checkout_container .checkout_form{padding-inline:12px!important}\n .checkout_container .checkout_cart_item button{min-width:31px}\n .checkout_container .checkout_cart_item p.w-10{width:24px}\n .checkout_container .checkout_mobile_total_toggle .gap-4{gap:7px}\n}\n\n/* Square display boxes. Leave source assets and decorative scene layers intact. */\nhtml.oo-product #product-id .p_gallery_container.oo-ready{display:flex!important;align-items:center;justify-content:center;min-width:0}\nhtml.oo-product #product-id .p_gallery_container img.oo-photo:not([hidden]){box-sizing:border-box;aspect-ratio:1/1!important;width:min(100%,280px,40svh)!important;height:auto!important;max-height:none!important;max-width:280px!important;min-height:0!important;object-fit:contain!important;object-position:center!important;padding:10px}\nhtml.oo-product #product-id .oo-related .oo-row a>img{box-sizing:border-box;width:min(100%,150px)!important;height:auto!important;max-height:none!important;aspect-ratio:1/1!important;justify-self:center;align-self:center;object-fit:contain!important;object-position:center!important;padding:5px}\n.oo-grid-square{width:min(100%,190px)!important;max-width:100%!important;height:auto!important;aspect-ratio:1/1!important;flex:none!important;align-self:center;margin-inline:auto;justify-content:center;box-sizing:border-box}\n.oo-grid-square>div:has(img),.oo-grid-square img{width:100%!important;height:100%!important;aspect-ratio:1/1!important;object-fit:contain!important;object-position:center!important;box-sizing:border-box}\n.oo-grid-square img{padding:9px!important}\n.oo-cart .cart-item>a>div,.checkout_container .checkout_cart_item>a>div{height:100%!important;width:100%!important}\n@media(max-width:850px){\n html.oo-product #product-id .p_gallery_container img.oo-photo:not([hidden]){width:min(100%,200px,30svh)!important;max-width:200px!important;padding:6px}\n html.oo-product #product-id .oo-related .oo-row a>img{width:min(100%,124px)!important}\n .oo-grid-square{width:min(100%,145px)!important}\n}");
theme("oman-quick-cart-31",":is(.oo-cart,[role=\"dialog\"]:has(:where(.cart-item,.cart-item-quantity-counter))){\n&{font:400 15px/1.65 var(--oo-type,OmanText,Tahoma,sans-serif);color:var(--oo-ink,#392719);direction:rtl}\n& .bg-gray-500.bg-opacity-75{background:#281a10a1!important;backdrop-filter:blur(3px)}\n& .pointer-events-none.fixed.inset-y-0{padding:0!important;width:min(94vw,432px)!important;max-width:100%!important}\n& .pointer-events-auto{max-width:100%!important}\n& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white)){background:#f7eee0 var(--oo-silk,url(https://raghdacanva-maker.github.io/oman-outlet/img/st-satinw.webp)) center/cover!important;height:100%!important;max-height:100dvh;overscroll-behavior:contain;box-shadow:9px 0 44px #1e12072e}\n& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white))>.flex-1{padding:0!important;min-height:135px;overscroll-behavior:contain}\n& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white))>.flex-1>div:first-child{position:sticky;z-index:2;top:0;display:flex;align-items:center!important;justify-content:space-between;background:#382617 var(--oo-dark,url(https://raghdacanva-maker.github.io/oman-outlet/img/st-btnk.webp)) center/cover;padding:calc(13px + env(safe-area-inset-top)) 19px 15px;color:#fffaea;border-bottom:2px solid #c3a266;box-shadow:0 3px 14px #36261423}\n& h2{font:700 27px/1.5 var(--oo-title,OmanTitle,serif)!important;color:var(--oo-milk,#fffaf1)!important}\n& h2+div{height:auto!important}\n& h2+div button{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid #f6e7c961;background:#ffffff12;color:#fff!important;margin:0!important;padding:7px!important}\n& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white))>.flex-1 .mt-8{margin-top:0!important}\n& ul:has(.cart-item){margin:0!important;padding:16px 14px 6px;display:grid;gap:12px}\n& .cart-item{border-radius:17px;border:1px solid #ccb68e91!important;background:#fffdf7ed;box-shadow:0 4px 15px #49311b0c;padding:13px!important;gap:11px;align-items:flex-start;min-width:0}\n& .cart-item>a{flex:none;width:76px!important;height:76px!important;aspect-ratio:1/1;background:#f8f0df;border:1px solid #e8dcc7;border-radius:12px!important}\n& .cart-item>a>div{background:var(--oo-milk,#fffaf1);border:0!important}\n& .cart-item img{object-fit:contain!important;object-position:center!important;width:100%!important;height:100%!important;aspect-ratio:1/1;padding:6px;background:#fbf5e9}\n& .cart-item>a+div{margin:0!important;min-width:0}\n& .cart-item .justify-between{flex-wrap:wrap;gap:4px 10px}\n& .cart-item h3{color:var(--oo-ink,#392719)!important;font:600 14px/1.65 var(--oo-type,OmanText,Tahoma,sans-serif)!important;white-space:normal!important;overflow-wrap:anywhere}\n& .cart-item h3+p{margin:0!important;color:#785018;font-weight:600;white-space:nowrap;font-size:14px}\n& .cart-item .text-gray-500{color:#735e48;font-size:13px}\n& .cart-item-quantity-counter{gap:2px;align-items:center;max-width:100%}\n& .cart-item-quantity-counter button{border-radius:10px!important;min-width:35px;height:36px;display:grid;place-items:center;background:#fffaf2;border:1px solid #dfceb1;color:var(--oo-ink,#392719);padding:6px!important;cursor:pointer}\n& .cart-item-quantity-counter p.w-10{width:31px;font-size:14px;font-weight:600;color:var(--oo-ink,#392719)}\n& .cart-item-quantity-counter button:nth-of-type(3){background:#fff3ee!important;border-color:#e8cec3!important;color:#973922!important}\n& button:disabled{opacity:.52;cursor:not-allowed}\n& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white))>div:has(>dl){flex:none;padding:14px 19px calc(15px + env(safe-area-inset-bottom))!important;background:#fffbf3;border-top:1px solid #d7c299;box-shadow:0 -4px 18px #3d2b1512}\n& dl{padding:4px 0 13px!important;border:0!important;font-size:15px}\n& dl dt{color:#63513f!important}\n& dl dd{color:var(--oo-ink,#392719)!important;font-weight:600}\n& dl dd{font-size:18px}\n& dl~div{margin-top:8px!important}\n& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white)) dl+div>button{width:100%;border-radius:14px!important;min-height:52px;padding:12px 16px!important;color:#fff7e7!important;font:600 16px/1.6 var(--oo-type,OmanText,Tahoma,sans-serif)!important;border:1px solid #77552b!important;background:#342317 var(--oo-dark,url(https://raghdacanva-maker.github.io/oman-outlet/img/st-btnk.webp)) center/cover!important;box-shadow:inset 0 0 0 3px #372316,inset 0 0 0 4px #bc985f88,0 4px 12px #432b1119;cursor:pointer}\n& dl~div p button{color:#764f1c!important;padding:6px 5px;text-underline-offset:4px}\n@media(max-width:370px){& ul:has(.cart-item){padding:10px 8px}& .cart-item{padding:10px!important;gap:8px}& .cart-item>a{width:60px!important;height:60px!important}& .cart-item-quantity-counter button{min-width:31px;margin-inline-start:0}& .cart-item-quantity-counter p.w-10{width:25px}}\n@media(max-height:480px){& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white))>.flex-1{overflow-y:visible!important;flex:none!important}& :is(.oo-bag-body,:where(.pointer-events-auto>.flex.flex-col,.flex.h-full.flex-col.bg-white)){overflow-y:auto!important}}\n& .cart-item>a>div{height:100%!important;width:100%!important}\n}");
theme("oman-thanks-33","/* The Easy Orders editor flattens the thank-you note into paragraphs. Style those native nodes. */\n.thanks_container{margin-top:0!important;padding:26px 0 22px;background:#fcf8f0;direction:rtl;font-family:var(--oo-type);color:var(--oo-ink)}\n.thanks_container>.thanks_content.ql-editor:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"]){\n display:block;box-sizing:border-box;width:calc(100% - 28px);max-width:760px!important;margin:0 auto!important;\n text-align:center;border:1px solid #c4a56b;border-radius:23px;\n background:#f6ecda var(--oo-silk) center/100% 100% no-repeat;\n box-shadow:0 8px 28px #492e1112,inset 0 0 0 7px #fff3dc38,inset 0 0 0 8px #a57e3c69;\n padding:28px 0 34px!important;color:#392619;font:400 15px/1.9 var(--oo-type);\n}\n.thanks_content.ql-editor:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"])> :is(h2,p){padding:0 20px!important;margin:0 auto!important;text-align:center!important;direction:rtl;line-height:1.9;text-wrap:balance}\n.thanks_content.ql-editor:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"])> :is(h2,p) :is(span,strong){background-color:transparent!important;color:inherit!important}\n.thanks_content.ql-editor>p:has(img[src*=\"/oman-outlet/brand/logo-horizontal.webp\"]) img{width:174px!important;height:auto!important;max-width:85%!important;margin:0 auto 16px;display:block}\nhtml.oo-branded .thanks_container .thanks_content.ql-editor>p:first-child:has(img[src*=\"/oman-outlet/brand/logo-horizontal.webp\"]){display:none!important}\n.thanks_content.ql-editor>p:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"]){line-height:1!important;background:url(https://raghdacanva-maker.github.io/oman-outlet/img/st-rib.webp) center/100% 18px no-repeat}\n.thanks_content.ql-editor>p img[src*=\"/oman-outlet/img/st-seal1.webp\"]{display:block!important;margin:auto!important;width:84px!important;height:auto!important;filter:drop-shadow(0 4px 4px #482a0838)}\n.thanks_content.ql-editor:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"])>h2{font:700 clamp(34px,7vw,48px)/1.65 var(--oo-title)!important;margin:2px auto 6px!important;color:#382417}\n.thanks_content.ql-editor:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"])>h2+p{font-size:18px!important;font-weight:600;color:#543616}\n.thanks_content.ql-editor:has(img[src*=\"/oman-outlet/img/st-seal1.webp\"])>h2+p+p{font-size:15px;color:#604833;margin:5px auto 20px!important}\n.thanks_container>.thanks_content.ql-editor>p>a:is([href=\"/\"],[href=\"https://kayaegy.myeasyorders.com/\"]),.thanks_container>.self-center>a[href=\"/\"]{\n display:inline-block;box-sizing:border-box;width:268px;max-width:100%;padding:13px 16px!important;\n border:1px solid #76522e!important;border-radius:13px!important;color:#fff7e8!important;line-height:1.7!important;\n font:600 16px/1.7 var(--oo-type)!important;text-decoration:none!important;text-align:center;\n background:#382618 var(--oo-dark) center/cover!important;\n box-shadow:inset 0 0 0 3px #382416,inset 0 0 0 4px #bc965d,0 4px 12px #47270d22;\n}\n.thanks_container>.thanks_content:has(p>a:is([href=\"/\"],[href=\"https://kayaegy.myeasyorders.com/\"]))+.self-center:has(>a[href=\"/\"]:only-child){display:none!important}\n.thanks_container>.max-w-2xl:has(.home_products_grid_container){width:100%;max-width:1170px!important;padding:32px clamp(10px,3vw,30px) 6px!important}\n.thanks_container .home_section_top_container{gap:2px!important;margin-bottom:18px!important}\n.thanks_container .home_section_top_container>span{color:#80561e!important;font-size:14px!important}\n.thanks_container .home_section_top_title{font:700 clamp(28px,4vw,36px)/1.6 var(--oo-title)!important;color:#382618!important}\n.thanks_container .home_section_top_title svg{color:#b89055!important}\n.thanks_container .home_products_grid_container{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:16px!important}\n.thanks_container .home_products_grid_container>div{min-width:0}\n.thanks_container .home_products_grid_container .group.box-border{width:100%;height:100%;border-radius:18px!important;border:1px solid #e2d2b8!important;background:#fffdf8!important;box-shadow:0 4px 13px #47320f0d;padding:0 0 14px!important;min-width:0}\n.thanks_container .home_products_grid_container .group.box-border>div.flex.relative{box-sizing:border-box;display:flex;justify-content:center;align-items:center;width:100%!important;flex:none!important;min-width:0;padding-top:39px!important}\n.thanks_container .home_products_grid_container .group.box-border>div.flex.relative>.relative:has(img){\n aspect-ratio:1/1!important;box-sizing:border-box;margin-inline:auto;width:min(100%,178px)!important;height:auto!important;max-width:100%;flex:none!important;overflow:hidden\n}\n.thanks_container .home_products_grid_container .group.box-border>div.flex.relative img{box-sizing:border-box;display:block;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;aspect-ratio:1/1!important;padding:7px!important;animation:none!important}\n.thanks_container .home_products_grid_container .group.box-border>div.flex.relative>span.absolute{background:#5a3a21!important;color:#fff6e0!important;font:500 11px/1.5 var(--oo-type)!important;top:9px!important;left:6px!important;padding:4px 6px!important}\n.thanks_container .home_products_grid_container .group.box-border>div.flex.relative>div.absolute{padding:1px!important;gap:1px!important;right:5px!important;bottom:auto!important;top:4px!important;flex-direction:row!important;opacity:1!important;background:#fffaf1ee!important;color:#482d18!important;border:1px solid #e5d6bc}\n.thanks_container .home_products_grid_container .group.box-border>div.flex.relative button{display:grid;place-content:center;min-height:32px;min-width:30px}\n.thanks_container .home_products_grid_container .group.box-border>.text-center>div:first-child{margin-top:6px!important}\n.thanks_container .home_products_grid_container .group.box-border>.text-center>div:first-child>span{color:#795421!important;font-size:12px!important}\n.thanks_container .home_products_grid_container .group.box-border h3{color:#3c2718!important;font:600 15px/1.65 var(--oo-type)!important;min-height:3.3em;margin:6px 0 0!important}\n.thanks_container .home_products_grid_container .group.box-border h3+div{font-size:16px!important;margin-top:7px!important;flex-wrap:wrap;gap:2px 7px}\n.thanks_container .home_products_grid_container .group.box-border h3+div>span{color:#482d18!important}\n.thanks_container .home_products_grid_container .group.box-border del{font-size:12px!important;margin:0!important;color:#806c59!important}\n.thanks_container .home_products_grid_container+.cursor-pointer{color:#553516!important;border:1px solid #bd9e69!important;background:#fffaf1!important;margin-top:22px!important}\n@media(max-width:1020px){.thanks_container .home_products_grid_container{grid-template-columns:repeat(3,minmax(0,1fr))!important}}\n@media(max-width:640px){\n .thanks_container{padding-top:16px}\n .thanks_container .home_products_grid_container{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n .thanks_container .home_products_grid_container .group.box-border>div.flex.relative>.relative:has(img){width:min(100%,142px)!important}\n .thanks_container .home_products_grid_container .group.box-border>div.flex.relative img{padding:6px!important}\n .thanks_container .home_products_grid_container .group.box-border h3{font-size:13px!important}\n .thanks_container .home_products_grid_container .group.box-border h3+div{font-size:14px!important}\n .thanks_container .home_products_grid_container .group.box-border del{font-size:11px!important}\n}\n@media(max-width:370px){\n .thanks_container .home_products_grid_container .group.box-border>div.flex.relative>span.absolute{font-size:10px!important;left:4px!important;padding:4px!important}\n .thanks_container .home_products_grid_container .group.box-border>div.flex.relative button{min-width:27px}\n}");
{const pre=document.createElement('link');pre.rel='preload';pre.as='image';pre.href="https://raghdacanva-maker.github.io/oman-outlet/img/st-btnk.webp";document.head.append(pre);}
{const pre=document.createElement('link');pre.rel='preload';pre.as='image';pre.href="https://raghdacanva-maker.github.io/oman-outlet/img/st-satinw.webp";document.head.append(pre);}

(()=>{
'use strict';
if(window.__ooShopV3)return;
window.__ooShopV3=true;
const base='https://raghdacanva-maker.github.io/oman-outlet/';
const q=(s,r=document)=>r.querySelector(s);
const el=(t,c='',txt='')=>{const x=document.createElement(t);if(c)x.className=c;if(txt)x.textContent=txt;return x};
const key=()=>location.pathname.match(/^\/products\/oman-(p(?:0[1-9]|[1-4]\d|5[0-4]))\/?$/)?.[1];
let data=[],loadCatalog=false,loadHome=false,frame=0,active='',box=null;
function schedule(){
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()});
}
const load=(file,done)=>{
 const s=el('script');s.src=base+file;s.onload=done;s.onerror=()=>console.warn('Oman Outlet',file);document.head.append(s);return s;
};
function cleanup(){
 document.querySelectorAll('[data-oo-extra]').forEach(n=>n.remove());
 document.querySelectorAll('.oo-ready,.oo-old-description').forEach(n=>n.classList.remove('oo-ready','oo-old-description'));
}
function extra(node){node.setAttribute('data-oo-extra','');return node}
function home(){
 if(!loadHome){
  loadHome=true;
  if(!window.__omanOutletSatinV1)load('oman-easyorders.js?v=2',schedule);
 }
 const root=q('#oman-easyorders-storefront')?.shadowRoot;
 if(!root||q('#oo-card-size',root))return;
 const style=el('style','',":host([data-oo-nav]) .s-top,.oo-links{display:none!important}\n.satin .gc .shot,.satin .gf .bx{box-sizing:border-box;display:block;aspect-ratio:1/1!important;width:min(100%,178px)!important;height:auto!important;margin-inline:auto;flex:none}\n.satin .gf .bx{width:min(76%,220px)!important}\n.satin .gc .shot .pr.real,.satin .gf .bx .pr.real,.satin .gc .shot img.p,.satin .gf .bx img.p{aspect-ratio:1/1!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:contain!important;object-position:center!important}\n.satin .gc .shot img.p,.satin .gf .bx img.p{box-sizing:border-box;padding:6px}\n.satin .gc .gl{inset-block-start:55px}\n.satin .all .gc{grid-template-rows:auto 1fr}\n@media(max-width:600px){\n .satin .gc .shot{width:min(100%,148px)!important}\n .satin .all .gc .shot{width:min(100%,132px)!important}\n .satin .gf .bx{width:min(70%,160px)!important}\n .satin .gc .gl{inset-block-start:43px}\n}\n");
 style.id='oo-card-size';root.append(style);q('.oo-links',root)?.remove();
}
const by=(selector,scope=document)=>Array.from(scope.querySelectorAll(selector));
const nativeBag=()=>by('header.default_header button,header.default_header a[href="/cart"]').find(b=>/items? in cart|view bag|سلة التسوق|عرض السلة|حقيبة التسوق/i.test(b.textContent+' '+(b.getAttribute('aria-label')||''))||b.matches('a[href="/cart"]'))||q('header.default_header a[href="/search"] + button');
function button(name,cls,fn){
 const b=el('button',cls);b.type='button';b.setAttribute('aria-label',name);b.onclick=fn;return b;
}
function icon(path){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(svg.namespaceURI,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');p.setAttribute('d',path);svg.append(p);return svg;
}
function norm(s){return s.normalize('NFKD').replace(/[\u064b-\u065f\u0670ـ]/g,'').replace(/ى/g,'ي').toLowerCase().trim()}
let headBar,menu,counter,menuButton,cartButton,paintMenu,requestedRoute='',catalogFailed=false;
const matches=(k)=>/^p(?:0[1-9]|[1-4]\d|5[0-4])$/.test(k);
function catalog(){
 if(loadCatalog)return;
 loadCatalog=true;
 const script=load('products.js',()=>{
  if(Array.isArray(window.CATALOG))data=window.CATALOG.filter(d=>matches(d.k)&&typeof d.n==='string');
  catalogFailed=!data.length;
  if(menu?.open)paintMenu();
  schedule();
 });
 script.onerror=()=>{catalogFailed=true;if(menu?.open)paintMenu()};
}
function closeNav(){
 if(menu?.open)menu.close();
 document.documentElement.classList.remove('oo-menu-open');
 menuButton?.setAttribute('aria-expanded','false');
}
function createNav(){
 headBar=el('nav');headBar.id='oo-shop-nav';headBar.dir='rtl';headBar.setAttribute('aria-label','التنقل الرئيسي');
 const logo=el('a','oo-logo'),img=el('img');
 logo.href='/';img.alt='عُمان أوت ليت للعطور';img.src=base+'brand/logo-horizontal.webp';logo.append(img);
 cartButton=button('سلة التسوق','oo-icon',()=>{const bag=nativeBag();if(bag){closeNav();bag.click()}});
 counter=el('span','oo-count');counter.hidden=true;
 cartButton.append(icon('M5 8h14l1 12H4z M9 8a3 3 0 0 1 6 0'),counter);
 menu=el('dialog');menu.id='oo-shop-menu';menu.dir='rtl';menu.setAttribute('aria-label','قائمة المتجر');
 const close=button('إغلاق القائمة','oo-icon',closeNav);close.append(icon('M6 6l12 12 M18 6L6 18'));
 const heading=el('div','oo-menu-head'),homeLink=el('a','','الرئيسية');
 homeLink.href='/';heading.append(close,homeLink);
 const search=el('input','oo-search'),list=el('div','oo-menu-items'),top=el('div','oo-menu-top');
 search.type='search';search.placeholder='ابحث باسم العطر أو المجموعة';search.setAttribute('aria-label','بحث في العطور');search.autocomplete='off';
 top.append(heading,search);menu.append(top,list);
 let filter='',brand='',groups=false;
 const categories=[['w','نسائي','p05'],['m','رجالي','p18'],['u','للجنسين','p52'],['brands','المجموعات','p27'],['g','هدايا ومجموعات ميني','p02'],['all','كل العطور','p12']];
 const reset=()=>{filter='';brand='';groups=false;search.value='';paintMenu()};
 const picture=(k)=>{const photo=el('img');photo.src=base+'img/'+k+'.webp';photo.alt='';photo.loading='lazy';return photo};
 paintMenu=()=>{
  const term=norm(search.value);
  list.replaceChildren();list.scrollTop=0;
  if(!filter&&!brand&&!groups&&!term){
   categories.forEach(([val,title,k])=>{
    const b=button(title,'oo-ribbon',()=>{if(val==='brands')groups=true;else filter=val;paintMenu();q('button',list)?.focus()});
    b.append(el('span','',title),picture(k));list.append(b);
   });return;
  }
  const back=button('الرجوع للأقسام','oo-menu-back',reset);back.textContent='→  كل الأقسام';list.append(back);
  if(!data.length){
   if(catalogFailed){const a=el('a','oo-result','البحث في المتجر');a.href='/search';list.append(a)}
   else list.append(el('p','','جاري تحميل العطور…'));return;
  }
  if(groups&&!term){
   for(const name of new Set(data.map(x=>x.b).filter(Boolean))){
    const b=button(name,'oo-result',()=>{brand=name;groups=false;paintMenu();q('button',list)?.focus()});
    b.textContent=name;list.append(b);
   }return;
  }
  const items=data.filter(d=>term?norm(d.n+' '+d.b+' '+d.k).includes(term):brand?d.b===brand:filter==='all'||d.g===filter);
  if(!items.length)list.append(el('p','','لا توجد عطور بهذا الاسم'));
  items.forEach(d=>{const a=el('a','oo-result');a.href='/products/oman-'+d.k;a.append(picture(d.k),el('span','',d.n));list.append(a)});
 };
 search.oninput=()=>{if(!search.value)reset();else paintMenu()};
 menu.addEventListener('close',()=>{document.documentElement.classList.remove('oo-menu-open');menuButton.setAttribute('aria-expanded','false');mobile()});
 menu.addEventListener('click',e=>{if(e.target.closest('a')||(e.target===menu&&e.clientX<menu.getBoundingClientRect().left))closeNav()});
 menuButton=button('قائمة المتجر','oo-icon',()=>{
  catalog();reset();
  if(!menu.open)menu.showModal();
  menuButton.setAttribute('aria-expanded','true');document.documentElement.classList.add('oo-menu-open');close.focus();mobile();
 });
 menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-controls',menu.id);
 menuButton.append(icon('M4 7h16 M4 12h16 M4 17h16'));headBar.append(menuButton,logo,cartButton);
}
function syncNav(){
 const route=location.pathname;
 if(requestedRoute!==route){closeNav();requestedRoute=route}
 const enabled=route==='/'||/^\/(products|collections|pages|thanks)(\/|$)|^\/search\/?$/.test(route);
 const site=q('.app_container'),header=q('header.default_header'),bag=nativeBag();
 const draw=enabled&&site&&header&&bag&&typeof HTMLDialogElement!=='undefined'&&!q('.checkout_container');
 if(draw){
  if(!headBar)createNav();
  if(headBar.parentElement!==site)site.prepend(headBar);
  if(!menu.isConnected)document.body.append(menu);
  const text=(bag.textContent||'').match(/[0-9٠-٩]+/)?.[0]||'';
  const amount=text.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
  if(counter.textContent!==text)counter.textContent=text;
  counter.hidden=!Number(amount);
  const label=Number(amount)?'سلة التسوق، عدد القطع '+text:'سلة التسوق';
  if(cartButton.getAttribute('aria-label')!==label)cartButton.setAttribute('aria-label',label);
 }else if(headBar?.isConnected||menu?.isConnected){closeNav();headBar?.remove();menu?.remove()}
 document.documentElement.classList.toggle('oo-branded',!!draw);
 const host=q('#oman-easyorders-storefront');
 if(host)host.toggleAttribute('data-oo-nav',!!draw);
}
function syncCart(){
 for(const panel of by('[role="dialog"]')){
  const title=q('h2,[id^="headlessui-dialog-title"]',panel);
  const isCart=!!q('.cart-item,.cart-item-quantity-counter',panel)||/سلة (التسوق|المشتريات)|حقيبة التسوق|shopping (cart|bag)|your cart/i.test(title?.textContent||'');
  panel.classList.toggle('oo-cart',isCart);
  if(!isCart)continue;
  const shell=q('.pointer-events-auto > .flex.flex-col,.flex.h-full.flex-col.bg-white',panel);
  if(shell)shell.classList.add('oo-bag-body');
  by('.cart-item-quantity-counter',panel).forEach(row=>{
   const actions=by('button',row);
   if(actions.length!==3)return;
   actions.forEach((btn,i)=>{if(!btn.hasAttribute('aria-label'))btn.setAttribute('aria-label',['زيادة الكمية','تقليل الكمية','حذف المنتج'][i])});
  });
 }
}

function photo(holder,k,title){
 if(q('.oo-photo',holder))return;
 const pic=extra(el('img','oo-photo'));
 pic.alt=title;pic.fetchPriority='high';pic.hidden=true;
 pic.onload=()=>{if(pic.isConnected&&key()===k){holder.classList.add('oo-ready');pic.hidden=false}};
 pic.onerror=()=>{holder.classList.remove('oo-ready');pic.hidden=true};
 holder.prepend(pic);pic.src=base+'img/'+k+'.webp';
}
function notes(d,info){
 if(!q('.oo-details',info)){
  const block=extra(el('section','oo-details')),dl=el('dl');
  const rows=[['الحجم',d.size?d.size+' مل':''],['المحتويات',d.contents],['المقدمة',d.notes?.[0]],['القلب',d.notes?.[1]],['القاعدة',d.notes?.[2]],['النوع',d.kind],['تركيز الزيوت',d.oil],['التعتيق',d.age],['العطّار',d.perfumer]];
  for(const [name,value] of rows){
   if(!value)continue;
   const row=el('div');row.append(el('dt','',name),el('dd','',value));dl.append(row);
  }
  const seals=el('div','oo-seals');
  ['تغليف مضمون','توصيل لكل الإمارات','الدفع عند الاستلام'].forEach((label,i)=>{
   const img=el('img');img.alt='';img.loading='lazy';img.src=base+'img/st-seal'+(i+1)+'.webp';
   const cell=el('div');cell.append(img,el('span','',label));seals.append(cell);
  });
  block.append(dl,seals);info.append(block);
 }
 for(const tabs of box.querySelectorAll('.product_tabs_elegance_container')){
  if(q('.product_description',tabs)&&tabs.querySelectorAll('[role="tab"]').length===1&&!q('form, input, select, .checkout_btn, .add_to_cart_btn',tabs))tabs.classList.add('oo-old-description');
 }
}
function related(d){
 if(q('.oo-related',box))return;
 const items=data.filter(x=>x.g===d.g&&x.k!==d.k).slice(0,8);
 if(!items.length)return;
 const section=extra(el('section','oo-related')),row=el('div','oo-row');
 section.append(el('h2','',d.g==='g'?'مجموعات أخرى':'عطور من نفس الجو'),row);
 for(const other of items){
  const a=el('a'),img=el('img');a.href='/products/oman-'+other.k;img.alt='';img.loading='lazy';img.src=base+'img/'+other.k+'.webp';
  a.append(img,el('strong','',other.n),el('span','','عرض المنتج'));row.append(a);
 }
 if(items.length>2){
  const nav=el('div','oo-switch');
  for(const dir of [1,-1]){
   const b=el('button','',dir===1?'→':'←');b.type='button';b.setAttribute('aria-label',dir===1?'السابق':'التالي');
   b.onclick=()=>row.scrollBy({left:dir*(row.firstElementChild.offsetWidth+16),behavior:'smooth'});nav.append(b);
  }
  section.append(nav);
 }
 box.append(section);
}
function mobile(){
 if(!box)return;
 const b=q('.oo-return',box);
 if(!b)return;
 const target=q('.p_details_container .add_to_cart_btn',box);
 const buy=q('.p_details_container .checkout_btn',box);
 b.disabled=!target||target.disabled;
 b.hidden=!target||target.disabled||innerWidth>850||Math.max(target.getBoundingClientRect().bottom,buy?.getBoundingClientRect().bottom||0)>0||!!q('[role="dialog"],dialog[open],.p_details_container form');
}
function update(){
 if(/^\/thanks\/?$/.test(location.pathname)){
  // Keep the return link on the same storefront, including saved absolute links.
  for(const link of by('.thanks_container .thanks_content a[href^="https://"]')){
   if(storeOrigins.includes(link.origin)&&link.pathname==='/'&&!link.search&&!link.hash)link.setAttribute('href','/');
  }
 }
 const k=key(),next=k?q('#product-id'):null;
 if(k!==active||next!==box){cleanup();active=k;box=next}
 document.documentElement.classList.toggle('oo-product',!!k);
 if(location.pathname==='/')home();
 syncNav();
 syncCart();
 if(/^\/(collections|search)(\/|$)/.test(location.pathname)){
  for(const im of by('.app_container main .group.box-border img,.category_products_grid_container .group img')){
   const frame=im.closest('.group')?.querySelector(':scope > div.flex.relative');
   if(frame&&frame.contains(im))frame.classList.add('oo-grid-square');
  }
 }
 if(!k)return;
 catalog();
 if(!box)return;
 const old=q('#oman-easyorders-storefront',box)?.shadowRoot;
 if(old&&q('.satin.solo',old)&&!q('#oo-native-only',old)){
  const guard=el('style','',':host{display:none!important}');guard.id='oo-native-only';old.append(guard);
  old.querySelector('.oo-links')?.remove();
 }
 const info=q('.p_details_container',box),gallery=q('.p_gallery_container',box),d=data.find(x=>x.k===k);
 if(!info||!gallery)return;
 const title=q('h1',info)?.textContent.trim();
 if(!title || (d&&title.normalize('NFC')!==d.n.normalize('NFC')))return;
 photo(gallery,k,title);
 if(d){notes(d,info);related(d)}
 if(!q('.oo-return',box)){
  const b=extra(el('button','oo-return','أضف للسلة'));b.type='button';b.hidden=true;
  b.onclick=()=>{const add=q('.p_details_container .add_to_cart_btn',box);if(add&&!add.disabled&&!b.hidden&&key()===k)add.click()};
  box.append(b);
 }
 mobile();
}
document.documentElement.classList.toggle('oo-product',!!key());
function start(){
 const watcher=new MutationObserver(schedule);
 watcher.observe(document.body,{childList:true,subtree:true,characterData:true});
 const state=new MutationObserver(changes=>{if(changes.some(x=>x.target.matches('.add_to_cart_btn,.checkout_btn')))schedule()});
 state.observe(document.body,{attributes:true,attributeFilter:['disabled'],subtree:true});
 window.addEventListener('pageshow',schedule);
 window.addEventListener('popstate',schedule);
 window.addEventListener('resize',mobile);
 window.addEventListener('scroll',mobile,{passive:true});
 update();
}
if(document.readyState==='loading' && /^\/thanks\/?$/.test(location.pathname) && typeof HTMLDialogElement!=='undefined'){
 const html=document.documentElement;
 html.classList.add('oo-branded');
 document.addEventListener('DOMContentLoaded',()=>{
  if(!q('#oo-shop-nav'))html.classList.remove('oo-branded');
 },{once:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


(()=>{
 'use strict';
 if(window.__ooQuickCart31)return;
 window.__ooQuickCart31=true;
 const dialog='[role="dialog"]';
 const root='.pointer-events-auto > .flex.flex-col,.flex.h-full.flex-col.bg-white';
 const title=/سلة (التسوق|المشتريات)|حقيبة التسوق|shopping (cart|bag)|your cart/i;
 const sync=()=>{
  for(const panel of document.querySelectorAll(dialog)){
   const heading=panel.querySelector('h2,[id^="headlessui-dialog-title"]');
   if(!panel.querySelector('.cart-item,.cart-item-quantity-counter')&&!title.test(heading?.textContent||''))continue;
   const body=panel.querySelector(root);
   if(!panel.classList.contains('oo-cart'))panel.classList.add('oo-cart');
   if(body&&!body.classList.contains('oo-bag-body'))body.classList.add('oo-bag-body');
  }
 };
 const watcher=new MutationObserver(changes=>{
  for(const change of changes){
   if(change.type!=='attributes'||change.attributeName==='role'||change.target.closest(dialog)){
    sync();break;
   }
  }
 });
 watcher.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['role','class']});
 sync();
})();

})();
