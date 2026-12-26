/* Top 2000-kaart voor Home Assistant (MIT)
   Nu en hierna komen uit sensor.top2000_nu, de rest uit /local/top2000/lijst.json. Beide maakt top2000.py.
   Instellingen van de kaart (allemaal optioneel):
     terug: /lovelace                       waar de knop Thuis naartoe gaat
     speel_script: script.top2000_afspelen  toont de knop Speel de Top 2000 */
const SENSOR = "sensor.top2000_nu", SPEELT = "binary_sensor.top2000_speelt";
const CSS = `:host{display:block;--bg:#090d16;--rood:#e60000;--goud:#ffb800;--op:#34d399;--neer:#ff7b7b;--t1:#fff;--t2:#aeb6c6;--glas:rgba(255,255,255,.055);--rand:rgba(255,255,255,.1);--veer:cubic-bezier(.2,.9,.25,1);
  color:var(--t1);background:var(--bg);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",Inter,Roboto,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;min-height:calc(100vh - var(--header-height,56px));position:relative;isolation:isolate}
*{box-sizing:border-box}h1,h2,h3,p,ul{margin:0;padding:0}button,input{font:inherit;color:inherit}button{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;-webkit-tap-highlight-color:transparent}
a{color:inherit;text-decoration:none}:focus-visible{outline:3px solid var(--goud);outline-offset:3px}
.gloed{position:absolute;inset:0;overflow:hidden;z-index:-1;pointer-events:none}
.gloed:before,.gloed:after{content:"";position:absolute;border-radius:50%;filter:blur(90px)}
.gloed:before{width:760px;height:560px;left:-60px;top:-120px;background:rgba(230,0,0,.25)}
.gloed:after{width:640px;height:460px;left:34%;top:240px;background:rgba(255,184,0,.1)}
.app{container-type:inline-size;display:block}
.raam{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;padding:16px 16px 0;width:100%;max-width:2300px;margin:0 auto}
.k{position:relative;min-width:0;border-radius:28px;padding:20px;background:var(--glas);-webkit-backdrop-filter:blur(24px) saturate(1.3);backdrop-filter:blur(24px) saturate(1.3);box-shadow:inset 0 0 0 1px var(--rand),0 18px 40px -22px rgba(0,0,0,.8)}
h2{font-size:15px;font-weight:700;color:var(--t2);letter-spacing:-.005em}
.kh{display:flex;align-items:center;gap:10px;min-height:24px;margin-bottom:14px}.kh>:last-child:not(:first-child){margin-left:auto}
.zacht{text-wrap:pretty;color:var(--t2);font-size:13px;font-weight:500;line-height:1.45}
/* kop en navigatie */
.top{display:flex;align-items:center;gap:10px;min-height:44px}
.rond{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px var(--rand);transition:background .2s,transform .2s var(--veer)}
.rond:hover{background:rgba(255,255,255,.16)}.rond:active{transform:scale(.94)}.rond ha-icon{--mdc-icon-size:21px;display:flex}
.merk{font-weight:800;font-size:19px;letter-spacing:-.02em}.merk b{color:var(--goud);font-weight:800}
.nav{position:sticky;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:5;display:flex;justify-content:center;pointer-events:none;padding:22px 16px 0}
.nav .bak{pointer-events:auto;display:flex;gap:4px;padding:6px;border-radius:99px;background:rgba(22,27,40,.72);-webkit-backdrop-filter:blur(26px) saturate(1.6);backdrop-filter:blur(26px) saturate(1.6);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 16px 40px rgba(0,0,0,.55)}
.nav button{min-width:86px;height:52px;border-radius:99px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11.5px;font-weight:700;color:var(--t2);transition:background .3s var(--veer),color .2s}
.nav button ha-icon{--mdc-icon-size:22px;display:flex}.nav button:hover{color:#fff}.nav button[aria-current=page]{background:var(--rood);color:#fff}
.nav .thuis{display:none}
/* held */
.held{overflow:hidden;background:linear-gradient(145deg,rgba(230,0,0,.62),rgba(120,4,10,.42) 52%,rgba(255,255,255,.04));box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 30px 70px -30px rgba(230,0,0,.6)}
.live{display:flex;align-items:center;gap:9px;font-size:14px;font-weight:700}
.eq{display:inline-flex;align-items:flex-end;gap:2.5px;height:15px}.eq i{width:3px;height:100%;border-radius:2px;background:var(--goud);transform-origin:bottom;transform:scaleY(.45)}.eq i:nth-child(2){transform:scaleY(.95)}.eq i:nth-child(3){transform:scaleY(.6)}.eq i:nth-child(4){transform:scaleY(.8)}
.aan .eq i{animation:eq 1.1s ease-in-out infinite alternate}.eq i:nth-child(2){animation-delay:-.5s!important}.eq i:nth-child(3){animation-delay:-.85s!important}.eq i:nth-child(4){animation-delay:-.25s!important}
@keyframes eq{0%{transform:scaleY(.25)}50%{transform:scaleY(.95)}100%{transform:scaleY(.45)}}
.nrij{display:flex;align-items:center;gap:20px}
.plaat{position:relative;flex:none;width:clamp(104px,28cqw,176px);aspect-ratio:1;margin-right:clamp(26px,7cqw,46px)}
.plaat .lp{position:absolute;inset:4%;left:auto;right:-27%;width:92%;border-radius:50%;background:radial-gradient(circle,#090d16 0 5%,var(--goud) 5.6% 7%,var(--rood) 7.4% 18%,#15171d 18.6% 100%);box-shadow:0 8px 24px rgba(0,0,0,.6)}
.plaat .lp:after{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 3px,rgba(255,255,255,.05) 3.5px 4px),conic-gradient(from 20deg,transparent 0 10%,rgba(255,255,255,.16) 14%,transparent 20% 60%,rgba(255,255,255,.12) 65%,transparent 71%);-webkit-mask:radial-gradient(circle,transparent 19%,#000 20%);mask:radial-gradient(circle,transparent 19%,#000 20%)}
.aan .plaat .lp{animation:draai 7s linear infinite}@keyframes draai{to{transform:rotate(360deg)}}
.plaat .hs{position:absolute;inset:0;border-radius:18px;overflow:hidden;background:#1b2130;box-shadow:0 14px 34px rgba(0,0,0,.55)}.hs img{width:100%;height:100%;object-fit:cover;display:block}
.cijfer{font-size:clamp(58px,17cqw,124px);line-height:.86;font-weight:800;letter-spacing:-.055em}
.dl{display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:15px;white-space:nowrap}.dl svg{width:.72em;height:.72em;flex:none}
.dl.op{color:var(--op)}.dl.neer{color:var(--neer)}.dl.goud{color:var(--goud)}.dl.gelijk{color:var(--t2)}
.held .dl,.pan .dl.groot{font-size:20px;background:rgba(6,9,16,.5);border-radius:99px;padding:6px 13px}
.op svg{animation:omhoog .7s var(--veer) 2 both}.neer svg{animation:omlaag .7s var(--veer) 2 both}
@keyframes omhoog{from{transform:translateY(70%);opacity:0}}@keyframes omlaag{from{transform:translateY(-70%);opacity:0}}
.dlr{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}.dlr small{font-size:13px;font-weight:600;color:rgba(255,255,255,.86)}
h1{font-size:clamp(26px,6.4cqw,40px);line-height:1.05;font-weight:800;letter-spacing:-.03em;text-wrap:balance;overflow-wrap:anywhere;margin-top:20px}
.ar{display:block;width:fit-content;max-width:100%;padding:11px 0;line-height:22px;text-wrap:balance;overflow-wrap:anywhere;font-size:17px;font-weight:600;color:rgba(255,255,255,.92)}button.ar{text-decoration:underline;text-decoration-color:rgba(255,255,255,.35);text-underline-offset:5px}button.ar:hover{text-decoration-color:var(--goud)}
.snip{font-size:15px;line-height:1.5;color:rgba(255,255,255,.92);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;max-width:62ch}
.kn{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}.knop{min-height:44px;padding:0 18px;border-radius:99px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:700;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);transition:background .2s,transform .2s var(--veer)}
.knop:hover{background:rgba(255,255,255,.22)}.knop:active{transform:scale(.96)}.knop.vol{background:#fff;color:#14080a}.knop.vol:hover{background:#ffe9b8}.knop ha-icon{--mdc-icon-size:19px;display:flex}
/* grafiek */
.zin{font-size:clamp(19px,4.6cqw,25px);line-height:1.2;font-weight:700;letter-spacing:-.02em;text-wrap:balance}
.gw{position:relative;margin-top:8px}.gs{overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none}.gs::-webkit-scrollbar{display:none}
.graf{display:block;height:auto;cursor:crosshair}.vasteas{position:absolute;left:0;top:0;pointer-events:none;display:none}
.gl{stroke:rgba(255,255,255,.1)}.as{fill:#aeb6c6;font-weight:600;font-size:12.5px}.as.nu{fill:var(--goud);font-weight:800}
.lijn{fill:none;stroke:var(--rood);stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;animation:teken 1.1s var(--veer) both}@keyframes teken{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.gat{fill:none;stroke:rgba(255,255,255,.4);stroke-width:2;stroke-dasharray:2 7}.vlak{fill:url(#vl)}
.pt{fill:#fff;transition:r .2s var(--veer)}.pt.best{fill:var(--op)}.pt.nu{fill:var(--goud)}.pt.kies{r:8.5px}.wijs{stroke:rgba(255,255,255,.45);stroke-dasharray:3 4;opacity:0;transition:opacity .15s}
.lab{font-weight:800;font-size:16px;stroke:#0d111b;stroke-width:5;paint-order:stroke}.lab.best{fill:var(--op)}.lab.nu{fill:var(--goud)}
.tip{position:absolute;top:0;left:0;pointer-events:none;background:#fff;color:#10131c;border-radius:12px;padding:6px 11px;font-size:13px;font-weight:800;white-space:nowrap;opacity:0;transition:opacity .15s,transform .18s var(--veer);box-shadow:0 8px 24px rgba(0,0,0,.5)}
.leg{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;font-weight:600;color:var(--t2);margin-top:8px}.leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}
/* hierna */
.klik{display:block;width:100%}.hiernaast{display:flex;gap:16px;align-items:center}.hiernaast .hs{width:96px;height:96px;flex:none;border-radius:16px;overflow:hidden;background:#1b2130}
.mid{font-size:44px;line-height:.9;font-weight:800;letter-spacing:-.045em}.ttl{font-size:18px;font-weight:700;letter-spacing:-.015em;line-height:1.2;margin-top:8px;overflow-wrap:anywhere}
.vonk{display:block;width:100%;height:46px;margin-top:14px}.vonk path{fill:none;stroke:var(--goud);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.tw{min-width:0;flex:1}.af{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* cijfers */
.schaal{position:relative;height:10px;border-radius:9px;background:rgba(255,255,255,.1);margin:34px 6px 32px}.schaal .van{position:absolute;top:0;bottom:0;border-radius:9px;background:linear-gradient(90deg,var(--rood),var(--goud) 55%,var(--op))}
.schaal b,.schaal em{position:absolute;transform:translateX(-50%);font-style:normal;white-space:nowrap}.schaal b{top:-25px;font-size:14px;font-weight:800}.schaal em{top:17px;font-size:12px;color:var(--t2);font-weight:600}.schaal u{position:absolute;top:-5px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:var(--goud);box-shadow:0 0 0 4px #141927}
.cf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 18px}.cf b{display:block;font-size:27px;font-weight:800;letter-spacing:-.035em;line-height:1.05}.cf span{font-size:13px;color:var(--t2);font-weight:500}
/* weetje */
.weet{display:flex;flex-direction:column}.wb{flex:1;min-height:150px}.wb p{font-size:18px;line-height:1.38;font-weight:600;letter-spacing:-.012em;text-wrap:pretty}.wb p b{color:var(--goud);font-weight:800}
.wb.in{animation:schuif .45s var(--veer) both}@keyframes schuif{from{transform:translateX(26px);opacity:0}}
.wf{display:flex;align-items:center;gap:12px;margin-top:14px}.stip{display:flex;gap:6px}.stip i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.24);transition:width .3s var(--veer),background .3s}.stip i.a{width:22px;background:var(--goud)}.wf .knop{margin-left:auto}
.info{display:block;width:100%;height:auto;max-width:400px;margin-top:16px;overflow:visible}
/* strook */
.strook{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;overscroll-behavior-x:contain;margin:0 -20px -6px;padding:2px 20px 6px;scrollbar-width:none}.strook::-webkit-scrollbar{display:none}
.st{flex:0 0 232px;scroll-snap-align:start;scroll-margin-left:20px;display:flex;align-items:center;gap:12px;padding:10px;border-radius:20px;background:rgba(255,255,255,.05);transition:background .2s,transform .25s var(--veer)}.st:hover{background:rgba(255,255,255,.12);transform:translateY(-2px)}
.st.hier{background:var(--rood)}.st.hier .dl,.st.hier .zacht{color:#fff}.st.eer{opacity:.72}.st .hs,.rij .hs{width:52px;height:52px;border-radius:12px;overflow:hidden;background:#1b2130;flex:none}.st b{font-size:17px;font-weight:800;letter-spacing:-.02em}.st strong,.rij strong{font-size:14px;font-weight:650;letter-spacing:-.005em}.st .dl{font-size:12.5px}.st .r1{display:flex;gap:8px;align-items:center}
/* lijst */
.zoek{position:relative;flex:1}.zoek input{width:100%;height:48px;border-radius:99px;border:0;background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1px var(--rand);padding:0 18px 0 48px;font-size:16px;outline-offset:0}.zoek input::placeholder{color:var(--t2)}.zoek ha-icon{position:absolute;left:16px;top:13px;--mdc-icon-size:21px;color:var(--t2);pointer-events:none}
.chips{display:flex;gap:8px;overflow-x:auto;margin:12px -20px 0;padding:2px 20px 10px;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chip{flex:none;min-height:44px;padding:0 17px;border-radius:99px;font-size:14px;font-weight:650;color:#dfe3ec;background:rgba(255,255,255,.07);transition:background .25s,color .25s}.chip:hover{background:rgba(255,255,255,.14)}.chip[aria-pressed=true]{background:var(--goud);color:#1a1200}.chip span{opacity:.75;margin-left:5px;font-weight:600}
.sch{flex:none;width:1px;background:var(--rand);margin:8px 4px}
.rijen{display:grid;gap:2px;grid-template-columns:repeat(auto-fill,minmax(min(100%,390px),1fr));column-gap:18px}
.rij{display:flex;align-items:center;gap:13px;width:100%;min-height:68px;padding:8px 10px;border-radius:18px;transition:background .18s;content-visibility:auto;contain-intrinsic-size:auto 68px}.rij:hover{background:rgba(255,255,255,.08)}.rij.hier{background:rgba(230,0,0,.34)}
.rij>b{width:54px;flex:none;font-size:20px;font-weight:800;letter-spacing:-.035em}.wissel{animation:op .32s var(--veer) both}@keyframes op{from{opacity:0;transform:translateY(10px)}}
.leeg{padding:42px 10px;text-align:center;color:var(--t2);font-size:16px}
/* cijferpagina */
.balk{display:grid;grid-template-columns:84px minmax(0,1fr) 46px;gap:12px;align-items:center;width:100%;min-height:44px;font-size:14px;font-weight:650;border-radius:12px;padding:0 8px;margin:0 -8px;width:calc(100% + 16px);transition:background .2s}.balk:hover{background:rgba(255,255,255,.07)}.balk i{display:block;height:16px;border-radius:6px;background:rgba(230,0,0,.85);transform-origin:left;animation:groei .8s var(--veer) both}@keyframes groei{from{transform:scaleX(0)}}.balk.dit i{background:var(--goud)}.balk span:last-child{text-align:right}
.balk.art{grid-template-columns:minmax(90px,170px) minmax(0,1fr) 30px}
.bew{display:flex;flex-direction:column}.deel{display:flex;gap:3px;flex:1 0 58px;margin-bottom:16px}.deel i{border-radius:12px;min-width:7px}.dlg{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px}.dlg button{display:flex;align-items:center;gap:9px;min-height:44px;font-size:14px;font-weight:600}.dlg i{width:11px;height:11px;border-radius:50%;flex:none}.dlg b{margin-left:auto;font-weight:800;font-size:17px}
@container (min-width:700px) and (max-width:1399px){.s3 .rij{gap:10px;padding-inline:0}.s3 .rij>b{width:44px;font-size:18px}.s3 .rij .hs{width:44px;height:44px}.s3 .rij strong{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}}
/* paneel */
dialog{border:0;padding:0;color:inherit;background:rgba(18,23,35,.86);-webkit-backdrop-filter:blur(34px) saturate(1.5);backdrop-filter:blur(34px) saturate(1.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.13),0 30px 90px rgba(0,0,0,.7);max-width:none;max-height:none;margin:auto 0 0;width:100%;height:auto;max-height:88vh;max-height:88dvh;border-radius:30px 30px 0 0;overflow:auto;overscroll-behavior:contain;container-type:inline-size}
dialog::backdrop{background:rgba(4,6,11,.6)}dialog[open]{animation:blad .42s var(--veer)}@keyframes blad{from{transform:translateY(60%);opacity:0}}
.pan{padding:22px 20px calc(30px + env(safe-area-inset-bottom,0px));font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display",Inter,Roboto,sans-serif;font-variant-numeric:tabular-nums}
.pk{position:sticky;top:0;z-index:2;display:flex;justify-content:flex-end;height:0}.pk .rond{margin:14px 14px 0 0;background:rgba(40,47,64,.9)}
.pan h1{margin-top:16px;font-size:30px}.pan h2{margin:26px 0 10px}.pan .tekst{font-size:16.5px;line-height:1.58;color:#eceff5}.pan .cijfer{font-size:68px}.pan .rijen{grid-template-columns:minmax(0,1fr);margin:0 -10px}
@media (min-width:760px){dialog{margin:14px 14px 14px auto;width:480px;height:calc(100vh - 28px);max-height:calc(100vh - 28px);border-radius:30px}@keyframes blad{from{transform:translateX(50%);opacity:0}}.pan{padding:26px}}
@container (max-width:460px){.pan .plaat{width:96px}.pan .cijfer{font-size:54px}.pan .nrij{gap:12px}}
/* iPhone: brede grafiek schuift, as blijft staan */
@container (max-width:699px){.b-graf .vasteas{display:block}.st{flex-basis:216px}.raam{gap:14px}}
/* iPad */
@container (min-width:700px){.raam{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;padding:20px 20px 0}.breed,.top,.held,.b-graf,.weet{grid-column:1/-1}.k{padding:24px}.strook,.chips{margin-inline:-24px;padding-inline:24px}h1{font-size:40px}.cijfer{font-size:124px}.wb{min-height:120px}}
/* Mac */
@container (min-width:1080px){
  .schil{display:grid;grid-template-columns:92px minmax(0,1fr);align-items:start}
  .nav{order:-1;position:sticky;top:calc(var(--header-height,56px) + 18px);bottom:auto;padding:18px 0 0 18px;height:calc(100vh - var(--header-height,56px) - 18px)}
  .nav .bak{flex-direction:column;border-radius:28px;padding:8px;gap:6px;height:max-content;background:var(--glas);box-shadow:inset 0 0 0 1px var(--rand)}.nav button{min-width:0;width:60px;height:60px;border-radius:20px}.nav .thuis{display:flex}
  .raam{grid-template-columns:repeat(12,minmax(0,1fr));padding:18px 20px 20px}.top{display:none}
  .held{grid-column:span 5}.b-graf{grid-column:span 7;display:flex;flex-direction:column}.b-graf .gw{margin-top:auto}.b-hn,.b-cf,.weet{grid-column:span 4}
  .s3{grid-column:span 4}.s5{grid-column:span 5}.s7{grid-column:span 7}
  .nrij{gap:16px}.plaat{width:clamp(108px,10.4cqw,190px);margin-right:3.6cqw}.cijfer{font-size:clamp(62px,6cqw,120px)}.zin{font-size:clamp(20px,1.6cqw,25px)}h1{font-size:clamp(27px,2.2cqw,42px);margin-top:16px}.wb{min-height:150px}
}
@container (min-width:1400px){.k{padding:20px 24px}.wb{min-height:110px}.info{margin-top:12px}.schaal{margin:30px 6px 30px}}
@container (min-width:1800px){
  .held{display:grid;grid-template-columns:auto minmax(0,1fr);align-content:space-between;row-gap:4px}.held .nrij{display:contents}.held>.kh,.held>.snip,.held>.kn{grid-column:1/-1}.held .kh{margin-bottom:8px}
  .held .plaat{grid-row:2/5;align-self:center;width:clamp(150px,9.5cqw,196px);margin-right:64px}.held .tw{display:flex;align-items:center;gap:20px;grid-column:2}.held .dlr{min-width:0;margin:0;flex-direction:column;align-items:flex-start;gap:6px}.held h1,.held .ar{grid-column:2;justify-self:start;margin-top:6px}.held .snip{margin-top:8px;max-width:78ch}.held .kn{margin-top:10px}
  .cijfer{font-size:clamp(88px,6.2cqw,128px)}
}
/* ==== alles op een scherm: data-t = pagina, data-v = mac, ipad of tel, .los = past echt niet en mag schuiven ==== */
:host{min-height:0;overflow:hidden}
.app{position:relative;height:100%;overflow:hidden;transform-origin:0 0}.schil{height:100%}
.raam{height:100%;grid-auto-rows:max-content;align-content:start;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent;gap:12px;padding:12px 14px calc(82px + env(safe-area-inset-bottom,0px))}
.rest{display:contents}
.nav{position:absolute;left:0;right:0;bottom:0;padding:0 10px calc(12px + env(safe-area-inset-bottom,0px))}.nav .thuis{display:flex}.nav button{min-width:78px}
.raam .knop{min-height:var(--tik,44px)}.raam .rond{width:var(--tik,44px);height:var(--tik,44px)}.raam .chip,.raam .dlg button{min-height:var(--tik,44px)}
.raam .k{padding:16px 20px;border-radius:26px}.raam .kh{margin-bottom:8px}
.held h1{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;padding-bottom:.08em}
.b-hn{cursor:pointer}.wf{margin-top:auto;padding-top:8px;min-height:44px}.wf .knop{padding-inline:16px 10px;gap:3px;font-size:13.5px;white-space:nowrap}.wf .bron{padding-top:0}.raam[data-v=mac] .wf .knop{min-height:36px}.weet .wb{flex:0 1 auto}.wb{min-height:0!important}.weet .wb p{font-size:17px;line-height:1.35}.raam .info{margin-top:10px;max-width:320px}
.raam .schaal{margin:27px 20px 28px 40px}.pan .schaal{margin-inline:40px 20px}.schaal:before,.schaal:after{position:absolute;top:-4px;font-size:12.5px;line-height:18px;font-weight:700;color:var(--t2)}.schaal:before{content:'2000';right:calc(100% + 8px)}.schaal:after{content:'1';left:calc(100% + 13px)}
.hs:empty{background:radial-gradient(circle,#090d16 0 5%,var(--goud) 5.6% 8%,var(--rood) 8.6% 24%,#15171d 25% 66%,#1b2130 67%)}.raam .cf{gap:9px 18px}.raam .cf b{font-size:25px}
.raam .vonk{height:36px;margin-top:10px}.raam .hiernaast .hs{width:84px;height:84px}.raam .hiernaast{gap:14px}.raam .ttl{margin-top:6px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.stappen{display:flex;gap:8px;margin-top:10px}.stappen>span{flex:1 1 0;min-width:0;max-width:110px;border-radius:12px;background:rgba(255,255,255,.07);padding:5px 9px 6px}.stappen small{display:block;font-size:11.5px;font-weight:600;color:var(--t2)}.stappen .dl{font-size:12px;margin-left:5px}.stappen b{font-size:16px;font-weight:800;letter-spacing:-.02em}.stappen .nu{background:rgba(255,184,0,.16)}.stappen .nu b{color:var(--goud)}
.b-graf{display:flex;flex-direction:column}.gh{flex:1 1 0;min-height:148px}.b-graf .gw{margin-top:8px!important}
.naar{font-size:13px;font-weight:700;color:var(--t2);text-decoration:underline;text-decoration-color:rgba(255,255,255,.3);text-underline-offset:4px}button.kh{width:100%;min-height:var(--tik,44px);margin-block:-8px 0!important}button.kh:hover .naar{color:#fff}
.raam .strook{margin:0;padding:0}
.lees{display:block;width:100%}.lees .meer{display:inline-flex;align-items:center;min-height:30px;font-size:13.5px;font-weight:700;color:var(--goud);margin-right:16px}.lees:hover .meer{text-decoration:underline;text-underline-offset:4px}.wkop{display:flex;align-items:center;gap:16px}.wkop .hs{width:84px;height:84px;flex:none;border-radius:16px;overflow:hidden}
.wk{display:block;font-size:13px;font-weight:700;color:var(--goud);margin-bottom:3px}.weet .wb p.lang{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:8;overflow:hidden;font-size:15.5px;line-height:1.42;font-weight:500}.bron{display:inline-block;padding-top:6px;text-decoration:underline;text-decoration-color:rgba(255,255,255,.3);text-underline-offset:4px}
/* nu: mac en ipad */
.raam[data-t=nu]:not(.los){align-content:stretch;overflow:hidden}
.raam[data-t=nu][data-v=mac]{grid-template-rows:minmax(min-content,1.35fr) minmax(min-content,1fr) max-content}
.raam[data-t=nu][data-v=ipad]{grid-template-rows:max-content minmax(min-content,1fr) max-content max-content max-content}
.raam:not([data-v=tel]) .held{display:grid;grid-template-columns:auto minmax(0,1fr);align-content:space-between;row-gap:2px}
.raam:not([data-v=tel]) .held .nrij{display:contents}.raam:not([data-v=tel]) .held>.kh,.raam:not([data-v=tel]) .held>.snip,.raam:not([data-v=tel]) .held>.kn{grid-column:1/-1}
.raam:not([data-v=tel]) .held .plaat{grid-row:2/5;align-self:center;width:clamp(112px,10.2cqw,196px);margin-right:clamp(44px,4cqw,72px)}
.raam:not([data-v=tel]) .held .tw{grid-column:2;display:flex;align-items:center;flex-wrap:wrap;gap:6px 14px}.raam:not([data-v=tel]) .held .dlr{margin:0;min-width:0;flex-direction:column;align-items:flex-start;gap:4px}
.raam:not([data-v=tel]) .held .dl{font-size:17px;padding:4px 11px}.raam:not([data-v=tel]) .held h1,.raam:not([data-v=tel]) .held .ar{grid-column:2;margin-top:4px}.raam:not([data-v=tel]) .held .ar{margin-top:0;padding:6px 0;font-size:16px}
.raam:not([data-v=tel]) .held .snip{margin-top:4px;max-width:78ch}.raam:not([data-v=tel]) .held .kn{margin-top:8px}
.raam[data-v=mac] .cijfer{font-size:clamp(50px,4.6cqw,120px)}.raam[data-v=ipad] .held .plaat{width:170px;margin-right:66px}.raam[data-v=ipad] .cijfer{font-size:92px}.raam[data-v=ipad] h1{font-size:34px}
.raam[data-v=ipad] .held .ar{padding:11px 0}
.raam[data-v=ipad] .wb{display:flex;align-items:center;gap:26px}.raam[data-v=ipad] .wt,.raam[data-v=ipad] .wi{flex:1 1 0;min-width:0}.raam[data-v=ipad] .info{margin-top:0}
.raam:not([data-v=tel]) .strk{display:flex;align-items:center;gap:18px;padding-block:10px}.raam:not([data-v=tel]) .strk .kh{width:auto;flex:none;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;margin:0!important}.raam:not([data-v=tel]) .strk .naar{margin:0}.raam:not([data-v=tel]) .strook{flex:1;min-width:0;border-radius:18px}
/* nu: iphone, het nummer vast en de rest als kaarten naast elkaar */
.raam[data-v=tel] .k{padding:15px 17px}.raam[data-v=tel] .nrij{gap:14px}.raam[data-v=tel] .plaat{width:112px;margin-right:32px}.raam[data-v=tel] .held .cijfer{font-size:min(17cqw,72px)}.raam[data-v=tel] .held h1{font-size:25px;margin-top:12px}.raam[data-v=tel] .held .ar{padding:8px 0;font-size:16px}.raam[data-v=tel] .held .dl{font-size:17px;padding:4px 11px}.raam[data-v=tel] .held .dlr{margin-top:9px;gap:5px 9px}.raam[data-v=tel] .held .kn{margin-top:9px}.raam[data-v=tel] .zin{font-size:18px}
.raam[data-t=nu][data-v=tel]:not(.los){display:flex;flex-direction:column}.raam[data-v=tel]:not(.los)>.held{flex:none}
.raam[data-v=tel]:not(.los)>.rest{flex:1 1 0;min-height:0;display:flex;gap:10px;margin:0 -14px;padding:0 14px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none}.rest::-webkit-scrollbar{display:none}
.raam[data-v=tel]:not(.los)>.rest>.k{flex:0 0 calc(100% - 20px);scroll-snap-align:center;overflow:hidden}.raam[data-v=tel]:not(.los) .gh{min-height:140px}
.raam[data-v=tel]:not(.los) .strk{display:flex;flex-direction:column}.raam[data-v=tel]:not(.los) .strook{flex:1;min-height:0;flex-direction:column;overflow:hidden auto;border-radius:18px;gap:6px;scroll-snap-type:none}.raam[data-v=tel]:not(.los) .st{flex:none;padding:7px 9px}
.raam.los .gh{flex:none;min-height:287px}
/* lijst: zoeken en filters blijven staan */
.raam[data-t=lijst]{grid-template-rows:minmax(0,1fr);overflow:hidden}.raam[data-t=lijst] .k{display:flex;flex-direction:column;padding-bottom:0}
.raam[data-t=lijst] .chips{flex:none;margin:8px -20px 0;padding:2px 20px 6px}.schuif{flex:1;min-height:0;overflow:hidden auto;overscroll-behavior:contain;margin:0 -10px;padding-bottom:14px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}
/* cijfers */
.raam[data-t=cijfers]:not([data-v=tel]):not(.los){align-content:stretch;overflow:hidden}
.raam[data-t=cijfers][data-v=mac]{grid-template-rows:max-content minmax(min-content,1fr) max-content}.raam[data-t=cijfers][data-v=ipad]{grid-template-rows:max-content minmax(min-content,1fr) minmax(min-content,1fr) max-content max-content}
.raam[data-t=cijfers]:not([data-v=tel]) .k{display:flex;flex-direction:column}.raam[data-t=cijfers]:not([data-v=tel]) .balk{flex:1 0 auto;min-height:32px}.raam[data-t=cijfers][data-v=ipad] .balk{min-height:40px}
.raam[data-t=cijfers]:not([data-v=tel]) .rijen{flex:1;align-content:space-around;grid-template-columns:minmax(0,1fr);gap:0}.raam[data-t=cijfers]:not([data-v=tel]) .rij{content-visibility:visible;min-height:52px;padding-block:4px}.raam[data-t=cijfers]:not([data-v=tel]) .rij .hs{width:44px;height:44px}
.raam[data-t=cijfers] .dlg button{min-height:36px}
.raam[data-t=cijfers][data-v=ipad] .breed-ipad{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;column-gap:36px}.raam[data-t=cijfers][data-v=ipad] .breed-ipad .kh{grid-column:1/-1}
/* mac: zijbalk */
@container (min-width:1080px){
  .schil{grid-template-rows:minmax(0,1fr);align-items:stretch}.nav{position:static;height:auto;padding:12px 0 0 14px}.nav button{min-width:0}
  .raam{padding:12px 16px 12px}
}
/* cijfers: tegels, jaren, verschuivingen en top 10 */
.kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;grid-column:1/-1}
.kpi{display:flex;flex-direction:column;min-width:0;border-radius:22px;padding:12px 16px;background:var(--glas);box-shadow:inset 0 0 0 1px var(--rand);text-align:left}.kpi h2{font-size:13px}.kpi>b{font-size:34px;font-weight:800;letter-spacing:-.035em;line-height:1.15}.kpi>span{font-size:12.5px;font-weight:500;color:var(--t2);line-height:1.35}button.kpi:hover{background:rgba(255,255,255,.1)}
.vg{display:block;height:5px;border-radius:9px;background:rgba(255,255,255,.14);margin-top:7px;overflow:hidden}.vg i{display:block;height:100%;background:var(--goud)}
.tijd,.bew{display:flex;flex-direction:column}.kol,.hist{display:flex;align-items:stretch;flex:1 0 130px;gap:2px}
.kol>i{flex:1 1 0;min-width:0;display:flex;align-items:flex-end;border-radius:3px}.kol>i:hover{background:rgba(255,255,255,.09)}.kol u{display:block;width:100%;background:rgba(230,0,0,.88);border-radius:3px 3px 0 0;text-decoration:none}.kol>i.dit u{background:var(--goud)}
.dec{display:flex;gap:2px;margin-top:6px;border-top:1px solid var(--rand)}.dec button{min-width:0;display:flex;flex-direction:column;align-items:center;padding:6px 0 2px;border-radius:10px}.dec button:hover{background:rgba(255,255,255,.08)}.dec b{font-size:15px;font-weight:800}.dec span{font-size:11.5px;font-weight:600;color:var(--t2)}.dec .dit b,.dec .dit span{color:var(--goud)}
.hist{gap:4px;margin-bottom:8px}.hist>i{flex:1 1 0;min-width:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;justify-items:center;font-style:normal}.hist b{font-size:11.5px;font-weight:700;color:var(--t2)}.hist u{display:block;align-self:end;width:100%;min-height:2px;border-radius:5px 5px 0 0;text-decoration:none;background:rgba(255,255,255,.4)}.hist .op u{background:var(--op)}.hist .neer u{background:var(--neer)}.hist span{font-size:11px;font-weight:600;color:var(--t2);padding-top:4px}
.t10{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;min-height:30px;border-radius:9px;font-size:13.5px;text-align:left}.t10:hover{background:rgba(255,255,255,.08)}.t10>b{font-size:15px;font-weight:800;color:var(--goud);text-align:right}.t10 strong{font-weight:700}.t10 .dl{font-size:12px}
.raam:not([data-v=tel]) .tien .t10{flex:1 0 auto;min-height:27px}
@container (min-width:700px){.kpis{grid-template-columns:repeat(3,minmax(0,1fr))}.raam[data-t] .tijd,.raam[data-t] .bew{grid-column:1/-1}}
@container (min-width:1080px){.kpis{grid-template-columns:repeat(6,minmax(0,1fr))}.raam[data-t] .tijd{grid-column:span 7}.raam[data-t] .bew{grid-column:span 5}.raam[data-t] .q{grid-column:span 3}}
.kpi>span.kl{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.tijd .kh,.bew .kh{flex-wrap:wrap}
@container (min-width:1080px) and (max-width:1399px){.raam[data-t=cijfers] .q .hs{display:none}.raam[data-t=cijfers] .q .rij{gap:8px;padding-inline:0}.raam[data-t=cijfers] .q .rij>b{width:40px;font-size:16px}.raam[data-t=cijfers] .q .balk{grid-template-columns:minmax(90px,130px) minmax(0,1fr) 24px}}
.raam[data-t=cijfers][data-v=ipad] .kol,.raam[data-t=cijfers][data-v=ipad] .hist{flex-basis:84px}.raam[data-t=cijfers][data-v=ipad] .q .rij:nth-child(n+4),.raam[data-t=cijfers][data-v=ipad] .q .balk:nth-of-type(n+7){display:none}.raam[data-t=cijfers][data-v=ipad] .kpi>b{font-size:28px}.raam[data-t=cijfers][data-v=ipad] .kpi{padding:9px 14px}
.npr{display:flex;align-items:center;gap:10px;margin-top:5px;min-width:0}.npr .hs{width:46px;height:46px;flex:none;border-radius:10px;overflow:hidden}.npr .hs img{width:100%;height:100%;object-fit:cover;display:block}.npt{display:flex;flex-direction:column;min-width:0;line-height:1.25}.npn{display:flex;align-items:center;gap:6px;white-space:nowrap}.npn b{font-size:21px;font-weight:800;letter-spacing:-.03em}.npn .dl{font-size:11.5px}.npt strong{font-size:13px;font-weight:700}.npt>.af{font-size:12px;color:var(--t2)}.npt>strong.af{font-size:13px;color:var(--t1)}
.kpi.np .vg{margin-top:6px}
@container (max-width:699px){.kpi.np{grid-column:1/-1}}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
`;
const esc = x => String(x ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const https = u => /^https:\/\//.test(u || "") ? u : "";
const delen = a => String(a || "").split(/\s+(?:&|ft\.?|feat\.?|x|met|and|en)\s+|,\s+/i).map(x => x.trim()).filter(Boolean);
const hoofd = a => delen(a)[0] || a || "";
const sprong = s => /^[+-]\d+$/.test(s) ? Number(s) : null;
const plat = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const PIJL = { op: '<svg viewBox="0 0 10 10" aria-hidden="true"><path fill="currentColor" d="M5 0.8 9.8 9H.2z"/></svg>', neer: '<svg viewBox="0 0 10 10" aria-hidden="true"><path fill="currentColor" d="M5 9.2.2 1h9.6z"/></svg>' };
const soort = s => { const n = sprong(s); return n !== null ? (n > 0 ? "op" : "neer") : s === "=" ? "gelijk" : "goud"; };
const delta = (s, cls = "") => { const k = soort(s), n = sprong(s); return `<span class="dl ${k} ${cls}">${PIJL[k] || ""}${n !== null ? (n > 0 ? "+" : "−") + Math.abs(n) : s === "-" ? "– nieuw" : s === "terug" ? "terug" : "="}</span>`; };
const uitleg = s => s === "-" ? "voor het eerst in de lijst" : s === "terug" ? "vorig jaar niet in de lijst" : s === "=" ? "zelfde plek als vorig jaar" : "sinds vorig jaar";
const ic = n => `<ha-icon icon="mdi:${n}"></ha-icon>`;
const img = u => `<div class="hs">${https(u) ? `<img src="${esc(u)}" alt="" loading="lazy" decoding="async">` : ""}</div>`;
const decennium = j => Math.floor(j / 10) * 10, decNaam = d => "Jaren " + String(d).slice(2);
/* hele zinnen tot ongeveer 270 tekens; het volledige verhaal staat in het paneel */
/* deels: NPO kent niet alle jaren van dit nummer; dan geen uitspraken over hoogste, laagste of aantal keren */
const reeks = x => { const j = x.jaren || []; if (x.deels) j.deels = true; return j; };
const kort = t => { let u = ""; for (const z of String(t || "").split(/(?<=[.!?])\s+(?=[A-Z])|(?<=;)\s+/)) { if (u && u.length + z.length > 270) break; u += (u ? " " : "") + z; } return u.replace(/;$/, "."); };
/* bron bij een verhaal: Nederlandse of Engelse Wikipedia, of TheAudioDB */
const wikiUrl = (w, taal) => `https://${taal === "en" ? "en" : "nl"}.wikipedia.org/wiki/${encodeURIComponent(w.replace(/ /g, "_"))}`;
const passage = t => { const w = String(t || "").split(/\s+/).slice(0, 7).join(" ").replace(/[.,;:]$/, ""); return w ? "#:~:text=" + encodeURIComponent(w).replace(/-/g, "%2D") : ""; };
const bronTekst = x => `Bron: ${x.bron ? "TheAudioDB" : "Wikipedia"}${x.taal === "en" ? ", in het Engels" : ""}`;
const beste = jr => jr.reduce((m, x) => x[1] < m[1] ? x : m), slechtste = jr => jr.reduce((m, x) => x[1] > m[1] ? x : m);

function verloop(jr) {
  const nu = jr[jr.length - 1], oud = jr.slice(0, -1); if (!nu) return "";
  if (jr.deels) return oud.length ? `In ${oud[oud.length - 1][0]} stond het op ${oud[oud.length - 1][1]}.` : "Stond eerder al in de lijst.";
  if (!oud.length) return "Een debuut: voor het eerst in de lijst.";
  const b = beste(jr), l = oud[oud.length - 1]; let zak = 0, klim = 0;
  for (let i = jr.length - 1; i > 0 && jr[i - 1][0] === jr[i][0] - 1 && jr[i][1] > jr[i - 1][1]; i--) zak++;
  for (let i = jr.length - 1; i > 0 && jr[i - 1][0] === jr[i][0] - 1 && jr[i][1] < jr[i - 1][1]; i--) klim++;
  const top = `Topjaar was ${b[0]}, met plek\u00a0${b[1]}.`;
  const z = nu[1] === 1 ? `${jr.filter(x => x[1] === 1).length} keer op nummer 1.` : nu[1] < Math.min(...oud.map(x => x[1])) ? "Stond nog nooit zo hoog!"
    : l[0] !== nu[0] - 1 ? `Terug van weggeweest: voor het laatst in ${l[0]}, op ${l[1]}.` : klim > 2 ? `Klimt al ${klim} jaar op rij.`
    : oud.length > 2 && nu[1] > Math.max(...oud.map(x => x[1])) ? `Stond nog nooit zo laag. ${top}` : zak > 2 ? `Zakt al ${zak} jaar op rij. ${top}` : top;
  return (jr[0][0] === 1999 && jr.length === nu[0] - 1998 ? "Elk jaar van de partij sinds 1999. " : "") + z;
}

function grafiek(jr, zicht, W = zicht, H = 250) {
  if (jr.length < 2) return `<p class="zacht" style="margin-top:14px">Vanaf volgend jaar is hier een lijn te zien.</p>`;
  const nu = jr[jr.length - 1], b = beste(jr), L = 50, R = W - 64, T = 34, B = H - 34;
  const a = b[1], z = slechtste(jr)[1], st = [1, 2, 5, 10, 20, 50, 100, 200, 250, 500, 1000].find(q => (z - a) / q <= Math.max(1, Math.min(4.2, (B - T) / 21 - 1))) || 1000;
  let lo = Math.floor(a / st) * st, hi = Math.ceil(z / st) * st; if (hi === lo) hi += st;
  const X = j => L + (j - 1999) / (nu[0] - 1999) * (R - L), Y = p => T + (p - lo) / (hi - lo) * (B - T), f = v => v.toFixed(1);
  let gl = "", as = "", jt = "", lijn = "", vlak = "", gat = "", start = null;
  for (let p = lo; p <= hi; p += st) { gl += `<line x1="${L}" x2="${R}" y1="${f(Y(p))}" y2="${f(Y(p))}" class="gl"/>`; as += `<text x="${L - 10}" y="${f(Y(p) + 4)}" text-anchor="end" class="as">${Math.max(1, p)}</text>`; }
  for (let j = 1999; j <= nu[0]; j++) if (j === 1999 || j === nu[0] || (j % 5 === 0 && j > 2001 && j < nu[0] - 2)) jt += `<text x="${f(X(j))}" y="${H - 8}" text-anchor="middle" class="as${j === nu[0] ? " nu" : ""}">${j}</text>`;
  const sluit = i => { if (start !== null && i - 1 > start) vlak += ` L${f(X(jr[i - 1][0]))} ${B} L${f(X(jr[start][0]))} ${B} Z`; };
  jr.forEach((x, i) => { const v = jr[i - 1], c = f(X(x[0])) + " " + f(Y(x[1])); if (v && v[0] === x[0] - 1) { lijn += " L" + c; vlak += " L" + c; } else { sluit(i); start = i; lijn += " M" + c; vlak += " M" + c; if (v) gat += ` M${f(X(v[0]))} ${f(Y(v[1]))} L${c}`; } }); sluit(jr.length);
  const lab = (x, k, boven) => { const p = X(x[0]), re = p > R - 40, li = p < L + 40; return `<text x="${f(re ? R + 4 : li ? p + 11 : p)}" y="${f(Y(x[1]) + (boven ? -13 : 25))}" text-anchor="${re ? "end" : li ? "start" : "middle"}" class="lab ${k}">#${x[1]}</text>`; };
  return `<div class="gw"><div class="gs"><svg class="graf" viewBox="0 0 ${W} ${H}" style="width:${W > zicht ? W + "px" : "100%"}" data-j="${esc(JSON.stringify(jr))}" data-m="${[L, R, nu[0], W, T, B, lo, hi].join()}" role="img" aria-label="${esc(verloop(jr))}">
    <defs><linearGradient id="vl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e60000" stop-opacity=".38"/><stop offset="1" stop-color="#e60000" stop-opacity="0"/></linearGradient></defs>
    ${gl}${as}${jt}<path d="${vlak}" class="vlak"/><path d="${gat}" class="gat"/><path d="${lijn}" pathLength="1" class="lijn"/><line class="wijs" y1="${T - 8}" y2="${B}"/>
    ${jr.map(x => `<circle data-jaar="${x[0]}" cx="${f(X(x[0]))}" cy="${f(Y(x[1]))}" r="${x === nu ? 7 : x === b ? 6 : 3.2}" class="pt ${x === nu ? "nu" : x === b ? "best" : ""}"/>`).join("")}${b !== nu ? lab(b, "best", true) : ""}<text x="${f(R + 12)}" y="${f(Y(nu[1]) + 5.5)}" class="lab nu">#${nu[1]}</text></svg></div>
    ${W > zicht ? `<svg class="vasteas" width="${L}" height="${H}" viewBox="0 0 ${L} ${H}"><defs><linearGradient id="va"><stop offset=".7" stop-color="#1a1420"/><stop offset="1" stop-color="#1a1420" stop-opacity="0"/></linearGradient></defs><rect width="${L}" height="${H}" fill="url(#va)"/>${as}</svg>` : ""}<div class="tip" role="status"></div></div>
    <div class="leg">${b !== nu ? `<span><i style="background:var(--op)"></i>hoogste plek</span>` : ""}<span><i style="background:var(--goud)"></i>dit jaar</span>${gat ? "<span>┄ niet in de lijst</span>" : ""}</div>`;
}
const vonk = jr => { if (jr.length < 2) return ""; if (jr.length < 7) return `<span class="stappen">${jr.map((x, i) => `<span class="${i === jr.length - 1 ? "nu" : ""}"><small>${x[0]}</small><b>${x[1]}</b>${i && jr[i - 1][1] !== x[1] ? `<i class="dl ${x[1] < jr[i - 1][1] ? "op" : "neer"}">${PIJL[x[1] < jr[i - 1][1] ? "op" : "neer"]}</i>` : ""}</span>`).join("")}</span>`; const e0 = jr[0][0]; const a = beste(jr)[1], z = slechtste(jr)[1], e = jr[jr.length - 1][0], P = x => `${((x[0] - e0) / (e - e0) * 300).toFixed(1)} ${(4 + (x[1] - a) / Math.max(1, z - a) * 38).toFixed(1)}`; return `<svg class="vonk" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true"><path d="${jr.map((x, i) => (i && jr[i - 1][0] === x[0] - 1 ? "L" : "M") + P(x)).join(" ")}"/></svg>`; };

class Top2000Card extends HTMLElement {
  setConfig(c) { this._c = c || {}; this._tab = "nu"; this._f = { q: "", s: "", d: 0 }; this._w = 0; }
  getCardSize() { return 20; }
  set hass(h) {
    this._h = h;
    if (!this.shadowRoot) { this._bouw(); this._laad(); }
    const s = h.states[SENSOR], inf = s && s.attributes.top2000_info;
    this._nuop = !!(inf && inf.nr) && this._live();
    if (inf && inf.nr) { if (!this._inf || this._inf.nr !== inf.nr) this._w = 0; this._inf = inf; }
    const k = JSON.stringify([this._inf, this._live(), this._nuop]);
    if (k !== this._k) { this._k = k; if (this._tab === "lijst") this._merk(); else this._teken(); }
  }
  connectedCallback() {
    this._t = setInterval(() => { if (!this._nuop && this._tab === "nu") this._teken(); }, 60000);
    this._ro = new ResizeObserver(() => { const b = this.clientWidth; if (b !== this._br) { this._br = b; if (this.shadowRoot) this._passen(); } }); this._ro.observe(this);
    this._rs = () => { clearTimeout(this._rt); this._rt = setTimeout(() => this.shadowRoot && this._passen(), 90); }; window.addEventListener("resize", this._rs);
  }
  disconnectedCallback() { clearInterval(this._t); window.removeEventListener("resize", this._rs); if (this._ro) this._ro.disconnect(); if (this._io) this._io.disconnect(); }
  _live() { return (this._h.states[SPEELT] || {}).state === "on"; }
  _$(q) { return this.shadowRoot.querySelector(q); }
  _bouw() {
    const R = this.attachShadow({ mode: "open" });
    const n = (t, i, l) => `<button data-tab="${t}">${ic(i)}<span>${l}</span></button>`;
    R.innerHTML = `<style>${CSS}</style><div class="gloed"></div><div class="app"><div class="schil"><main class="raam" id="w"></main>
      <nav class="nav" aria-label="Top 2000"><div class="bak"><button class="thuis" data-ga="${esc(this._c.terug || "/lovelace")}">${ic("home-variant")}<span>Thuis</span></button>${n("nu", "album", "Nu")}${n("lijst", "format-list-numbered", "Lijst")}${n("cijfers", "chart-bar", "Cijfers")}</div></nav></div></div><dialog id="d" aria-label="Details"></dialog>`;
    R.addEventListener("click", e => this._klik(e));
    R.addEventListener("input", e => { if (e.target.id === "q") { this._f.q = e.target.value; clearTimeout(this._zt); this._zt = setTimeout(() => this._rijen(true), 130); } });
    R.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.remove(); }, true);
    R.addEventListener("pointermove", e => this._wijs(e)); R.addEventListener("pointerdown", e => this._wijs(e));
    R.addEventListener("pointerover", e => { const k = e.target.closest && e.target.closest(".k"), t = k && k.querySelector(".tipk"); if (!t) return; const m = e.target.closest("[data-tip]"); t.textContent = m ? m.dataset.tip : t.dataset.rust; });
    R.addEventListener("pointerout", e => { const g = e.target.closest && e.target.closest("svg.graf"); if (g && e.pointerType === "mouse" && !g.contains(e.relatedTarget)) this._wijsUit(g); });
  }
  _wijsUit(g) { const w = g.closest(".gw"); g.querySelectorAll(".kies").forEach(c => c.classList.remove("kies")); g.querySelector(".wijs").style.opacity = 0; w.querySelector(".tip").style.opacity = 0; }
  _wijs(e) {
    const g = e.target.closest && e.target.closest("svg.graf"); if (!g) return;
    const [L, Rr, eind, W, T, B, lo, hi] = g.dataset.m.split(",").map(Number), r = g.getBoundingClientRect(), jr = JSON.parse(g.dataset.j);
    const j = Math.min(eind, Math.max(1999, Math.round(1999 + ((e.clientX - r.left) / r.width * W - L) / (Rr - L) * (eind - 1999)))), p = jr.find(x => x[0] === j), v = jr.find(x => x[0] === j - 1);
    const x = L + (j - 1999) / (eind - 1999) * (Rr - L), y = p ? T + (p[1] - lo) / (hi - lo) * (B - T) : B - 30, w = g.closest(".gw"), t = w.querySelector(".tip"), l = g.querySelector(".wijs");
    g.querySelectorAll(".kies").forEach(c => c.classList.remove("kies")); const c = g.querySelector(`[data-jaar="${j}"]`); if (c) c.classList.add("kies");
    l.setAttribute("x1", x); l.setAttribute("x2", x); l.style.opacity = 1;
    t.textContent = p ? `${j}: plek ${p[1]}${v ? ` (${v[1] - p[1] > 0 ? "+" : v[1] === p[1] ? "" : "−"}${v[1] === p[1] ? "gelijk" : Math.abs(v[1] - p[1])})` : ""}` : `${j}: niet in de lijst`;
    const wr = w.getBoundingClientRect(), z = g.closest(".app") ? this._z || 1 : 1, px = (r.left - wr.left + x / W * r.width) / z, py = y / W * r.width / z; t.style.opacity = 1;
    t.style.transform = `translate(${Math.max(0, Math.min(wr.width / z - t.offsetWidth, px - t.offsetWidth / 2))}px,${py > 62 ? py - 50 : py + 20}px)`;
  }
  _klik(e) {
    const d = this._$("#d"); if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); return; }
    const b = e.target.closest("[data-tab],[data-ga],[data-nr],[data-artiest],[data-s],[data-d],[data-weet],[data-lees],[data-speel],[data-dicht],[data-naar],[data-wis]"); if (!b) return;
    const x = b.dataset;
    if (x.tab === "lijst") { this._x = this._huidig(); this._f = { q: "", s: "", d: 0 }; this._vanaf = this._x ? Math.max(1, this._x.nr - 5) : 0; this._naar("lijst"); }
    else if (x.tab) this._naar(x.tab);
    else if (x.ga) { history.pushState(null, "", x.ga); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }
    else if (x.nr) this._paneelNummer(+x.nr);
    else if (x.artiest) this._paneelArtiest(x.artiest);
    else if (x.lees !== undefined) this._paneelWeet(+x.lees);
    else if (x.weet !== undefined) { this._w++; this._weetTeken(true); const k = this._$("#weet"), w = this._$("#w"); if (!w.classList.contains("los") && (w.scrollHeight > w.clientHeight + 1 || k.scrollHeight > k.clientHeight + 1)) this._passen(); }
    else if (x.speel !== undefined) this._h.callService("script", "turn_on", { entity_id: this._c.speel_script });
    else if (x.dicht !== undefined) d.close();
    else if (x.wis !== undefined) { this._f = { q: "", s: "", d: 0 }; this._naar("lijst"); }
    else if (x.naar !== undefined) { this._f = { q: "", s: "", d: 0 }; this._vanaf = Math.max(1, this._x.nr - 5); this._naar("lijst"); }
    else {
      const f = this._f; if (x.s !== undefined) f.s = f.s === x.s ? "" : x.s; if (x.d !== undefined) f.d = f.d === +x.d ? 0 : +x.d; this._vanaf = 0;
      if (this._tab !== "lijst") { this._f = { q: "", s: x.s || "", d: +x.d || 0 }; this._naar("lijst"); } else { this._chips(); this._rijen(true); }
    }
  }
  _naar(t) { const w = this._tab !== t; this._tab = t; this._teken(); if (w) { const m = this._$("#w"); m.classList.remove("wissel"); void m.offsetWidth; m.classList.add("wissel"); setTimeout(() => m.classList.remove("wissel"), 400); window.scrollTo({ top: 0 }); } }
  async _laad() {
    try { const r = await fetch("/local/top2000/lijst.json?t=" + Math.floor(Date.now() / 3e5)); if (!r.ok) throw 0; const d = await r.json(); this._l = d.lijst; this._jaar = d.jaar; this._l.forEach(y => { y._z = plat(y.titel + " " + y.artiest); }); }
    catch (e) { this._fout = true; }
    if (!this._inf && this._live()) await this._laatste();
    this._teken();
  }
  async _laatste() {
    try {
      const h = await this._h.callWS({ type: "history/history_during_period", start_time: new Date(Date.now() - 24e5).toISOString(), entity_ids: [SENSOR], minimal_response: false, no_attributes: false, significant_changes_only: false });
      const x = (h[SENSOR] || []).map(y => (y.a || {}).top2000_info).filter(y => y && y.nr).pop(); if (x && !this._inf) this._inf = x;
    } catch (e) { /* dan volgens het schema */ }
  }
  _huidig() {
    const l = this._l || [];
    if (this._inf && this._live()) return { ...(l[this._inf.nr - 1] || {}), ...this._inf };
    const t = Date.now() / 1000; let b = null; for (const x of l) if (x.tijd <= t && (!b || x.tijd > b.tijd)) b = x;
    return b && t - b.tijd < 1800 ? b : null;
  }
  _nr(n) { const l = this._l || [], i = this._inf || {}, basis = l[n - 1] || {}; return i.nr === n ? { ...basis, ...i } : i.hierna && i.hierna.nr === n ? { ...basis, ...i.hierna } : basis; }
  _familie(a) { const h = hoofd(a).toLowerCase(); return (this._l || []).filter(y => delen(y.artiest).some(d => d.toLowerCase() === h)); }

  /* ---- Nu ---- */
  _teken() {
    const el = this.shadowRoot && this._$("#w"); if (!el) return;
    this.shadowRoot.querySelectorAll("[data-tab]").forEach(b => b.dataset.tab === this._tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
    this._x = this._huidig(); const top = "", oud = el.dataset.huidig; el.dataset.t = this._tab; el.classList.remove("los"); this._pasStraks();
    if (!this._l && !this._x) { el.innerHTML = top + `<section class="k held"><h1>${this._fout ? "De lijst is nu niet te laden" : "De lijst wordt geladen"}</h1>${this._fout ? '<p class="snip">Probeer het zo nog eens.</p>' : ""}</section>`; return; }
    if (this._tab === "lijst" && this._l) return this._lijst(el, top);
    if (this._tab === "cijfers" && this._l) { el.innerHTML = top + this._cijferpagina(); return; }
    const x = this._x, live = this._live(), speel = live || !this._c.speel_script ? "" : `<button class="knop vol" data-speel>${ic("play")}Speel de Top 2000</button>`;
    if (!x) { el.dataset.t = "leeg"; el.innerHTML = top + `<section class="k held breed"><h1>De lijst van ${this._jaar}</h1><p class="snip">Zodra de Top 2000 op de radio speelt, zie je hier het nummer van dat moment.</p><div class="kn">${speel}</div></section>` + this._cijferpagina(); return; }
    const jr = reeks(x), v = x.nr > 1 ? this._nr(x.nr - 1) : null, plek = (this._$(".rest") || {}).scrollLeft || 0; el.dataset.huidig = x.nr;
    el.innerHTML = top + `<section class="k held ${this._nuop ? "aan" : ""}"><div class="kh"><span class="live"><span class="eq"><i></i><i></i><i></i><i></i></span>${this._nuop ? "Nu op de radio" : !(live && this._inf) && Date.now() / 1000 - x.tijd < 240 ? "Nu volgens het schema" : "Zojuist gedraaid"}</span><span class="zacht" style="color:#fff">nog ${x.nr - 1} te gaan</span></div>
        <div class="nrij"><div class="plaat"><div class="lp"></div>${img(x.hoes)}</div><div class="tw"><div class="cijfer">${x.nr}</div><div class="dlr">${delta(x.stand)}<small>${uitleg(x.stand)}</small></div></div></div>
        <h1 title="${esc(x.titel)}">${esc(x.titel)}</h1><button class="ar" data-artiest="${esc(x.artiest)}">${esc(x.artiest)}${x.uit ? "\u00a0·\u00a0" + x.uit : ""}</button>
        ${x.verhaal ? `<p class="snip"${x.taal === "en" ? ' lang="en"' : ""}>${esc(x.verhaal)}</p>` : ""}<div class="kn">${speel}<button class="knop ${live ? "vol" : ""}" data-nr="${x.nr}">${x.verhaal && x.over === "nummer" ? "Lees het verhaal" : "Alles over dit nummer"}</button>${this._links(x, true)}</div></section>
      <div class="rest"><section class="k b-graf"><div class="kh"><h2>Door de jaren heen</h2>${jr.length ? `<span class="zacht">${jr.deels ? "niet alle jaren bekend" : jr.length + " keer genoteerd"}</span>` : ""}</div>${jr.length ? `<p class="zin">${verloop(jr)}</p><div class="gh"></div>` : ""}</section>
      ${v ? `<section class="k b-hn" data-nr="${v.nr}"><div class="kh"><h2>Hierna</h2>${ic("chevron-right")}</div><button class="klik" data-nr="${v.nr}"><div class="hiernaast">${img(v.hoes)}<div class="tw"><div class="dlr" style="margin:0"><span class="mid">${v.nr}</span>${delta(v.stand)}</div><div class="ttl">${esc(v.titel)}</div><span class="zacht">${esc(v.artiest)}${v.uit ? "\u00a0·\u00a0" + v.uit : ""}</span></div></div>${vonk(reeks(v))}<span class="zacht" style="display:block;margin-top:8px">${verloop(reeks(v))}</span></button></section>` : ""}
      ${this._cijfers(jr)}${this._l ? `<section class="k weet" id="weet"></section>${this._strook(x)}` : ""}</div>`;
    this._weetTeken(false);
    this._passen(); if (oud === String(x.nr)) this._$(".rest").scrollLeft = plek;
  }
  /* ---- Alles op een scherm: hoogte van het venster, zo nodig een fractie kleiner ---- */
  _pasStraks() { clearTimeout(this._pt); this._pt = setTimeout(() => this._passen(), 0); }
  _passen() {
    clearTimeout(this._pt); const app = this._$(".app"), w = this._$("#w"), br = this.clientWidth; if (!this.isConnected || !br || !w.firstElementChild) return;
    const hoog = Math.max(360, window.innerHeight - Math.max(0, this.getBoundingClientRect().top + window.scrollY)), vorm = br >= 1080 || (br >= 860 && hoog < br * .95) ? "mac" : br >= 700 ? "ipad" : "tel", t = w.dataset.t;
    this.style.height = hoog + "px"; w.dataset.v = vorm; w.classList.remove("los"); const gh = this._$(".gh"); if (gh) gh.innerHTML = "";
    const zet = z => { this._z = z; app.style.width = br / z + "px"; app.style.height = hoog / z + "px"; app.style.transform = z < 1 ? `scale(${z})` : ""; this.style.setProperty("--tik", Math.ceil(44 / z) + "px"); };
    const past = () => w.scrollHeight <= w.clientHeight + 1 && [...w.querySelectorAll(".k:not(.strk)")].every(k => k.scrollHeight <= k.clientHeight + 2 || k.offsetHeight === 0);
    const begin = vorm === "mac" ? Math.min(1, br / 1080) : 1, laagst = { mac: .74, ipad: .74, tel: .84 }[vorm]; zet(begin);
    if (t === "nu" || (t === "cijfers" && vorm !== "tel")) { let z = begin; while (!past() && z - .03 >= laagst) zet(z -= .03); if (!past()) { zet(begin); w.classList.add("los"); } }
    if (gh && this._x) {
      const los = w.classList.contains("los"), b = gh.clientWidth, f = b > 900 ? .82 : 1, jr = reeks(this._x), W = los && vorm === "tel" ? Math.max(b, 620) : b / f;
      gh.innerHTML = grafiek(jr, b / f, W, los ? 250 : Math.max(110, (gh.clientHeight - 37) / f)); const gs = this._$(".b-graf .gs"); if (gs) gs.scrollLeft = gs.scrollWidth;
    }
    const s = this._$(".strook"), h = this._$(".st.hier"); if (s && h) { if (vorm === "tel" && !w.classList.contains("los")) s.scrollTop = h.offsetTop - s.offsetTop - 66; else s.scrollLeft = h.offsetLeft - s.offsetLeft - (vorm === "tel" ? 20 : 250); }
  }
  _links(x, rond) {
    const l = [[x.wiki ? wikiUrl(x.wiki, x.taal) : "", "wikipedia", "Wikipedia"], [x.npo, "radio", "NPO Radio 2"], [https(x.clip) || "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${x.artiest} ${x.titel}`), "youtube", "Clip"]];
    return l.filter(y => https(y[0])).map(y => `<a class="${rond ? "rond" : "knop"}" href="${esc(y[0])}" target="_blank" rel="noopener noreferrer" ${rond ? `aria-label="${y[2]}" title="${y[2]} (nieuw venster)"` : ""}>${ic(y[1])}${rond ? "" : y[2]}</a>`).join("");
  }
  _getallen(jr) {
    let st = null, da = null; jr.forEach((y, i) => { const v = jr[i - 1]; if (!v || v[0] !== y[0] - 1) return; const d = v[1] - y[1]; if (d > 0 && (!st || d > st[0])) st = [d, y[0]]; if (d < 0 && (!da || d < da[0])) da = [d, y[0]]; });
    const b = beste(jr), l = slechtste(jr), nu = jr[jr.length - 1], g = Math.round(jr.reduce((s, y) => s + y[1], 0) / jr.length), P = p => (2000 - p) / 1999 * 100, k = p => Math.max(12, Math.min(88, p)), dicht = P(b[1]) - P(l[1]) < 30;
    const c = (n, s, kl = "") => `<div><b${kl ? ` style="color:var(--${kl})"` : ""}>${n}</b><span>${s}</span></div>`;
    return `<div class="schaal" role="img" aria-label="Hoogste plek ${b[1]}, laagste plek ${l[1]}, nu ${nu[1]}"><span class="van" style="left:${P(l[1])}%;width:${Math.max(1, P(b[1]) - P(l[1]))}%"></span><u style="left:${P(nu[1])}%"></u>${dicht ? `<b style="left:${Math.max(31, Math.min(69, (P(b[1]) + P(l[1])) / 2))}%">hoogste ${b[1]} · laagste ${l[1]}</b><em style="left:${Math.max(31, Math.min(69, (P(b[1]) + P(l[1])) / 2))}%">in ${b[0]} en ${l[0]}</em>` : `<b style="left:${k(P(b[1]))}%">${b[1]}</b><em style="left:${k(P(b[1]))}%">hoogste, ${b[0]}</em><b style="left:${k(P(l[1]))}%">${l[1]}</b><em style="left:${k(P(l[1]))}%">laagste, ${l[0]}</em>`}</div>
      <div class="cf">${jr.deels ? "" : c(jr.length + "×", `in de lijst sinds ${jr[0][0]}`)}${jr.deels ? "" : c(g, "gemiddelde plek")}${st ? c("+" + st[0], `grootste sprong, ${st[1]}`, "op") : ""}${da ? c("−" + -da[0], `grootste val, ${da[1]}`, "neer") : ""}</div>`;
  }
  _cijfers(jr) { if (jr.deels) return `<section class="k b-cf"><div class="kh"><h2>In cijfers</h2></div><p class="zin">${verloop(jr)}</p><p class="zacht" style="margin-top:8px">NPO Radio 2 geeft niet alle jaren van dit nummer, dus een hoogste en laagste plek zijn niet te zeggen.</p></section>`; return jr.length > 1 ? `<section class="k b-cf"><div class="kh"><h2>In cijfers</h2></div>${this._getallen(jr)}</section>` : `<section class="k b-cf"><div class="kh"><h2>In cijfers</h2></div><p class="zin">Eén notering, dus nog geen geschiedenis.</p><p class="zacht" style="margin-top:8px">Hoogste, laagste en gemiddelde plek verschijnen vanaf de tweede keer.</p></section>`; }
  _strook(x) {
    const l = this._l, r = l.slice(Math.max(0, x.nr - 13), x.nr + 5).reverse();
    return `<section class="k breed strk"><button class="kh" data-naar><h2>Eerder en straks</h2><span class="naar">Bekijk in de lijst</span></button><div class="strook">${r.map(y => `<button class="st ${y.nr === x.nr ? "hier" : y.nr > x.nr ? "eer" : ""}" data-nr="${y.nr}">${img(y.hoes)}<span class="tw"><span class="r1"><b>${y.nr}</b>${delta(y.stand)}</span><strong class="af">${esc(y.titel)}</strong><span class="af zacht">${esc(y.artiest)}</span></span></button>`).join("")}</div></section>`;
  }

  /* ---- Weetjes, elk met een klein plaatje ---- */
  _weetjes(x) {
    const l = this._l, uit = [], fam = this._familie(x.artiest), h = esc(hoofd(x.artiest)), n = sprong(x.stand);
    const lat = (nrs, dit) => `<svg class="info" viewBox="0 0 300 44" aria-hidden="true"><rect x="0" y="14" width="300" height="8" rx="4" fill="rgba(255,255,255,.1)"/>${nrs.map(q => `<rect x="${((2000 - q) / 2000 * 296).toFixed(1)}" y="${q === dit ? 6 : 11}" width="${q === dit ? 5 : 3}" height="${q === dit ? 24 : 14}" rx="1.5" fill="${q === dit ? "#ffb800" : "#e60000"}"/>`).join("")}<text x="0" y="42" class="as">2000</text><text x="300" y="42" text-anchor="end" class="as">1</text></svg>`;
    if (fam.length > 1) { const i = fam.findIndex(y => y.nr === x.nr) + 1; uit.push([`${h} staat met <b>${fam.length} nummers</b> in de lijst. Dit is ${i === 1 ? "het hoogste" : i === fam.length ? "het laagste" : "nummer " + i} van het rijtje; bovenaan staat ${esc(fam[0].titel)} op ${fam[0].nr}.`, lat(fam.map(y => y.nr), x.nr)]); }
    else if (fam.length) uit.push([`Dit is het <b>enige nummer</b> van ${h} in de lijst van dit jaar.`, lat([x.nr], x.nr)]);
    if (x.uit) {
      const j = l.filter(y => y.uit === x.uit), t = {}; l.forEach(y => { if (y.uit) t[y.uit] = (t[y.uit] || 0) + 1; }); const js = []; for (let q = x.uit - 12; q <= Math.min(x.uit + 12, this._jaar); q++) js.push(q); const mx = Math.max(...js.map(q => t[q] || 0)), bw = 300 / js.length;
      if (j.length > 1) uit.push([`Uit <b>${x.uit}</b> staan ${j.length} nummers in de lijst. Het hoogste is ${esc(j[0].titel)} van ${esc(j[0].artiest)}, op ${j[0].nr}.`, `<svg class="info" viewBox="0 0 300 64" aria-hidden="true">${js.map((q, i) => { const hh = (t[q] || 0) / mx * 42; return `<rect x="${(i * bw + 1).toFixed(1)}" y="${(46 - hh).toFixed(1)}" width="${(bw - 2.5).toFixed(1)}" height="${Math.max(1, hh).toFixed(1)}" rx="2" fill="${q === x.uit ? "#ffb800" : "rgba(230,0,0,.8)"}"/>`; }).join("")}<text x="0" y="62" class="as">${js[0]}</text><text x="300" y="62" text-anchor="end" class="as">${js[js.length - 1]}</text></svg>`]);
    }
    if (n) {
      const g = l.filter(y => { const m = sprong(y.stand); return m && (m > 0) === (n > 0); }), r = g.filter(y => Math.abs(sprong(y.stand)) > Math.abs(n)).length + 1, px = 294 - (r - 1) / Math.max(1, g.length - 1) * 288;
      uit.push([`Met ${n > 0 ? "+" : "−"}${Math.abs(n)} is dit <b>nummer ${r} van de ${g.length} ${n > 0 ? "stijgers" : "dalers"}</b> van dit jaar.`, `<svg class="info" viewBox="0 0 300 50" aria-hidden="true"><path d="M300 8 L0 20 L0 24 L300 34Z" fill="${n > 0 ? "rgba(52,211,153,.45)" : "rgba(255,123,123,.4)"}"/><circle cx="${px.toFixed(1)}" cy="21" r="8" fill="#ffb800" stroke="#141927" stroke-width="3"/><text x="0" y="48" class="as">kleinste</text><text x="300" y="48" text-anchor="end" class="as">grootste ${n > 0 ? "sprong" : "val"}</text></svg>`]);
    }
    const aandeel = (w, t, kl) => { const g = l.filter(y => y.stand === w).length; uit.push([t(g), `<svg class="info" viewBox="0 0 300 36" aria-hidden="true">${Array.from({ length: 100 }, (_, i) => `<circle cx="${6 + i % 34 * 8.8}" cy="${6 + Math.floor(i / 34) * 11}" r="3.4" fill="${i < Math.round(g / 20) ? kl : "rgba(255,255,255,.14)"}"/>`).join("")}</svg><span class="zacht">Elke stip is 20 nummers.</span>`]); };
    if (x.stand === "-") aandeel("-", g => `Een van de <b>${g} debutanten</b> van dit jaar.`, "#ffb800");
    if (x.stand === "terug") aandeel("terug", g => `Een van de <b>${g} nummers</b> die dit jaar terug zijn in de lijst.`, "#ffb800");
    if (!x.deels && x.uit && x.jaren && x.jaren.length && x.uit < 1999 && x.jaren[0][0] > 1999) { const s = x.uit, e = this._jaar, X = q => 8 + (q - s) / (e - s) * 284; uit.push([`Het kwam uit in ${x.uit}, maar haalde de lijst pas in <b>${x.jaren[0][0]}</b> voor het eerst.`, `<svg class="info" viewBox="0 0 300 46" aria-hidden="true"><line x1="8" x2="${X(x.jaren[0][0])}" y1="14" y2="14" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="2 6"/><line x1="${X(x.jaren[0][0])}" x2="292" y1="14" y2="14" stroke="#e60000" stroke-width="5" stroke-linecap="round"/><circle cx="8" cy="14" r="6" fill="#fff"/><circle cx="${X(x.jaren[0][0])}" cy="14" r="8" fill="#ffb800"/><text x="2" y="40" class="as">${s}</text><text x="${X(x.jaren[0][0])}" y="40" text-anchor="${X(x.jaren[0][0]) > 270 ? "end" : "middle"}" class="as nu">${x.jaren[0][0]}</text></svg>`]); }
    /* 1 over het nummer, 2 over de artiest, daarna de lijst */
    const link = (u, t) => u ? `<a class="zacht bron" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>` : "", bron = (w, t) => w ? link(wikiUrl(w) + passage(t), "Bron: Wikipedia") : "", echt = x.over === "nummer" && x.verhaal, q = (x.jaren || []).length, eigen = kort(echt ? x.verhaal : x.feit);
    const een = x.deels && !eigen ? null : eigen ? [esc(eigen), echt ? link(https(x.bron) || wikiUrl(x.wiki, x.taal) + passage(x.verhaal), bronTekst(x)) : bron(x.feitwiki, x.feit), echt ? "Het verhaal achter het nummer" : "Over het nummer", echt ? x.verhaal : x.feit] : q ? [`<b>${esc(x.titel)}</b>${x.uit ? ` kwam uit in ${x.uit} en` : ""} staat dit jaar voor de ${q}e keer in de lijst.${q > 1 ? ` De beste plek was ${beste(x.jaren)[1]}, in ${beste(x.jaren)[0]}.` : ""}`, "", "Over het nummer"] : null;
    const over = x.artfeit ? [esc(kort(x.artfeit)), bron(x.artwiki, x.artfeit), "Over de artiest", x.artfeit] : x.over === "artiest" && x.verhaal ? [esc(kort(x.verhaal)), bron(x.wiki, x.verhaal), "Over de artiest", x.verhaal] : null;
    return [een, over, ...uit].filter(Boolean);
  }
  _weetTeken(beweeg) {
    const el = this._$("#weet"), x = this._x; if (!el || !x || !this._l) return;
    const w = this._weetjes(x); if (!w.length) { el.remove(); return; }
    const i = this._w % w.length;
    if (!beweeg) el.innerHTML = `<div class="kh"><h2>Leuk om te weten</h2><span class="zacht" id="wt"></span></div><div class="wb" id="wb" aria-live="polite"></div><div class="wf"><span id="wbr"></span>${w.length > 1 ? `<button class="knop" data-weet>Volgend weetje${ic("chevron-right")}</button>` : ""}</div>`;
    const b = this._$("#wb"); b.innerHTML = `<div class="wt">${w[i][2] ? `<span class="wk">${w[i][2]}</span>` : ""}${w[i][3] ? `<button class="lees" data-lees="${i}"><p class="${w[i][0].length > 110 ? "lang" : ""}">${w[i][0]}</p><span class="meer">${w[i][3].length > w[i][0].length + 20 ? "Lees verder" : "Open dit weetje"}</span></button>` : `<p>${w[i][0]}</p>`}</div>${w[i][2] ? "" : `<div class="wi">${w[i][1]}</div>`}`; this._$("#wbr").innerHTML = w[i][2] ? w[i][1] : ""; this._$("#wt").textContent = `${i + 1} van ${w.length}`;
    if (beweeg) { b.classList.remove("in"); void b.offsetWidth; b.classList.add("in"); }
  }

  /* ---- Lijst ---- */
  _telling() { const t = { op: 0, neer: 0, nieuw: 0, terug: 0, gelijk: 0 }; this._l.forEach(y => t[this._groep(y)]++); return t; }
  _groep(y) { const k = soort(y.stand); return k === "goud" ? (y.stand === "-" ? "nieuw" : "terug") : k; }
  _lijst(el, top) {
    el.innerHTML = top + `<section class="k breed"><div style="display:flex;gap:10px"><label class="zoek">${ic("magnify")}<input id="q" type="search" placeholder="Zoek nummer of artiest" aria-label="Zoek nummer of artiest" autocomplete="off" enterkeyhint="search" value="${esc(this._f.q)}"></label>${this._x ? `<button class="rond" style="width:48px;height:48px" data-naar aria-label="Naar het nummer van nu" title="Naar het nummer van nu">${ic("crosshairs-gps")}</button>` : ""}</div><div class="chips" id="chips"></div><p class="zacht" id="tel" role="status" style="margin:4px 0 8px"></p><div class="schuif" id="sf"><div class="rijen" id="rijen"></div><div id="eind" style="height:1px"></div></div></section>`;
    this._chips(); this._rijen(false);
    if (this._io) this._io.disconnect();
    this._io = new IntersectionObserver(z => { if (z[0].isIntersecting) this._meer(); }, { root: this._$("#sf"), rootMargin: "900px" }); this._io.observe(this._$("#eind"));
  }
  _chips() {
    const t = this._telling(), f = this._f, d = [...new Set(this._l.filter(y => y.uit).map(y => decennium(y.uit)))].sort(), c = this._$("#chips"), pos = c.scrollLeft;
    c.innerHTML = [["op", "▲ Stijgers"], ["neer", "▼ Dalers"], ["nieuw", "Nieuw"], ["terug", "Terug"]].map(([k, n]) => `<button class="chip" data-s="${k}" aria-pressed="${f.s === k}">${n}<span>${t[k]}</span></button>`).join("") + `<span class="sch"></span>` + d.map(k => `<button class="chip" data-d="${k}" aria-pressed="${f.d === k}">${decNaam(k)}</button>`).join(""); c.scrollLeft = pos;
  }
  _rijen(beweeg) {
    const f = this._f, q = plat(f.q).split(/\s+/).filter(Boolean), el = this._$("#rijen"); if (!el) return;
    this._r = this._l.filter(y => (!f.s || this._groep(y) === f.s) && (!f.d || (y.uit && decennium(y.uit) === f.d)) && q.every(w => y._z.includes(w) || String(y.nr) === w));
    if (f.s === "op" || f.s === "neer") this._r = [...this._r].sort((a, b) => Math.abs(sprong(b.stand)) - Math.abs(sprong(a.stand)));
    if (this._vanaf && !f.q && !f.s && !f.d) this._r = this._r.filter(y => y.nr >= this._vanaf);
    this._tot = 0; this._$("#sf").scrollTop = 0; el.innerHTML = this._r.length ? "" : `<div class="leeg" style="grid-column:1/-1">Niets gevonden.<br><button class="knop" data-wis style="margin-top:14px">Wis de filters</button></div>`;
    this._$("#tel").innerHTML = this._vanaf && !f.q && !f.s && !f.d ? `Vanaf plek ${this._vanaf} <button data-wis class="ar" style="font-size:13px;margin-left:8px">Toon vanaf 1</button>` : `${this._r.length} ${this._r.length === 1 ? "nummer" : "nummers"}${f.s === "op" ? ", grootste sprong eerst" : f.s === "neer" ? ", grootste val eerst" : ""}`;
    this._meer(); if (beweeg) { el.classList.remove("wissel"); void el.offsetWidth; el.classList.add("wissel"); }
  }
  _rij(y) { return `<button class="rij ${this._x && y.nr === this._x.nr ? "hier" : ""}" data-nr="${y.nr}"><b>${y.nr}</b>${img(y.hoes)}<span class="tw"><strong class="af">${esc(y.titel)}</strong><span class="af zacht">${esc(y.artiest)}${y.uit ? "\u00a0·\u00a0" + y.uit : ""}</span></span>${delta(y.stand)}</button>`; }
  _meer() { const el = this._$("#rijen"); if (!el || !this._r || this._tot >= this._r.length) return; el.insertAdjacentHTML("beforeend", this._r.slice(this._tot, this._tot + 60).map(y => this._rij(y)).join("")); this._tot += 60; }
  _merk() { this._x = this._huidig(); this.shadowRoot.querySelectorAll(".rij").forEach(r => r.classList.toggle("hier", !!this._x && +r.dataset.nr === this._x.nr)); }

  /* ---- Cijfers ---- */
  _cijferpagina() {
    const l = this._l, x = this._x, jaar = this._jaar, t = this._telling(), d = {}, a = {}, pj = {};
    l.forEach(y => { if (y.uit) { d[decennium(y.uit)] = (d[decennium(y.uit)] || 0) + 1; pj[y.uit] = (pj[y.uit] || 0) + 1; } const h = hoofd(y.artiest); a[h] = (a[h] || 0) + 1; });
    const art = Object.keys(a).filter(h => a[h] > 3).map(h => [h, this._familie(h).length]).sort((p, q) => q[1] - p[1]).slice(0, 8);
    const uit = l.filter(y => y.uit).sort((p, q) => p.uit - q.uit || p.nr - q.nr), oud = uit[0], midden = uit.length ? uit[uit.length >> 1].uit : 0;
    const altijd = l.filter(y => !y.deels && y.jaren && y.jaren.length === jaar - 1998).length, gedraaid = x ? this._x.nr : 0;
    const tegel = (kop, groot, klein, extra = "", attr = "") => `<${attr ? "button " + attr : "div"} class="kpi"><h2>${kop}</h2><b>${groot}</b><span class="kl">${klein}</span>${extra}</${attr ? "button" : "div"}>`;
    /* nu en hierna in het klein */
    const klein = (kop, y, extra = "") => `<button class="kpi np" data-nr="${y.nr}"><h2>${kop}</h2><span class="npr">${img(y.hoes)}<span class="npt"><span class="npn"><b>${y.nr}</b>${delta(y.stand)}</span><strong class="af">${esc(y.titel)}</strong><span class="af">${esc(y.artiest)}</span></span></span>${extra}</button>`, hn = x && x.nr > 1 ? this._nr(x.nr - 1) : null;
    const kpi = [
      x ? klein(this._live() ? "Nu op de radio" : "Laatst gedraaid", x, `<i class="vg"><i style="width:${(100 * (2001 - x.nr) / 2000).toFixed(1)}%"></i></i>`) : tegel("In de lijst", l.length, "nummers"),
      hn ? klein("Hierna", hn) : "",
      tegel("Artiesten", Object.keys(a).length, art.length ? `${esc(art[0][0])} het vaakst, ${art[0][1]} keer` : ""),
      tegel("Nieuw dit jaar", t.nieuw, `en ${t.terug} terug van weggeweest`, "", 'data-s="nieuw"'),
      tegel("Altijd erbij", altijd, "nummers in elke editie sinds 1999"),
      oud ? tegel("Oudste nummer", oud.uit, `${esc(oud.titel)}, ${esc(oud.artiest)}`, "", `data-nr="${oud.nr}"`) : "",
      !x && midden ? tegel("Middelste jaar", midden, "de helft van de lijst is ouder") : ""].join("");
    /* per jaar van uitkomen */
    const eerste = oud ? oud.uit : jaar, jr = []; for (let q = eerste; q <= jaar; q++) jr.push(q);
    const mx = Math.max(1, ...jr.map(q => pj[q] || 0)), piek = jr.find(q => (pj[q] || 0) === mx), dit = x && x.uit;
    const kol = jr.map(q => `<i class="${q === dit ? "dit" : ""}" data-tip="${q}: ${pj[q] || 0} ${pj[q] === 1 ? "nummer" : "nummers"}"><u style="height:${(100 * (pj[q] || 0) / mx).toFixed(1)}%"></u></i>`).join("");
    const dec = [...new Set(jr.map(decennium))].map(k => { const n = jr.filter(q => decennium(q) === k).length; return `<button style="flex:${n}" data-d="${k}" class="${dit && decennium(dit) === k ? "dit" : ""}" aria-label="${decNaam(k)}: ${d[k] || 0} nummers"><b>${n > 3 ? d[k] || 0 : ""}</b><span>${n > 3 ? "'" + String(k).slice(2) : ""}</span></button>`; }).join("");
    const tip = `${piek} is het sterkste jaar: ${mx} nummers`;
    /* hoe ver nummers verschoven */
    const bak = [[-1e9, -500, "500+"], [-499, -200, "200+"], [-199, -100, "100+"], [-99, -50, "50+"], [-49, -1, "1+"], [0, 0, "="], [1, 49, "1+"], [50, 99, "50+"], [100, 199, "100+"], [200, 499, "200+"], [500, 1e9, "500+"]];
    const sp = l.map(y => y.stand === "=" ? 0 : sprong(y.stand)).filter(v => v !== null), tel = bak.map(([v, w]) => sp.filter(q => q >= v && q <= w).length), my = Math.max(1, ...tel);
    const hist = bak.map(([v, w, n], i) => `<i class="${w < 0 ? "neer" : v > 0 ? "op" : "gelijk"}" data-tip="${v === 0 ? "Zelfde plek" : (w < 0 ? "Gedaald " : "Gestegen ") + (v < -1e8 || w > 1e8 ? "500 of meer" : Math.min(Math.abs(v), Math.abs(w)) + " tot " + Math.max(Math.abs(v), Math.abs(w))) + " plekken"}: ${tel[i]}"><b>${tel[i]}</b><u style="height:${(100 * tel[i] / my).toFixed(1)}%"></u><span>${n}</span></i>`).join("");
    const K = [["op", "Gestegen", "var(--op)"], ["neer", "Gedaald", "var(--neer)"], ["nieuw", "Nieuw", "var(--goud)"], ["terug", "Terug", "#d98e00"]];
    const top5 = s => l.filter(y => sprong(y.stand)).sort((p, q) => s * (sprong(q.stand) - sprong(p.stand))).slice(0, 5).map(y => this._rij(y)).join("");
    const top10 = l.slice(0, 10).map(y => `<button class="t10" data-nr="${y.nr}"><b>${y.nr}</b><span class="af"><strong>${esc(y.titel)}</strong> <span class="zacht">${esc(y.artiest)}</span></span>${delta(y.stand)}</button>`).join("");
    return `<div class="breed kpis">${kpi}</div>
      <section class="k s7 tijd"><div class="kh"><h2>Uit welke tijd</h2><span class="zacht tipk" data-rust="${tip}">${tip}</span></div><div class="kol">${kol}</div><div class="dec">${dec}</div></section>
      <section class="k s5 bew"><div class="kh"><h2>Hoe ver ze verschoven</h2><span class="zacht tipk" data-rust="plekken sinds vorig jaar">plekken sinds vorig jaar</span></div><div class="hist">${hist}</div><div class="dlg">${K.map(([k, n, c]) => `<button data-s="${k}"><i style="background:${c}"></i>${n}<b>${t[k]}</b></button>`).join("")}</div></section>
      <section class="k q tien"><div class="kh"><h2>De top 10 van ${jaar}</h2></div>${top10}</section>
      <section class="k q"><div class="kh"><h2>Grootste stijgers</h2></div><div class="rijen">${top5(1)}</div></section><section class="k q"><div class="kh"><h2>Grootste dalers</h2></div><div class="rijen">${top5(-1)}</div></section>
      <section class="k q"><div class="kh"><h2>Vaakst in de lijst</h2></div>${art.map(z => `<button class="balk art" data-artiest="${esc(z[0])}"><span class="af">${esc(z[0])}</span><i style="width:${100 * z[1] / art[0][1]}%"></i><span>${z[1]}</span></button>`).join("")}</section>`;
  }

  /* ---- Paneel ---- */
  _open(h) { const d = this._$("#d"); d.innerHTML = `<div class="pk"><button class="rond" data-dicht aria-label="Sluiten">${ic("close")}</button></div><div class="pan">${h}</div>`; if (!d.open) d.showModal(); d.scrollTop = 0; }
  _paneelNummer(n) {
    const x = this._nr(n); if (!x.nr) return; const jr = reeks(x), b = Math.min(480, this.clientWidth) - 52;
    this._open(`<div class="nrij"><div class="plaat" style="width:120px;margin-right:32px"><div class="lp"></div>${img(x.hoes)}</div><div class="tw"><div class="cijfer">${x.nr}</div></div></div><div class="dlr" style="margin-top:18px">${delta(x.stand, "groot")}<small>${uitleg(x.stand)}</small></div>
      <h1>${esc(x.titel)}</h1><button class="ar" data-artiest="${esc(x.artiest)}">${esc(x.artiest)}${x.uit ? "\u00a0·\u00a0" + x.uit : ""}</button>
      ${x.verhaal ? `<h2>${x.over === "artiest" ? "Over de artiest" : "Het verhaal"}</h2><p class="tekst"${x.taal === "en" ? ' lang="en"' : ""}>${esc(x.verhaal)}</p><p class="zacht" style="margin-top:6px">${bronTekst(x)}</p>` : ""}${x.feit ? `<h2>${x.over === "nummer" ? "Ook over dit nummer" : "Over het nummer"}</h2><p class="tekst">${esc(x.feit)}</p><p class="zacht" style="margin-top:6px">Bron: Wikipedia</p>` : ""}<div class="kn">${this._links(x, false)}</div>
      ${jr.length ? `<h2>Door de jaren heen</h2><p class="zin" style="font-size:19px">${verloop(jr)}</p>${grafiek(jr, b, b, 230)}` : ""}${jr.length > 1 && !jr.deels ? `<h2>In cijfers</h2>${this._getallen(jr)}` : ""}`);
  }
  _paneelWeet(i) {
    const x = this._x, w = this._weetjes(x)[i]; if (!w || !w[3]) return;
    this._open(`<div class="wkop">${img(x.hoes)}<div class="tw"><span class="wk">${w[2]}</span><h1 style="margin:0;font-size:25px;padding-right:44px">${esc(w[2] === "Over de artiest" ? x.artiest : x.titel)}</h1></div></div>
      <p class="tekst"${x.taal === "en" && w[3] === x.verhaal ? ' lang="en"' : ""} style="margin-top:20px">${esc(w[3])}</p>${w[1]}<div class="kn" style="margin-top:22px"><button class="knop vol" data-nr="${x.nr}">Alles over dit nummer</button></div>`);
  }
  _paneelArtiest(a) {
    const f = this._familie(a), h = hoofd(a); if (!f.length) return; const s = f.filter(y => sprong(y.stand) > 0).length, d = f.filter(y => sprong(y.stand) < 0).length;
    this._open(`<h1 style="margin-top:4px;padding-right:56px">${esc(h)}</h1><p class="zacht" style="font-size:15px;margin-top:6px">${f.length} ${f.length === 1 ? "nummer" : "nummers"} in de lijst van ${this._jaar}${s || d ? `: ${s} gestegen, ${d} gedaald` : ""}</p>
      <svg class="info" viewBox="0 0 300 44" role="img" aria-label="Plekken in de lijst"><rect y="14" width="300" height="8" rx="4" fill="rgba(255,255,255,.1)"/>${f.map(y => `<rect x="${((2000 - y.nr) / 2000 * 296).toFixed(1)}" y="9" width="3.5" height="18" rx="1.7" fill="#ffb800"/>`).join("")}<text x="0" y="42" class="as">2000</text><text x="300" y="42" text-anchor="end" class="as">1</text></svg><h2>Nummers</h2><div class="rijen">${f.map(y => this._rij(y)).join("")}</div>`);
  }
}
if (!customElements.get("top2000-card")) customElements.define("top2000-card", Top2000Card);
window.customCards = window.customCards || [];
window.customCards.push({ type: "top2000-card", name: "Top 2000", description: "De Top 2000 van NPO Radio 2: wat speelt er nu, de hele lijst en de cijfers" });
