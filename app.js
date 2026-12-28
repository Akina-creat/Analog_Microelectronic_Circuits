
const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),join=a=>a.join(''),link=(h,x)=>`<a href="#${h}">${x}</a>`,button=(h,x)=>`<button onclick="location.hash='${h}'">${x}</button>`,nums={'CH10-KP4-02':[.707,'倍'],'CH07-KP3-05':[3,'kΩ'],'CH08-KP3-02':[.5,'mA'],'CH08-KP3-04':[34.4,'kΩ'],'CH09-KP2-10':[20,'dB']}
let S=JSON.parse(localStorage.ecNotes||'{}'),state=i=>S[Q[i][2]]?.s||'未做',answer=i=>S[Q[i][2]]?.a||''
// 保留原题与导读的索引空位，避免旧书签跳到其他题目。
const caseStart=Q.length
cases.forEach(([k,pg,title,hint,solution,qs,as,id],j)=>{
 const [cu]=B[k]
 Q.push([+cu[0],'PPT',id,'课件例题 · '+B[k][4],'第 '+pg+' 页',title,solution])
 review.push([k,solution])
 
})
function caseList(){
 let last=-1
 return '<h1>课件例题与讨论</h1><section><small>按讲义顺序排列 · '+cases.length+' 组 · 先演算，再展开原解与讲解</small>'+cases.map(([k,pg,title,,,,,id],j)=>{
 let i=caseStart+j,c=Q[i][0],head=last===c?'':'<h2>0'+c+'　'+titles[c]+'</h2>'
 last=c
 return head+'<p>'+link('q/'+i,title)+'　<small>'+id+' · 第 '+pg+' 页 · '+state(i)+'</small></p>'
 }).join('')+'</section>'
}
function caseImages(images,label){
 return images.map(([n,path])=>'<figure style="overflow:auto;margin:12px 0"><img style="cursor:zoom-in;display:block;margin:auto;width:100%;max-width:780px" loading="lazy" src="cases/'+path+'" alt="'+label+' · 第 '+n+' 页" onclick="this.style.maxWidth=this.classList.toggle(\'zoom\')?\'none\':\'780px\';this.style.width=this.classList.contains(\'zoom\')?\'auto\':\'100%\'"><figcaption>'+label+' · 第 '+n+' 页 · 点击放大</figcaption></figure>').join('')
}
function casePage(i){
 const j=i-caseStart,[k,pg,title,hint,solution,qs,as,id]=cases[j],file=B[k][1]
 return `${button('cases','‹ 课件例题')} ${related(k)} ${j?button('q/'+(i-1),'上一题'):''} ${j+1<cases.length?button('q/'+(i+1),'下一题'):''}
 <article><small>${id} · ${L[file][0]} · 第 ${pg} 页</small><h2>${title}</h2>
 ${caseImages(qs,'原题')}
 ${[45,44].includes(k)&&id!=="PPT-4-055"?'<p>练习要求（补充） · 依图分析反馈网络、带载增益和端口电阻。</p>':''}
 <details><summary>提示 1 · 先读图</summary>${hint}
 <details><summary>提示 2 · 回顾方法</summary>${notes[B[k][0][0]][B[k][0][1]][4]}</details></details>
 ${key(i)?'输入选项字母':'写下答案或演算过程，提交后展开讲解自评'}
 <textarea id=ans rows=3 oninput="S['${id}']={a:this.value,s:state(${i})};save()">${esc(answer(i))}</textarea><button class=primary onclick="set(${i})">提交</button>${['待复习','已掌握','错题'].map(s=>`<button onclick="set(${i},'${s}')">${s}</button>`).join('')} <b id=result>${state(i)}</b>
 <details><summary>参考答案与补充讲解</summary>${md(solution)}</details>
 ${as.length?'<details><summary>课件原解与分析（'+as.length+' 页）</summary>'+caseImages(as,'课件分析')+'</details>':'<small>本题提供自编参考解。</small>'}
 </article>`
}
const questionIds=Q.flatMap((_,i)=>i)
function save(){localStorage.ecNotes=JSON.stringify(S);let a=Q.filter((_,i)=>state(i)!=='未做').length;stat.innerHTML=`完成 ${a} / ${questionIds.length}<br><progress value="${a}" max="${questionIds.length}"></progress>`}
function md(s){let math=[];return marked.parse(s.replace(/~~/g,'').replace(/\$\$([\s\S]*?)\$\$|\$([^$]+?)\$/g,(_,d,t)=>{math.push(katex.renderToString((d||t).trim().replace('*{20}{c}','c'),{displayMode:!!d,throwOnError:false,strict:false}));return 'MATHZZ'+math.length+'ZZ'}).replaceAll('________','＿＿＿＿'),{breaks:true}).replace(/MATHZZ(\d+)ZZ/g,(_,i)=>`<span class=math>${math[i-1]}</span>`)}
function key(i){if(i>=caseStart)return Q[i][2]==="PPT-0-053"?"C":"";if(i===154)return '';let a=Q[i][6].replaceAll('~~','').trim().match(/^([A-F](?:[ \t]+[A-F])*)(?=[。.\n\s]|$)/);return a?a[1].replace(/\s/g,''):''}
function set(i,s){let a=$('ans').value.trim(),id=Q[i][2],k=key(i),n=tests[i];if(!s){if(!a)return $('result').textContent='请先填写答案或演算过程';s=k?(a.toUpperCase().replace(/[\s,，、]/g,'')===k?'已掌握':'错题'):n?(grade(i,a)?'已掌握':'错题'):'做过'}S[id]={a,s};save();$('result').textContent=s+(s==='做过'?' · 请展开原解自评':'')}
function bank(c=0,bad=false){let last='';return join(Q.map(([j,n,id,h,t,b],i)=>{if(c&&c!==j||bad&&!['待复习','错题'].includes(state(i)))return '';let title=last===j+h?'':`<h3>${titles[j]}　${h}</h3>`;last=j+h;return title+`<div style="border-top:1px solid #edf0f3;padding:9px 0">${link('q/'+i,id)}　<small>${state(i)}　${t}</small>　${esc(b.replace(/<.*?>|\$[^$]*\$/g,'…').slice(0,28))}</div>`}))||'暂无待复习的题。'}
function topic(i){let [c,,,h,,b]=Q[i],k=+(h.match(/\d+/)||[1])[0];return [0,/稳压|齐纳/.test(b)?2:k-1,k===1?0:1,k===3?1:0,/积分|微分|电容/.test(b)?2:1,/米勒|密勒/.test(b)?1:0,/稳定|相位|带宽/.test(b)?1:0,0,0][c]}
function question(i){if(i>=caseStart&&Q[i])return casePage(i);if(!Q[i])return bank(1);let pos=questionIds.indexOf(i);let [c,n,id,h,t,b,a]=Q[i],u=B[review[i][0]][0],r=notes[u[0]][u[1]],k=key(i),num=tests[i];return `${button('bank/'+c,'‹ 章题库')} ${related(review[i][0])} ${studyLink(studyIndex[i])} ${pos?button('q/'+questionIds[pos-1],'上一题'):''}${pos+1<questionIds.length&&questionIds[pos+1]<caseStart?button('q/'+questionIds[pos+1],'下一题'):''}<article><small>${h}　${t}</small><h2>${id}</h2>${md(b)}<hr><details><summary>提示 1 · 确认条件</summary>${r[3]}<details><summary>提示 2 · 列出关系</summary>${r[4]}</details></details>${k?`按题目顺序输入 ${k.length} 个选项字母<br>`:num?`按题序用逗号分隔，默认单位 ${num.map(x=>x[1]).join('，')}。可换单位，误差 ±1.5%。百分数可写 68% 或 0.68倍。`:'写下推导或答案，提交后对照原解自评'}<textarea id=ans rows=3 oninput="S['${id}']={a:this.value,s:state(${i})};save()">${esc(answer(i))}</textarea><button class=primary onclick="set(${i})">提交</button>${['待复习','已掌握','错题'].map(s=>`<button onclick="set(${i},'${s}')">${s}</button>`).join('')} <b id=result>${state(i)}</b>${checks(i)}<details><summary>课程参考答案与原解</summary>${md(a)}${extra[i]?"<div class=box><b>补充推导　</b>"+extra[i]+"</div>":""}<div class=box>复盘 · ${r[6]} ${r[7]}</div></details><small>bc0403 / EC2024 · <a href="${n}.md">${n}.md 原文</a> · <a href="EC2024-LICENSE.txt">MIT</a></small></article>`}
const formulas=['U=IR,\\quad P=UI,\\quad U_L=E_T\\frac{R_L}{R_T+R_L}','I=I_S(e^{U/V_T}-1),\\quad r_d\\simeq V_T/I_D','g_m=I_C/V_T,\\quad r_\\pi=\\beta/g_m,\\quad A_v=-g_m(R_C\\parallel R_L)','I_D=k(V_{GS}-V_{th})^2/2,\\quad g_m=2I_D/(V_{GS}-V_{th})','A_-=-R_f/R_i,\\quad A_+=1+R_f/R_g','f_c=(2\\pi RC)^{-1},\\quad C_{in}=C(1-A_v)','A_f=\\frac A{1+AF},\\quad T=AF','P_L=\\frac{M^2}{2R},\\quad \\eta=\\frac{\\pi M}{4E}','A_v=A_1A_2\\frac{R_2}{R_1+R_2}']
const refs=[[[2,6],[2,7]],[[1,25],[1,37],[1,31]],[[2,49],[2,67]],[[5,25],[5,55]],[[6,31],[0,19],[0,25]],[[7,25],[7,49]],[[4,37],[4,127]],[[3,19]],[[4,97]]];function page(c,u){let [i,l,h]=books[c],r=notes[c],v=r[u],[book,pg]=refs[c][u];return `<div class=tag>模拟电子技术　 /　 CHAPTER 0${c}</div><h1>${titles[c]}</h1>${join(r.map((x,k)=>button(c+'/'+k,(u===k?'● ':'')+x[0])))} ${button('bank/'+c,'习题 ↗')}${contents(c,u)}${lesson(c,u)}<section><details><summary>回顾与自测 · ${v[0]}</summary><div class=tag>${v[0]}</div><h2>${v[1]}</h2><p>${v[2]}</p><div class=box><b>适用条件　</b>${v[3]}</div><details open><summary>从电路到公式</summary>${v[4]}</details><div class="box ex"><b>算一遍　</b>${v[5]}</div><details><summary>自测　${v[6]}</summary>${v[7]}</details></details></section>${lab(c)}${simPanel(c)}${nextLesson(c,u)}<section><details><summary>课件出处</summary>${L[i][0]}　${l}–${h}<br>${ranges[c]}</details></section>${c?`<section><h2>配套练习</h2>${bank(c)}</section>`:''}`}
function search(s){if(!s)return route();let hit=t=>t.toLowerCase().includes(s.toLowerCase()),a=[];studyNotes.forEach(([,t,b],j)=>{if(hit(t+b))a.push(studyLink(j))});B.forEach(([cu,i,l,h,t,b],k)=>{if(hit(t+b))a.push(link(cu[0]+"/"+cu[1]+"/"+(k+1),"教材 · "+t))});notes.forEach((r,c)=>r.forEach((x,u)=>{if(hit(titles[c]+x.join('')))a.push(link(c+'/'+u,titles[c]+' · '+x[0]))}));Q.forEach((q,i)=>{if(hit(q.slice(1,6).join('')))a.push(link('q/'+i,q[2]+' '+(i>=caseStart?q[5]:q[3])))});main.innerHTML=`<section>找到 ${a.length} 项<hr>${a.join('<br>')}</section>`;scrollTo(0,0)}
function route(){let [h,u='0',j='0']=(location.hash.slice(1)||'0').split('/');u=+u;document.body.classList.remove('hide');$('find').value='';nav.innerHTML='<small>学习路径</small>'+join(titles.map((x,i)=>`<a class="${+h===i?'on':''}" href="#${i}">0${i}　${x}</a>`))+'<hr>'+link('cases','▤　课件例题')+link('bank','▦　综合题库')+link('bad','◎　错题回顾')+link('eq','∑　公式速查')+link('files','▤　出处与学习记录')
main.innerHTML=h==='cases'?caseList():h==='q'?question(u):h==='eq'?'<h1>公式速查</h1>'+join(formulas.map((x,c)=>`<section>${link(c,titles[c])}${md('$$'+x+'$$')}${c===1?md('$$V_D\\approx V_T\\ln\\frac{I_D}{I_S}$$')+link('1/0/5','反求压降 · 推导与例题')+md('正向导通、$I_D\\gg I_S$ 且 $n=1$。接近零偏须保留对数内的 1。'):''}<small>${notes[c][[1,0,1,0,1,0,0,0,0][c]][3]}</small></section>`)):h==='files'?`<h1>出处与学习记录</h1>${simPanel(8)}<section>${join(L.map(([f,r],i)=>f+' · '+r+' 页'+'<br>'))}<hr><button onclick="backup()">导出记录</button>合并导入 <input type=file onchange="restore(this.files[0])"><hr><a href="习题知识覆盖.csv">习题知识覆盖</a>　<a href="逐题复核.csv">逐题复核</a>　<a href="题库.csv">题库清单</a>　<a href="https://bc0403.github.io/EC2024/">课程网站</a>　<a href="https://github.com/bc0403/EC2024">GitHub</a>　<a href="EC2024-LICENSE.txt">MIT © 2022 bc0403</a></section>`:h==='bank'||h==='bad'?`<h1>${h==='bank'?'综合题库':'错题与待复习'}</h1>${join(titles.map((x,c)=>button('bank/'+c,c?x:'全部')))}<section>${bank(u,h==='bad')}</section>`:page(+h,u);if($('controls'))draw(+h);scrollTo(0,0);if(+j&&Number.isInteger(+h)){let m=location.hash.split('/')[3];(m&&$('pre'+m)||$('part'+j))?.scrollIntoView()}}
function backup(){let a=document.createElement('a');a.download='电路手记.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(S)]));a.click()}
async function restore(f){try{let obj=JSON.parse(await f.text());for(let q of Q.filter(Boolean)){let x=obj[q[2]];if(typeof x?.a==='string'&&['做过','未做','错题','待复习','已掌握'].includes(x.s))S[q[2]]=x}save();route()}catch{alert('记录格式错误')}}
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a?.hash&&a.hash===location.hash)route()});onhashchange=route;save();route()
