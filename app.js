
const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),join=a=>a.join(''),link=(h,x)=>`<a href="#${h}">${x}</a>`,button=(h,x)=>`<button onclick="location.hash='${h}'">${x}</button>`,nums={'CH10-KP4-02':[.707,'倍'],'CH07-KP3-05':[3,'kΩ'],'CH08-KP3-02':[.5,'mA'],'CH08-KP3-04':[34.4,'kΩ'],'CH09-KP2-10':[20,'dB']}
let S=JSON.parse(localStorage.ecNotes||'{}'),state=i=>S[Q[i][2]]?.s||'未做',answer=i=>S[Q[i][2]]?.a||''
// 保留原题与导读的索引空位，避免旧书签跳到其他题目。
const caseStart=Q.length
cases.forEach(([k,pg,title,hint,solution,qs,as,id],j)=>{
 const [cu]=B[k]
 Q.push([+cu[0],'PPT',id,'课件例题 · '+B[k][4],'第 '+pg+' 页',title,solution])
 review.push([k,solution])
 
})
// 按课件题号指定正文段落区间 [起点, 终点)，空区间表示插入。
const caseSlots={
 "PPT-2-006": [
  6,
  6
 ],
 "PPT-1-024": [
  4,
  6
 ],
 "PPT-1-032": [
  2,
  4
 ],
 "PPT-1-033": [
  4,
  6
 ],
 "PPT-1-037": [
  1,
  1
 ],
 "PPT-1-042": [
  6,
  8
 ],
 "PPT-2-024": [
  6,
  8
 ],
 "PPT-2-046": [
  4,
  4
 ],
 "PPT-2-047": [
  7,
  10
 ],
 "PPT-2-051": [
  13,
  13
 ],
 "PPT-2-058": [
  4,
  4
 ],
 "PPT-2-060": [
  5,
  6
 ],
 "PPT-2-073": [
  6,
  6
 ],
 "PPT-2-075": [
  6,
  8
 ],
 "PPT-2-084": [
  2,
  2
 ],
 "PPT-2-092": [
  5,
  8
 ],
 "PPT-2-097": [
  2,
  4
 ],
 "PPT-2-106": [
  5,
  9
 ],
 "PPT-2-111": [
  9,
  10
 ],
 "PPT-5-039": [
  3,
  5
 ],
 "PPT-5-058": [
  2,
  4
 ],
 "PPT-5-061": [
  4,
  6
 ],
 "PPT-6-003": [
  2,
  2
 ],
 "PPT-6-004": [
  2,
  3
 ],
 "PPT-6-009": [
  8,
  9
 ],
 "PPT-6-013": [
  7,
  7
 ],
 "PPT-6-018": [
  9,
  10
 ],
 "PPT-6-019": [
  10,
  10
 ],
 "PPT-6-020": [
  10,
  12
 ],
 "PPT-6-039": [
  6,
  6
 ],
 "PPT-6-040": [
  8,
  8
 ],
 "PPT-6-041": [
  9,
  9
 ],
 "PPT-6-059": [
  0,
  6
 ],
 "PPT-0-053": [
  0,
  1
 ],
 "PPT-0-054": [
  1,
  4
 ],
 "PPT-0-055": [
  4,
  6
 ],
 "PPT-0-056": [
  6,
  9
 ],
 "PPT-7-019": [
  2,
  7
 ],
 "PPT-7-063": [
  0,
  7
 ],
 "PPT-4-003": [
  3,
  3
 ],
 "PPT-4-012": [
  0,
  0
 ],
 "PPT-4-024": [
  5,
  7
 ],
 "PPT-4-025": [
  7,
  11
 ],
 "PPT-4-026": [
  11,
  14
 ],
 "PPT-4-027": [
  14,
  17
 ],
 "PPT-4-028": [
  17,
  21
 ],
 "PPT-4-029": [
  21,
  23
 ],
 "PPT-4-040": [
  6,
  6
 ],
 "PPT-4-041": [
  6,
  6
 ],
 "PPT-4-055": [
  8,
  8
 ],
 "PPT-4-086": [
  8,
  9
 ],
 "PPT-4-089": [
  4,
  6
 ],
 "PPT-4-093": [
  9,
  11
 ],
 "PPT-4-096": [
  11,
  11
 ],
 "PPT-4-103": [
  11,
  13
 ],
 "PPT-4-109": [
  13,
  15
 ],
 "PPT-4-117": [
  2,
  2
 ],
 "PPT-4-121": [
  4,
  7
 ],
 "PPT-3-004": [
  2,
  2
 ],
 "PPT-3-033": [
  9,
  13
 ],
 "PPT-3-034": [
  13,
  16
 ],
 "PPT-3-035": [
  16,
  20
 ]
}
const caseSizes={"a0-53.webp": [1440, 1080], "a0-54.webp": [1440, 1080], "a0-55.webp": [1440, 1080], "a0-56.webp": [1440, 1080], "a1-24.webp": [1440, 1080], "a1-37.webp": [1440, 1080], "a2-100.webp": [1440, 1080], "a2-107.webp": [1440, 1080], "a2-111.webp": [1440, 1030], "a2-24.webp": [1440, 1080], "a2-46.webp": [1440, 1080], "a2-47.webp": [1440, 1030], "a2-51.webp": [1440, 1080], "a2-73.webp": [1440, 1080], "a2-75.webp": [1440, 1080], "a2-84.webp": [1440, 1080], "a2-97.webp": [1440, 1080], "a2-98.webp": [1440, 1080], "a2-99.webp": [1440, 1080], "a4-103.webp": [1440, 1080], "a4-104.webp": [1440, 1080], "a4-105.webp": [1440, 1080], "a4-109.webp": [1440, 1080], "a4-110.webp": [1440, 1080], "a4-117.webp": [1440, 1080], "a4-12.webp": [1440, 1080], "a4-122.webp": [1440, 1080], "a4-123.webp": [1440, 1080], "a4-124.webp": [1440, 1080], "a4-24.webp": [1440, 1080], "a4-25.webp": [1440, 1080], "a4-26.webp": [1440, 1080], "a4-27.webp": [1440, 1080], "a4-28.webp": [1440, 1080], "a4-29.webp": [1440, 1080], "a4-3.webp": [1440, 1080], "a4-40.webp": [1440, 1080], "a4-41.webp": [1440, 1080], "a4-55.webp": [1440, 1080], "a4-56.webp": [1440, 1080], "a4-57.webp": [1440, 1080], "a4-58.webp": [1440, 1080], "a4-86.webp": [1440, 1080], "a4-87.webp": [1440, 1080], "a4-88.webp": [1440, 1080], "a4-89.webp": [1440, 1080], "a4-93.webp": [1440, 1080], "a4-94.webp": [1440, 1080], "a4-95.webp": [1440, 1080], "a4-96.webp": [1440, 1080], "a4-97.webp": [1440, 1080], "a4-98.webp": [1440, 1080], "a4-99.webp": [1440, 1080], "a5-39.webp": [1440, 1080], "a5-58.webp": [1440, 1080], "a5-61.webp": [1440, 1080], "a6-10.webp": [1440, 1080], "a6-13.webp": [1440, 1080], "a6-18.webp": [1440, 1080], "a6-19.webp": [1440, 1080], "a6-20.webp": [1440, 1080], "a6-3.webp": [1440, 1080], "a6-39.webp": [1440, 1080], "a6-4.webp": [1440, 1080], "a6-40.webp": [1440, 1080], "a6-41.webp": [1440, 1080], "a6-60.webp": [1440, 1080], "a6-61.webp": [1440, 1080], "a6-62.webp": [1440, 1080], "a6-63.webp": [1440, 1080], "a6-64.webp": [1440, 1080], "a6-65.webp": [1440, 1080], "a6-66.webp": [1440, 1080], "a6-67.webp": [1440, 1080], "a6-68.webp": [1440, 1080], "a6-69.webp": [1440, 1080], "a6-70.webp": [1440, 1080], "a6-72.webp": [1440, 1080], "a6-73.webp": [1440, 1080], "a6-74.webp": [1440, 1080], "a6-75.webp": [1440, 1080], "a6-76.webp": [1440, 1080], "a7-19.webp": [1440, 1080], "a7-20.webp": [1440, 1080], "a7-63.webp": [1440, 1080], "a7-64.webp": [1440, 1080], "a7-65.webp": [1440, 1080], "a7-66.webp": [1440, 1080], "a7-67.webp": [1440, 1080], "a7-68.webp": [1440, 1080], "PPT-0-053-0.webp": [1440, 253], "PPT-0-054-0.webp": [1440, 562], "PPT-0-055-0.webp": [1440, 613], "PPT-0-056-0.webp": [1440, 648], "PPT-1-024-0.webp": [1440, 864], "PPT-1-032-0.webp": [1440, 587], "PPT-1-033-0.webp": [1440, 573], "PPT-1-037-0.webp": [1440, 843], "PPT-1-042-0.webp": [1440, 512], "PPT-2-006-0.webp": [1440, 360], "PPT-2-024-0.webp": [1440, 591], "PPT-2-046-0.webp": [1440, 425], "PPT-2-047-0.webp": [1440, 882], "PPT-2-051-0.webp": [1440, 202], "PPT-2-051-1.webp": [497, 728], "PPT-2-058-0.webp": [1440, 958], "PPT-2-060-0.webp": [1440, 818], "PPT-2-073-0.webp": [1440, 581], "PPT-2-075-0.webp": [1440, 606], "PPT-2-084-0.webp": [444, 538], "PPT-2-092-0.webp": [1440, 836], "PPT-2-097-0.webp": [1440, 728], "PPT-2-097-1.webp": [1440, 105], "PPT-2-097-2.webp": [1440, 105], "PPT-2-097-3.webp": [1440, 137], "PPT-2-106-0.webp": [1440, 919], "PPT-2-111-0.webp": [1440, 311], "PPT-3-004-0.webp": [1440, 908], "PPT-3-033-0.webp": [1440, 990], "PPT-3-034-0.webp": [1440, 1030], "PPT-3-035-0.webp": [1440, 1023], "PPT-4-003-0.webp": [1440, 609], "PPT-4-012-0.webp": [1440, 587], "PPT-4-024-0.webp": [1440, 886], "PPT-4-025-0.webp": [1440, 904], "PPT-4-026-0.webp": [1440, 742], "PPT-4-027-0.webp": [1440, 811], "PPT-4-028-0.webp": [1440, 767], "PPT-4-029-0.webp": [1440, 811], "PPT-4-040-0.webp": [1440, 731], "PPT-4-041-0.webp": [1440, 738], "PPT-4-055-0.webp": [1109, 594], "PPT-4-055-1.webp": [1084, 580], "PPT-4-055-2.webp": [1199, 573], "PPT-4-055-3.webp": [1102, 566], "PPT-4-086-0.webp": [800, 670], "PPT-4-089-0.webp": [620, 548], "PPT-4-093-0.webp": [738, 584], "PPT-4-096-0.webp": [699, 566], "PPT-4-103-0.webp": [576, 455], "PPT-4-109-0.webp": [591, 526], "PPT-4-117-0.webp": [1440, 148], "PPT-4-121-0.webp": [1440, 930], "PPT-4-121-1.webp": [476, 268], "PPT-4-121-2.webp": [465, 357], "PPT-4-121-3.webp": [432, 177], "PPT-5-039-0.webp": [1440, 732], "PPT-5-058-0.webp": [1440, 595], "PPT-5-061-0.webp": [1440, 635], "PPT-6-003-0.webp": [1440, 911], "PPT-6-004-0.webp": [1440, 605], "PPT-6-009-0.webp": [1440, 919], "PPT-6-013-0.webp": [1440, 696], "PPT-6-018-0.webp": [1440, 544], "PPT-6-019-0.webp": [1440, 551], "PPT-6-020-0.webp": [1440, 674], "PPT-6-039-0.webp": [1440, 862], "PPT-6-040-0.webp": [724, 703], "PPT-6-041-0.webp": [1440, 566], "PPT-6-059-0.webp": [1440, 1034], "PPT-7-019-0.webp": [551, 314], "PPT-7-019-1.webp": [1134, 224], "PPT-7-063-0.webp": [1440, 638]}
function caseRoute(j){
 const [k,,,,,,,id]=cases[j],cu=B[k][0]
 return cu[0]+'/'+cu[1]+'/'+(k+1)+'/'+id
}
function reading(k,b){
 const parts=b.split('\n\n'),items=[]
 cases.forEach(([p,,,,,,,id],j)=>{
  if(p===k){const [start,end]=caseSlots[id];items.push({start,end,j,id})}
 })
 if(!items.length)return figures(b)
 // 结构对照先于判区题，共漏通式先于算例。
 if(k===10)parts[4]=''
 let html='',cursor=0
 for(const {start,end,j,id} of items.sort((a,b)=>a.start-b.start||a.end-b.end)){
  html+=figures(parts.slice(cursor,start).join('\n\n'))
  if(id==='PPT-5-061')html+=md(parts[start].split('**例 2.6.2')[0])
  const diagrams=parts.slice(start,end).filter(v=>v.startsWith('!['))
  html+=casePage(caseStart+j,true,diagrams.length?figures(diagrams.join('\n\n')):'')
  cursor=end
 }
 return html+figures(parts.slice(cursor).join('\n\n'))
}
function caseList(){
 let last=-1
 return '<h1>课件例题与讨论</h1><section><small>按讲义顺序排列 · '+cases.length+' 组 · 先演算，再展开原解与讲解</small>'+cases.map(([k,pg,title,,,,,id],j)=>{
 let i=caseStart+j,c=Q[i][0],head=last===c?'':'<h2>0'+c+'　'+titles[c]+'</h2>'
 last=c
 return head+'<p>'+link(caseRoute(j),title)+'　<small>'+id+' · 第 '+pg+' 页 · '+state(i)+'</small></p>'
 }).join('')+'</section>'
}
function caseImages(images,label){
 return images.map(([n,path])=>'<figure style="overflow:auto;margin:12px 0"><img style="aspect-ratio:'+caseSizes[path].join("/")+';max-height:none;cursor:zoom-in;display:block;margin:auto;width:100%;max-width:780px" loading="lazy" src="cases/'+path+'" alt="'+label+' · 第 '+n+' 页" onclick="this.style.maxWidth=this.classList.toggle(\'zoom\')?\'none\':\'780px\';this.style.width=this.classList.contains(\'zoom\')?\'auto\':\'100%\'"><figcaption>'+label+' · 第 '+n+' 页 · 点击放大</figcaption></figure>').join('')
}
function casePage(i,inline=false,diagrams=""){
 const j=i-caseStart,[k,pg,title,hint,solution,qs,as,id]=cases[j],file=B[k][1]
 const suffix=inline?i:''
 const back=inline?'':`${button('cases','‹ 课件例题')} ${related(k)} ${j?button('q/'+(i-1),'上一题'):''} ${j+1<cases.length?button('q/'+(i+1),'下一题'):''}
 `
 return `${back}<div class="box" style="scroll-margin-top:85px;margin:20px 0" id="${id}"><small>课件例题 · ${id} · ${L[file][0]} · 第 ${pg} 页</small><h2>${title}</h2>
 ${caseImages(qs,'原题')}
 ${[45,44].includes(k)&&id!=="PPT-4-055"?'<p>练习要求（补充） · 依图分析反馈网络、带载增益和端口电阻。</p>':''}
 <details><summary>提示 1 · 先读图</summary>${hint}
 <details><summary>提示 2 · 回顾方法</summary>${notes[B[k][0][0]][B[k][0][1]][4]}</details></details>
 ${key(i)?'输入选项字母':'写下答案或演算过程，提交后展开讲解自评'}
 <textarea id="ans${suffix}" rows=3 oninput="S['${id}']={a:this.value,s:state(${i})};save()">${esc(answer(i))}</textarea><button class=primary onclick="set(${i})">提交</button>${['待复习','已掌握','错题'].map(s=>`<button onclick="set(${i},'${s}')">${s}</button>`).join('')} <b id="result${suffix}">${state(i)}</b>
 <details><summary>参考答案与补充讲解</summary>${md(solution)}${diagrams}</details>
 ${as.length?'<details><summary>课件原解与分析（'+as.length+' 页）</summary>'+caseImages(as,'课件分析')+'</details>':'<small>本题提供自编参考解。</small>'}
 </div>`
}
const questionIds=Q.flatMap((_,i)=>i)
function save(){localStorage.ecNotes=JSON.stringify(S);let a=Q.filter((_,i)=>state(i)!=='未做').length;stat.innerHTML=`完成 ${a} / ${questionIds.length}<br><progress value="${a}" max="${questionIds.length}"></progress>`}
function md(s){let math=[];return marked.parse(s.replace(/~~/g,'').replace(/\$\$([\s\S]*?)\$\$|\$([^$]+?)\$/g,(_,d,t)=>{math.push(katex.renderToString((d||t).trim().replace('*{20}{c}','c'),{displayMode:!!d,throwOnError:false,strict:false}));return 'MATHZZ'+math.length+'ZZ'}).replaceAll('________','＿＿＿＿'),{breaks:true}).replace(/MATHZZ(\d+)ZZ/g,(_,i)=>`<span class=math>${math[i-1]}</span>`)}
function key(i){if(i>=caseStart)return Q[i][2]==="PPT-0-053"?"C":"";if(i===154)return '';let a=Q[i][6].replaceAll('~~','').trim().match(/^([A-F](?:[ \t]+[A-F])*)(?=[。.\n\s]|$)/);return a?a[1].replace(/\s/g,''):''}
function set(i,s){let suffix=$('ans'+i)?i:'';let a=$('ans'+suffix).value.trim(),id=Q[i][2],k=key(i),n=tests[i];if(!s){if(!a)return $('result'+suffix).textContent='请先填写答案或演算过程';s=k?(a.toUpperCase().replace(/[\s,，、]/g,'')===k?'已掌握':'错题'):n?(grade(i,a)?'已掌握':'错题'):'做过'}S[id]={a,s};save();$('result'+suffix).textContent=s+(s==='做过'?' · 请展开原解自评':'')}
function bank(c=0,bad=false){let last='';return join(Q.map(([j,n,id,h,t,b],i)=>{if(!bad&&i>=caseStart||c&&c!==j||bad&&!['待复习','错题'].includes(state(i)))return '';let title=last===j+h?'':`<h3>${titles[j]}　${h}</h3>`;last=j+h;return title+`<div style="border-top:1px solid #edf0f3;padding:9px 0">${link('q/'+i,id)}　<small>${state(i)}　${t}</small>　${esc(b.replace(/<.*?>|\$[^$]*\$/g,'…').slice(0,28))}</div>`}))||'暂无待复习的题。'}
function topic(i){let [c,,,h,,b]=Q[i],k=+(h.match(/\d+/)||[1])[0];return [0,/稳压|齐纳/.test(b)?2:k-1,k===1?0:1,k===3?1:0,/积分|微分|电容/.test(b)?2:1,/米勒|密勒/.test(b)?1:0,/稳定|相位|带宽/.test(b)?1:0,0,0][c]}
function question(i){if(i>=caseStart&&Q[i])return casePage(i);if(!Q[i])return bank(1);let pos=questionIds.indexOf(i);let [c,n,id,h,t,b,a]=Q[i],u=B[review[i][0]][0],r=notes[u[0]][u[1]],k=key(i),num=tests[i];return `${button('bank/'+c,'‹ 章题库')} ${related(review[i][0])} ${studyLink(studyIndex[i])} ${pos?button('q/'+questionIds[pos-1],'上一题'):''}${pos+1<questionIds.length&&questionIds[pos+1]<caseStart?button('q/'+questionIds[pos+1],'下一题'):''}<article><small>${h}　${t}</small><h2>${id}</h2>${md(b)}<hr><details><summary>提示 1 · 确认条件</summary>${r[3]}<details><summary>提示 2 · 列出关系</summary>${r[4]}</details></details>${k?`按题目顺序输入 ${k.length} 个选项字母<br>`:num?`按题序用逗号分隔，默认单位 ${num.map(x=>x[1]).join('，')}。可换单位，误差 ±1.5%。百分数可写 68% 或 0.68倍。`:'写下推导或答案，提交后对照原解自评'}<textarea id=ans rows=3 oninput="S['${id}']={a:this.value,s:state(${i})};save()">${esc(answer(i))}</textarea><button class=primary onclick="set(${i})">提交</button>${['待复习','已掌握','错题'].map(s=>`<button onclick="set(${i},'${s}')">${s}</button>`).join('')} <b id=result>${state(i)}</b>${checks(i)}<details><summary>课程参考答案与原解</summary>${md(a)}${extra[i]?"<div class=box><b>补充推导　</b>"+extra[i]+"</div>":""}<div class=box>复盘 · ${r[6]} ${r[7]}</div></details><small>bc0403 / EC2024 · <a href="${n}.md">${n}.md 原文</a> · <a href="EC2024-LICENSE.txt">MIT</a></small></article>`}
const formulas=['U=IR,\\quad P=UI,\\quad U_L=E_T\\frac{R_L}{R_T+R_L}','I=I_S(e^{U/V_T}-1),\\quad r_d\\simeq V_T/I_D','g_m=I_C/V_T,\\quad r_\\pi=\\beta/g_m,\\quad A_v=-g_m(R_C\\parallel R_L)','I_D=k(V_{GS}-V_{th})^2/2,\\quad g_m=2I_D/(V_{GS}-V_{th})','A_-=-R_f/R_i,\\quad A_+=1+R_f/R_g','f_c=(2\\pi RC)^{-1},\\quad C_{in}=C(1-A_v)','A_f=\\frac A{1+AF},\\quad T=AF','P_L=\\frac{M^2}{2R},\\quad \\eta=\\frac{\\pi M}{4E}','A_v=A_1A_2\\frac{R_2}{R_1+R_2}']
const refs=[[[2,6],[2,7]],[[1,25],[1,37],[1,31]],[[2,49],[2,67]],[[5,25],[5,55]],[[6,31],[0,19],[0,25]],[[7,25],[7,49]],[[4,37],[4,127]],[[3,19]],[[4,97]]];function page(c,u){let [i,l,h]=books[c],r=notes[c],v=r[u],[book,pg]=refs[c][u];return `<div class=tag>模拟电子技术　 /　 CHAPTER 0${c}</div><h1>${titles[c]}</h1>${join(r.map((x,k)=>button(c+'/'+k,(u===k?'● ':'')+x[0])))} ${button('bank/'+c,'习题 ↗')}${contents(c,u)}${lesson(c,u)}<section><details><summary>回顾与自测 · ${v[0]}</summary><div class=tag>${v[0]}</div><h2>${v[1]}</h2><p>${v[2]}</p><div class=box><b>适用条件　</b>${v[3]}</div><details open><summary>从电路到公式</summary>${v[4]}</details><div class="box ex"><b>算一遍　</b>${v[5]}</div><details><summary>自测　${v[6]}</summary>${v[7]}</details></details></section>${lab(c)}${simPanel(c)}${nextLesson(c,u)}<section><details><summary>课件出处</summary>${L[i][0]}　${l}–${h}<br>${ranges[c]}</details></section>${c?`<section><h2>配套练习</h2>${bank(c)}</section>`:''}`}
function search(s){if(!s)return route();let hit=t=>t.toLowerCase().includes(s.toLowerCase()),a=[];studyNotes.forEach(([,t,b],j)=>{if(hit(t+b))a.push(studyLink(j))});B.forEach(([cu,i,l,h,t,b],k)=>{if(hit(t+b))a.push(link(cu[0]+"/"+cu[1]+"/"+(k+1),"教材 · "+t))});notes.forEach((r,c)=>r.forEach((x,u)=>{if(hit(titles[c]+x.join('')))a.push(link(c+'/'+u,titles[c]+' · '+x[0]))}));Q.forEach((q,i)=>{if(hit(q.slice(1,6).join('')))a.push(link(i>=caseStart?caseRoute(i-caseStart):'q/'+i,q[2]+' '+(i>=caseStart?q[5]:q[3])))});main.innerHTML=`<section>找到 ${a.length} 项<hr>${a.join('<br>')}</section>`;scrollTo(0,0)}
function route(){let [h,u='0',j='0']=(location.hash.slice(1)||'0').split('/');u=+u;document.body.classList.remove('hide');$('find').value='';nav.innerHTML='<small>学习路径</small>'+join(titles.map((x,i)=>`<a class="${+h===i?'on':''}" href="#${i}">0${i}　${x}</a>`))+'<hr>'+link('cases','▤　课件例题索引')+link('bank','▦　综合题库')+link('bad','◎　错题回顾')+link('eq','∑　公式速查')+link('files','▤　出处与学习记录')
main.innerHTML=h==='cases'?caseList():h==='q'?question(u):h==='eq'?'<h1>公式速查</h1>'+join(formulas.map((x,c)=>`<section>${link(c,titles[c])}${md('$$'+x+'$$')}${c===1?md('$$V_D\\approx V_T\\ln\\frac{I_D}{I_S}$$')+link('1/0/5','反求压降 · 推导与例题')+md('正向导通、$I_D\\gg I_S$ 且 $n=1$。接近零偏须保留对数内的 1。'):''}<small>${notes[c][[1,0,1,0,1,0,0,0,0][c]][3]}</small></section>`)):h==='files'?`<h1>出处与学习记录</h1>${simPanel(8)}<section>${join(L.map(([f,r],i)=>f+' · '+r+' 页'+'<br>'))}<hr><button onclick="backup()">导出记录</button>合并导入 <input type=file onchange="restore(this.files[0])"><hr><a href="习题知识覆盖.csv">习题知识覆盖</a>　<a href="逐题复核.csv">逐题复核</a>　<a href="题库.csv">题库清单</a>　<a href="https://bc0403.github.io/EC2024/">课程网站</a>　<a href="https://github.com/bc0403/EC2024">GitHub</a>　<a href="EC2024-LICENSE.txt">MIT © 2022 bc0403</a></section>`:h==='bank'||h==='bad'?`<h1>${h==='bank'?'课后习题':'错题与待复习'}</h1>${join(titles.map((x,c)=>button('bank/'+c,c?x:'全部')))}<section>${bank(u,h==='bad')}</section>`:page(+h,u);if($('controls'))draw(+h);scrollTo(0,0);if(+j&&Number.isInteger(+h)){let m=location.hash.split('/')[3];(m&&(m.startsWith('PPT-')?$(m):$('pre'+m))||$('part'+j))?.scrollIntoView()}}
function backup(){let a=document.createElement('a');a.download='电路手记.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(S)]));a.click()}
async function restore(f){try{let obj=JSON.parse(await f.text());for(let q of Q.filter(Boolean)){let x=obj[q[2]];if(typeof x?.a==='string'&&['做过','未做','错题','待复习','已掌握'].includes(x.s))S[q[2]]=x}save();route()}catch{alert('记录格式错误')}}
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a?.hash&&a.hash===location.hash)route()});onhashchange=route;save();route()
