
const params=[
['负载分压','电源 V,1,15,6,.1','上臂 kΩ,1,10,2,.1','下臂 kΩ,1,10,2,.1','负载 kΩ,1,100,10,1'],
['伏安特性 半波整流 桥式整流 双向限幅 负峰钳位','结电压 V,-.2,.65,.55,.01','输入峰值 V,1,10,5,.1'],
['静态负载线 共射波形 原电路 直流通路 交流增量','基流 μA,0,120,30,1','集电阻 kΩ,1,5,2,.1','输入峰值 mV,1,60,5,1'],
['输出特性','栅源 V,0,5,3,.1','漏源 V,0,6,3,.1','阈值 V,1,3,1,.1','k mA/V²,.1,4,2,.1'],
['反相 同相','输入 V,-4,4,1,.1','反馈 kΩ,1,50,20,1','接地或输入 kΩ,1,20,10,1'],
['低通 高通','电阻 kΩ,1,20,1,.1','电容 nF,1,500,100,1'],
['闭环低通','开环增益,10,1000,100,10','反馈系数,0,.5,.09,.01','开环截止 Hz,10,500,100,10'],
['乙类功率','峰值 V,0,12,8,.1','负载 Ω,4,32,8,1'],
['级间负载','前级输出 kΩ,1,20,5,.1','后级输入 kΩ,1,100,5,1']]
function lab(c){let [m,...r]=params[c];return `<section><div class=tag>动手实验　/　${titles[c]}</div><div class=grid><div class=plot id=plot></div><div id=controls oninput="draw(${c})"><select>${m.split(' ').map(x=>`<option>${x}</option>`).join('')}</select>${r.map(x=>{let [t,l,h,v,s]=x.split(',');return `<div><label>${t}　<b></b></label><input aria-label="${t}" type=range min=${l} max=${h} step=${s} value=${v}></div>`}).join('')}<div id=out></div></div></div></section>`}
function draw(c){
let m=controls.firstChild.selectedIndex,[a,b,d,e]=Array.from(controls.querySelectorAll('input'),u=>{u.previousSibling.lastChild.textContent=u.value;return +u.value}),f=x=>+x.toPrecision(4),w=Math.PI,lines=[],msg,axis='',dot='',ymin=0,ymax=1,lo=0,hi=1
function graph(l,h,u,v,t,...fs){lo=l;hi=h;ymin=u;ymax=v;axis=t;lines=fs}
let X=x=>36+348*(x-lo)/(hi-lo),Y=y=>186-156*(y-ymin)/(ymax-ymin),point=(x,y)=>dot=`<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="white"/>`,clip=(x,l,h)=>Math.max(l,Math.min(x,h))
if(c===0||c===8){let load=x=>c?100*x/(a+x):a/(1+b/d+b/x),v=c?b:e;graph(0,100,0,c?100:a,c?'后级输入 kΩ → 总增益':'负载 kΩ → 输出 V',load);point(v,load(v));msg=c?`空载两级 −20 × −5，带载后 ${f(load(v))} 倍`:`${a} V → ${b} kΩ → 节点 ${f(load(v))} V → ${d} ∥ ${e} kΩ → 地。总电流 ${f((a-load(v))/b)} mA`}
if(c===1){if(!m){let I=x=>1e-9*Math.expm1(x/.026);graph(-.2,.65,-1,75,'结电压 V → 电流 mA',I);point(a,I(a));msg=`${a<0?'反偏':a?'正偏':'零偏'} · ${f(I(a))} mA。Iₛ=1 pA，室温，未击穿`}else{let s=x=>b*Math.sin(x),t=x=>[0,Math.max(0,x-.7),Math.max(0,Math.abs(x)-1.4),clip(x,-.7,.7),x+b-.7][m];graph(0,4*w,-b,m===4?2*b:b,'相位 rad · 绿输入 / 橙输出 V',s,x=>t(s(x)));msg=`恒压降 0.7 V，${m===4?'稳态，忽略电容泄漏':'纯阻负载'}。输出峰值 ${f(t(b))} V`}}
if(c===2){let I=Math.min(a/10,11.8/b),V=12-b*I;msg=`β=100，Vcc=12 V。${!a?'截止':V<=.201?'饱和钳位':V<.7?'近饱和，模型误差较大':'放大'} · ${f(I)} mA / ${f(V)} V。简化硬限幅。`
if(!m){graph(0,12,0,12/b,'Vce / V → Ic / mA · 白点 Q',x=>(12-x)/b,x=>Math.min(a/10,11.8/b)*Math.min(1,x/.2));point(V,I)}
else if(m===1){let s=x=>d*Math.sin(x);graph(0,4*w,-12,12,'相位 rad · 绿输入 mV / 橙输出增量 V',x=>s(x)/5,x=>Math.max(.2,12-b*a/10*Math.exp(s(x)/26))-V);msg+='绿线每格读数乘 5 得 mV。基极叠加电压，放大区指数外推后削顶，截止偏置不适用。'}
else{let ac=m===4;plot.innerHTML=`<svg viewBox="0 0 390 230" stroke="#8debd4" fill="none" stroke-width="2"><path d="M235 26v14l-8 6 16 9-16 9 16 9-8 6v46M235 96h96M45 139h${m===2?47: m===3?45:125}M115 139h55M235 186v24h-40M220 216h-10"/>${ac?'<path d="M170 139v18h-6v20h12v-20h-6M170 177v33h65M235 125v61"/><circle cx="235" cy="154" r="20"/>':'<path d="M170 111v57M170 126l65-1M170 152l65 34-14-1m14 1-7-12M135 139V74"/>'}${m===2?'<path d="M92 121v36M104 121v36M104 139h11"/>':m===4?'':'<circle cx="90" cy="139" r="3"/><circle cx="115" cy="139" r="3"/>'}<g fill="white" stroke="none" font-size="14"><text x="211" y="20">${ac?'交流地':'12 V'}</text><text x="252" y="64">${b} kΩ ↓</text><text x="245" y="115">${ac?'vo':f(V)+' V'}</text><text x="10" y="109">${['','','输入 → C','开路','vbe →'][m]}</text><text x="83" y="65">${ac?'':a+' μA ↓'}</text><text x="88" y="184">${ac?'rπ':'B'}</text><text x="260" y="160">${ac?'↓ gm vbe':'C → E'}</text></g></svg>`;out.textContent=msg+(ac?'仅放大区，中频，理想偏置电流源开路。':'');return}}
if(c===3){let u=Math.max(0,a-d),I=x=>e*(u*Math.min(u,x)-Math.min(x,u)**2/2);graph(0,6,0,Math.max(1,I(6)*1.1),'Vds / V → Id / mA',I);point(b,I(b));msg=`${!u?'截止':b<u?'线性区':'饱和区'} · ${f(I(b))} mA。长沟道 NMOS，忽略调制。`}
if(c===4){let g=m?1+b/d:-b/d,v=x=>clip(g*x,-10,10);graph(-4,4,-11,11,'输入 V → 输出 V',v);point(a,v(a));msg=`理想增益 ${f(g)}，输出 ${f(v(a))} V。±10 V 限幅，${Math.abs(g*a)>=10?'触及饱和，虚短失效':'线性区'}`}
if(c===5||c===6){let G=c===5?1:a/(1+a*b),F=c===5?1e6/(2*w*a*b):d*(1+a*b),db=x=>20*Math.log10(G*Math.min(1,1)/Math.hypot(1,(10**x/F)**(m?-1:1)));graph(-1,8,-110,65,'log₁₀(f / Hz) → 幅度 dB',db);point(Math.log10(F),db(Math.log10(F)));msg=`单极点 · 截止 ${f(F)} Hz，通带 ${f(G)} 倍。白点比通带低 3.01 dB。`}
if(c===7){let P=x=>x*x/(2*b),D=x=>24*x/(w*b)-P(x);graph(0,12,0,P(12),'峰值 V → 绿负载 / 橙两管总耗 W',P,D);point(a,P(a));msg=`±12 V 理想乙类。输出 ${f(P(a))} W，管耗 ${f(D(a))} W，效率 ${a?f(100*w*a/48)+'%':'未定义'}`}
plot.innerHTML=`<svg viewBox="0 0 410 226"><defs><clipPath id="cut"><rect x="35" y="28" width="351" height="160"/></clipPath></defs>${Array.from({length:5},(_,i)=>`<path stroke="#35516a" d="M36 ${30+i*39}h348M${36+i*87} 30v156"/><g fill="#c3dbe9" font-size="11"><text x="0" y="${34+i*39}">${f(ymax-i*(ymax-ymin)/4)}</text><text x="${26+i*87}" y="207">${+(lo+i*(hi-lo)/4).toFixed(2)}</text></g>`).join('')}<g clip-path="url(#cut)">${lines.map((fn,j)=>`<polyline stroke="${j?'#ffba73':'#5ae3c1'}" fill="none" stroke-width="2.6" points="${Array.from({length:501},(_,i)=>{let x=lo+(hi-lo)*i/500;return X(x)+','+Y(fn(x))}).join(' ')}"/>`).join('')}</g>${dot}</svg>`+axis;out.textContent=msg
}
