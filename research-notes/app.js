'use strict';
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const I = {
 expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 collapse:'<path d="M3 8h5V3m8 0v5h5M8 21v-5H3m13 5v-5h5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M6 11v1a6 6 0 0 0 12 0v-1M12 18v4m-4 0h8"/>',
 play:'<path d="m8 5 11 7-11 7z" fill="currentColor" stroke-width="1"/>', pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-32 12 12)"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
 home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.4" ry="9"/><path d="M3 12h18"/>',book:'<path d="M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zm9 1v15"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m0-16a3.5 3.5 0 0 1 0 7m3 3a6 6 0 0 1 3 5"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0z"/><circle cx="12" cy="10" r="2.3"/>',vpn:'<path d="m12 2 8 3v6c0 6-8 11-8 11S4 17 4 11V5z"/><path d="m9 11 2 2 4-4"/>',
 building:'<path d="m2 8 10-5 10 5m-19 1h18M5 18V9m5 9V9m5 9V9m4 9V9M2 21h20"/>',link:'<path d="M13 3h8v8m0-8-11 11m6-1v7H4V8h7"/>',zoom:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',edit:'<path d="m4 16 12-12 4 4L8 20l-5 1zm9-9 4 4"/>',file:'<path d="M5 2h9l5 5v15H5zm8 0v6h6M8 13h8m-8 4h6"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
function icon(name){return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(I[name]||'')+'</svg>'}
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function ext(url,label,cl='article-link'){return '<a class="'+cl+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+icon('link')+'</a>'}
function chip(act,val,label,current){return '<button class="chip" data-act="'+act+'" data-val="'+esc(val)+'" aria-pressed="'+(String(val)===String(current))+'">'+esc(label)+'</button>'}
function picture(src,alt){return '<button class="case-img" data-act="image" data-src="'+esc(src)+'" data-label="'+esc(alt)+'"><img src="'+esc(src)+'" alt="'+esc(alt)+'，点击放大"></button>'}
const chapters=[
 {id:'plan',title:'大学规划',short:'选一个方向，安排这一学期',note:'从想尝试的方向出发，决定本周先做哪一件事。',spot:'plan',tone:'lemon',wash:'#faf0bf'},
 {id:'campus',title:'打破信息差',short:'去哪里找校内机会',note:'从校区主页找到原通知、附件和截止时间。',spot:'discover',tone:'mint',wash:'#d6f0e4'},
 {id:'question',title:'从兴趣到选题',short:'把兴趣变成一个好问题',note:'跟着一篇关键矿产报告，把大话题缩小到手头的材料。',spot:'focus',tone:'lilac',wash:'#e5dafa'},
 {id:'team',title:'找项目与队友',short:'带着第一份作品进团队',note:'看清项目要做什么，再挑一份能说明你会做的作品。',spot:'team',tone:'blue',wash:'#dceafb'},
 {id:'papers',title:'写好结课论文',short:'翻阅三篇课程论文原文',note:'打开原版 PDF，翻看正文、图表和注释。',spot:'write',tone:'peach',wash:'#ffe4cd'}
];
const portals=window.PORTALS, papers=window.PAPERS;
const portalIcons=['globe','book','people','pin','building','vpn'];
const state={page:'home',pathway:0,portal:'campus',step:0,project:0,role:0,paper:'korea'};
const draftNames={question:'我的研究问题',action:'我这周先做什么'};
let lastFocus=null;
function readDraft(key){try{return localStorage.getItem('wh-research-'+key)||''}catch(e){return ''}}
function persistDraft(key,value){try{localStorage.setItem('wh-research-'+key,value);return true}catch(e){return false}}
function renderMap(){ $('#chapter-grid').innerHTML=chapters.map((c,i)=>'<a class="chapter-card" href="#'+c.id+'" data-tone="'+c.tone+'"><span class="card-num">0'+(i+1)+'</span><img src="media/spot-'+c.spot+'.webp" alt=""><div class="card-body"><h3>'+c.title+'</h3><p>'+c.short+'</p></div><span class="card-next">'+icon('next')+'</span></a>').join('') }
function header(c,i){return '<div class="chapter-top" style="--wash:'+c.wash+'"><div><div class="eyeline"><span></span>CHAPTER 0'+(i+1)+'</div><h1>'+c.title+'</h1><p>'+c.note+'</p></div><img src="media/spot-'+c.spot+'.webp" alt=""></div>'}
function setRoute(){
 const target=location.hash.slice(1),slug=({resume:'team',formats:'papers'})[target]||target,idx=chapters.findIndex(c=>c.id===slug),isHome=idx<0;
 state.page=isHome?'home':slug;$('#home-view').hidden=!isHome;$('#lesson-view').hidden=isHome;
 $$('#nav a').forEach(a=>{if(a.hash==='#'+state.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 if($('#viewer').open)$('#viewer').close();
 if(isHome){document.title='科研手记 · 大一怎么开始做科研？';if(slug==='map')requestAnimationFrame(()=>$('#map').scrollIntoView({block:'start'}));else window.scrollTo({top:0,behavior:'instant'});return}
 const c=chapters[idx];document.title=c.title+' · 科研手记';$('#crumb').textContent=c.title;
 $('#progress').innerHTML=chapters.map((v,i)=>'<a class="progress-bar '+(i===idx?'on':'')+'" href="#'+v.id+'" aria-label="第 '+(i+1)+' 章 '+v.title+'"></a>').join('');
 const pages=[planningPage,campusPage,questionPage,teamPage,paperPage];
 $('#lesson').innerHTML=header(c,idx)+pages[idx]();
 $('#prev').href=idx?'#'+chapters[idx-1].id:'#home';$('#prev').innerHTML=icon('back')+(idx?'上一章':'回到首页');
 $('#next').href=idx===chapters.length-1?'#map':'#'+chapters[idx+1].id;$('#next').innerHTML=idx===chapters.length-1?icon('grid')+'回到探索地图':'下一章'+icon('next');
 $('#page-count').textContent='0'+(idx+1)+' / 0'+chapters.length;window.scrollTo({top:0,behavior:'instant'});
 $('#lesson').classList.remove('route-enter');void $('#lesson').offsetWidth;$('#lesson').classList.add('route-enter');
 if(target==='resume'||target==='formats')requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({block:'start',behavior:'instant'}));
}
function campusPage(){return '<div class="portal-layout"><div class="portal-rail" aria-label="学校站点">'+portals.map((p,i)=>'<button data-act="portal" data-val="'+p.id+'" aria-pressed="'+(state.portal===p.id)+'">'+icon(portalIcons[i])+esc(p.name)+'</button>').join('')+'</div><div id="portal-detail" class="portal-window">'+portalDetail()+'</div></div><div class="campus-resources"><strong>继续找资料</strong>'+ext('https://iis.wh.sdu.edu.cn/','国际问题研究院')+ext('https://library.sdu.edu.cn/','山东大学图书馆')+'</div>'}
function portalDetail(){
 const p=portals.find(x=>x.id===state.portal);
 let note='';
 if(p.id==='campus')note='<div class="campus-resources"><strong>跟着主页菜单走</strong>'+[['edu','教育教学 · 本科生教育'],['youth','学团工作 · 青年在线'],['snea','教学院部 · 东北亚学院']].map(([id,l])=>'<button class="mini-link" data-act="portal" data-val="'+id+'">'+l+'</button>').join('')+'</div>';
 if(p.access==='campus')note='<div class="lab-note">校外访问这个站点，先登录学校 VPN。 <button class="article-link" data-act="portal" data-val="atrust">'+icon('vpn')+'查看 aTrust 安装与登录</button></div>';
 return '<div class="browser-chrome" aria-hidden="true"><i class="traffic"></i><i class="traffic"></i><i class="traffic"></i><span class="address">'+esc(p.host)+'</span>'+icon('globe')+'</div><div class="portal-content"><div class="portal-title"><div><div class="clue">'+esc(p.category)+'</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.description)+'</p></div>'+ext(p.url,p.id==='atrust'?'打开下载页':'打开官网','btn light')+'</div><div class="portal-demo"><button class="preview-frame" data-act="image" data-src="'+esc(p.preview)+'" data-label="'+esc(p.previewCaption)+'"><img src="'+esc(p.preview)+'" alt="'+esc(p.previewCaption)+'"><small>'+esc(p.previewCaption)+icon('zoom')+'</small></button><div class="guide-box"><h3>跟着走一遍</h3><ol>'+p.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div></div><div class="mini-links">'+p.links.map(l=>ext(l.url,l.label,'mini-link')).join('')+'</div>'+note+'</div>';
}
const stages=[
 ['先选话题','关键矿产为什么值得研究？','电池用锂、芯片用镓。“关键”指什么？从一种用途出发，查它来自哪里。'],
 ['限定对象','美国在 2025 年怎样保障关键矿产供应？','圈出一个国家和一个年份。把国内贷款、采购担保与海外合作协议分开整理。'],
 ['找到材料','洛比托走廊为非洲铜矿提供了怎样的出口路线？','跟一条走廊。把矿产产地、运输线路和大西洋港口标在同一张图上，再去查项目文件。'],
 ['写成问题','这条走廊如何改变铜矿的出海选择？','课堂选题示范：比较既有路线与规划路线，列出各自连接的产地和港口，再用通行记录检验变化。']
];
function stageText(){const d=stages[state.step];return '<div class="clue">选题练习 · '+(state.step+1)+' / 4</div><div class="feature-quote">'+d[1]+'</div><p>'+d[2]+'</p>'}
function draft(key,label,ph){return '<div class="workpad"><div class="inline-title">'+icon('edit')+'<h3>'+draftNames[key]+'</h3></div><label for="draft-'+key+'">'+label+'</label><textarea id="draft-'+key+'" data-draft="'+key+'" placeholder="'+esc(ph)+'">'+esc(readDraft(key))+'</textarea><div class="action-row"><span class="caption" id="draft-msg-'+key+'">'+(readDraft(key)?'已在此浏览器保存':'可在这里写下自己的想法')+'</span><button class="mini-link" data-act="download" data-val="'+key+'">'+icon('download')+'导出我的笔记</button></div></div>'}
function questionPage(){return '<div class="split asym"><section class="pane"><h2>把题目缩小到能查证</h2><div id="stage-copy" aria-live="polite">'+stageText()+'</div><label class="slider-label" for="question-range"><span>拖动查看选题过程</span><strong id="range-count">'+(state.step+1)+' / 4</strong></label><input type="range" id="question-range" class="range" min="0" max="3" step="1" value="'+state.step+'" aria-valuetext="'+stages[state.step][0]+'"><div class="stage-buttons">'+stages.map((s,i)=>'<button data-act="stage" data-val="'+i+'" class="'+(i===state.step?'active':'')+'" aria-pressed="'+(i===state.step)+'">'+s[0]+'</button>').join('')+'</div></section><section class="pane"><div class="clue">报告阅读 · 山东大学国际观察</div><h3>美国 2025 年关键矿产战略的全球布局与博弈</h3>'+picture('media/minerals.webp','PPT 中的《东北亚观察》报告原图')+ext('https://mp.weixin.qq.com/s/j3Bum43fT2_HqOLTqcYYyg','阅读报告原文')+'</section></div>'+draft('question','试着填进一个对象、一段时间，以及你能找到的第一份材料。','我想研究……，我准备先查……。')}
function setStep(i){state.step=i;$('#stage-copy').innerHTML=stageText();$('#question-range').value=i;$('#question-range').setAttribute('aria-valuetext',stages[i][0]);$('#range-count').textContent=(i+1)+' / 4';$$('[data-act=stage]').forEach(b=>{const active=+b.dataset.val===i;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)})}
const projects=[
 {name:'跟导师做科研',title:'本科生科研助理（URAP）',steps:[['找岗位','读学院招募，选一个你愿意持续了解的导师课题。'],['试做一页','读一篇相关论文，整理研究问题、材料和方法。'],['交流分工','把笔记发给导师，说明每周能投入的时间，确认第一项任务。']]},
 {name:'自己组队立项',title:'大学生科研训练计划（SRTP）',steps:[['读申报表','找到原通知，圈出研究问题、研究方法和结项成果。'],['做小样本','先试访一人或整理一张数据表，再据此修改选题。'],['联系导师','带着一页选题和一页试做材料，约老师讨论可行性。']]},
 {name:'参加政策研究',title:'国际问题研究院项目组',steps:[['读一篇报告','从一篇感兴趣的区域国别报告入手，理出它的结构。'],['追一份原文','沿参考来源找到政策文件，记下发布机构、日期与原句。'],['带材料联系','根据研究方向和招募安排，提交一页资料梳理与自己的问题。']]}
];
const roles=[
 ['PPT 美工','把技术内容变成图表，排答辩页和海报。','一份课程汇报，圈出自己画的图表或排的两页。'],
 ['文案','查资料，梳理申报依据，写申报书和答辩稿。','一段自己写的调研摘要，附资料出处或修改前后对照。'],
 ['技术','阅读低空方向论文，讨论其中的技术与应用场景。','一页相关论文笔记，写明技术用途、使用条件和一个应用问题。']
];
function projectView(){const r=projects[state.project];return '<h3>'+r.title+'</h3><div class="route-box">'+r.steps.map((a,i)=>'<div><span>0'+(i+1)+'</span><h3>'+a[0]+'</h3><p>'+a[1]+'</p></div>').join('')+'</div>'}
function roleView(){const r=roles[state.role];return '<dl class="info-row"><div><dt>要做什么</dt><dd>'+r[1]+'</dd></div><div><dt>可以附上</dt><dd>'+r[2]+'</dd></div></dl><p class="caption">邮件主题示例：'+r[0]+'组－2026 级政经班－姓名</p>'}
const contestRows=[
 ['“大挑” · 挑战杯课外学术科技作品竞赛','做过一项社会调查','围绕问题写调查报告，附问卷、访谈或数据表。'],
 ['“小挑” · 挑战杯创业计划竞赛','有一项服务或产品方案','写清服务对象、实施过程和反馈，整理计划书与路演材料。'],
 ['中国国际大学生创新大赛','做过试用或服务试点','展示作品、试用记录、用户反馈和项目计划。'],
 ['全国大学生数学建模竞赛','喜欢数学、编程或数据分析','组队围绕给定问题建模、求解，把结果写成论文。']
];
const resumeShots = [
 {file:'resume-first', title:'简历首页', alt:'郭资融投文案组的简历，列有岗位相关能力与项目经历'},
 {file:'resume-continued', title:'简历续页', alt:'简历中的竞赛经历、实践经历和备注'},
 {file:'work-samples', title:'随简历发送的作品', alt:'邮件中的六个附件，包括个人简历、项目材料、PPT 节选、海报、文章节选和宣讲图片'},
 {file:'applications', title:'招募邮箱里的邮件主题', alt:'同一批投递邮件的收件箱，主题中可以看到岗位、年级和专业'}
];
function resumeImage(shot){return 'media/resume/'+shot.file+'.webp'}
function resumeGallery(){
 const cards=resumeShots.map((shot,i)=>'<button class="resume-card" data-act="resume-open" data-val="'+i+'" aria-label="放大'+shot.title+'"><span class="resume-thumb"><img loading="lazy" src="'+resumeImage(shot)+'" alt="'+shot.alt+'"></span><span class="resume-label">'+shot.title+icon('zoom')+'</span></button>').join('');
 return '<section id="resume" aria-labelledby="resume-heading" class="pane section-gap"><h2 id="resume-heading">简历与投递截图</h2><p class="resume-intro">前两张是我投文案组时用的简历。再看同一封邮件附了哪些作品，以及队长在收件箱里先看到什么。</p><div class="resume-grid">'+cards+'</div></section>';
}
function showResume(index){
 const shot=resumeShots[index];
 if(!shot)return;
 const title=shot.title+'（'+(index+1)+' / '+resumeShots.length+'）';
 if(!$('#viewer').open){
  openViewer(title,'简历与投递截图','<div class="resume-tools"><button class="mini-link" type="button" data-act="resume-prev">上一张</button><button class="mini-link" type="button" data-act="resume-next">下一张</button><button class="mini-link" type="button" aria-pressed="false" data-act="resume-zoom">原始大小</button></div><div class="resume-stage" tabindex="0" aria-label="截图查看区"><img alt=""></div>');
 }
 $('#dlg-title').textContent=title;
 const stage=$('.resume-stage'), img=$('img',stage);
 stage.dataset.index=index;
 stage.classList.remove('enlarged');
 stage.scrollTo(0,0);
 img.src=resumeImage(shot);
 img.alt=shot.alt;
 const zoom=$('[data-act="resume-zoom"]');
 zoom.setAttribute('aria-pressed','false');
 zoom.textContent='原始大小';
 $('[data-act="resume-prev"]').disabled=index===0;
 $('[data-act="resume-next"]').disabled=index===resumeShots.length-1;
}
function teamPage(){return '<section class="pane"><h2>先选自己想做的事</h2><div class="tabs section-gap">'+projects.map((p,i)=>chip('project',i,p.name,state.project)).join('')+'</div><div id="project-detail">'+projectView()+'</div></section><div class="split section-gap"><section class="pane"><div class="clue">拆一张招募海报</div><h2>简历后面附什么？</h2><div class="role-layout"><button class="poster" data-act="image" data-src="media/recruit.webp" data-label="芯连智造 · 项目招募海报"><img src="media/recruit.webp" alt="芯连智造原招募海报"><span>点击放大海报</span></button><div><div class="switches">'+roles.map((r,i)=>chip('role',i,r[0],state.role)).join('')+'</div><div id="role-detail">'+roleView()+'</div><a class="mini-link section-gap" href="#resume">看简历与投递截图</a></div></div></section><section class="pane"><div class="clue">找导师和队友</div><h2>用两页材料约一次讨论</h2><ol class="loose-list"><li>第一页面向老师。写清选题，贴一段政策原文，标出自己拿不准的地方。</li><li>第二页面向队友。带一份问卷草稿，一人试问、一人记下对方听不懂的词。</li><li>例：产业政策提到了人工智能，问卷要怎样问，才能知道居民实际用过哪项服务？</li></ol><div class="section-gap">'+ext('https://snea.wh.sdu.edu.cn/szdw/gjzzyjjx.htm','查看学院教师介绍')+'</div></section></div>'+resumeGallery()+'<details class="fold"><summary>手头的作品适合投哪类比赛？</summary><div class="table-wrap"><table><thead><tr><th>赛项</th><th>手头材料</th><th>下一步</th></tr></thead><tbody>'+contestRows.map(row=>'<tr>'+row.map(a=>'<td>'+a+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><div class="action-row" style="margin-bottom:14px"><button class="mini-link" data-act="image" data-src="media/contest.webp" data-label="PPT 附图 · 创新创业类比赛流程">'+icon('zoom')+'查看备赛流程原图</button>'+ext('https://www.sps.sdu.edu.cn/info/1116/17724.htm','查看往届“小挑”校赛通知')+'</div></details>'}
function selectedPaper(){return papers.find(p=>p.id===state.paper)}
function paperDetail() {
 const p=selectedPaper();
 return '<div class="document-info"><div><div class="clue">'+esc(p.course)+' · 郭资融</div><h2 class="source-title" lang="'+p.lang+'">'+esc(p.title)+'</h2>'+
   (p.subtitle?'<p class="source-subtitle" lang="'+p.lang+'">'+esc(p.subtitle)+'</p>':'')+'</div><div class="action-row">'+
   ext(p.file,'打开 PDF 原文','btn dark')+'<a class="btn light" href="'+p.file+'" download>'+icon('download')+'下载 PDF</a></div></div>'+
   '<iframe class="original-reader" src="pdf-reader.html?paper='+p.id+'" title="'+esc(p.course)+'论文原版 PDF 阅读器" allow="fullscreen"></iframe>';
}
function formatSection() {
 const cards=window.PAPER_FORMATS.map(doc=>`
  <article class="format-card">
    <h3>${esc(doc.title)}</h3><p>${esc(doc.description)}</p>
    <div class="action-row">
      <button class="btn dark" data-act="format-preview" data-val="${doc.id}" aria-label="在线预览：${esc(doc.title)}">${icon('book')}在线预览</button>
      <a class="btn light" href="${doc.word}" download="${esc(doc.title)}.docx" aria-label="下载 Word：${esc(doc.title)}">${icon('download')}下载 Word</a>
    </div>
  </article>`).join('');
 return '<section id="formats" class="pane format-section" aria-labelledby="formats-title"><h2 id="formats-title">学院论文格式文件</h2><div class="format-grid">'+cards+'</div></section>';
}
function openFormat(id) {
 const doc=window.PAPER_FORMATS.find(item=>item.id===id);
 if(!doc)return;
 openViewer(doc.title,'学院论文格式文件','<iframe src="pdf-reader.html?paper='+doc.id+'&amp;v=formats1" title="'+esc(doc.title)+'在线预览" allow="fullscreen"></iframe>');
}
function paperPage() {
 const catalog=papers.map(p=>'<button class="document-choice" data-act="paper" data-val="'+p.id+'" aria-pressed="'+(p.id===state.paper)+'"><span class="document-cover"><img src="'+p.cover+'" alt=""></span><span><small>'+esc(p.course)+'</small><strong>'+esc(p.short)+'</strong><i>PDF · '+p.pages+' 页</i></span></button>').join('');
 return formatSection()+'<div class="document-library section-gap"><h2 class="papers-heading">课程论文原文</h2><div class="document-shelf" aria-label="选择论文原文">'+catalog+'</div><section class="pane document-panel" id="paper-detail">'+paperDetail()+'</section></div>'+'<section class="pane section-gap"><h2>写自己的第一稿</h2><div class="draft-steps">'+[
 ['先写问题','把题目改写成一句问句，圈出研究对象和时间。'],
 ['给材料排队','给每项判断配一份材料，记下作者、日期和页码。'],
 ['让段落回答问题','先写本段判断，再摆出证据，解释证据如何支持判断。'],
 ['最后回到开头','用两三句话直接回答引言的问题，再核对图表、注释和参考文献。']
 ].map((a,i)=>'<div><span>0'+(i+1)+'</span><h3>'+a[0]+'</h3><p>'+a[1]+'</p></div>').join('')+'</div></section>'+draft('action','挑一项本周能完成的小任务，写下你准备交给谁看。','这周我会完成……，用……作为材料，和……讨论。')}
function openViewer(title,kicker,html){
 lastFocus=document.activeElement;$('#dlg-title').textContent=title;$('#dlg-kicker').textContent=kicker;$('#dlg-content').innerHTML=html;
 $('#viewer').showModal();document.body.style.overflow='hidden';$('#close-viewer').focus()
}
function updatePressed(action,val){$$('[data-act="'+action+'"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.val)===String(val)))}
function selectPortal(id){state.portal=id;$('#portal-detail').innerHTML=portalDetail();updatePressed('portal',id)}
function exportNotes(){const rows=Object.entries(draftNames).map(([key,title])=>[title,$('[data-draft="'+key+'"]')?.value??readDraft(key)]).filter(r=>r[1].trim());if(!rows.length){const field=$('[data-draft]');if(field){$('#draft-msg-'+field.dataset.draft).textContent='写下一句话后就可以导出。';field.focus()}return}
 const text=rows.map(r=>r.join('\n')).join('\n\n')+'\n';const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='我的科研手记.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}
function syncFullscreen(){const on=Boolean(document.fullscreenElement||document.webkitFullscreenElement||document.body.classList.contains('immersive'));$('#fullscreen').innerHTML=icon(on?'collapse':'expand')+'<span>'+(document.body.classList.contains('immersive')?'退出演示':on?'退出全屏':'全屏展示')+'</span>';$('#fullscreen').setAttribute('aria-pressed',on)}
async function toggleFullscreen(){
 const d=document, root=d.documentElement;
 if(d.body.classList.contains('immersive'))d.body.classList.remove('immersive');
 else if(d.fullscreenElement||d.webkitFullscreenElement){if(d.exitFullscreen)await d.exitFullscreen();else d.webkitExitFullscreen?.()}
 else{try{if(root.requestFullscreen)await root.requestFullscreen();else if(root.webkitRequestFullscreen)root.webkitRequestFullscreen();else d.body.classList.add('immersive')}catch(e){d.body.classList.add('immersive')}}
 syncFullscreen();
 if(d.body.classList.contains('immersive')){$('#status').textContent='已进入页面演示模式。浏览器工具栏由当前设备控制。'}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b)return;
 const {act,val}=b.dataset;
 switch(act){
 case 'pathway':state.pathway=Number(val);$('#pathway-detail').innerHTML=pathwayDetail();updatePressed(act,val);break;
 case 'portal':selectPortal(val);break;
 case 'stage':setStep(Number(val));break;
 case 'project':state.project=Number(val);$('#project-detail').innerHTML=projectView();updatePressed(act,val);break;
 case 'role':state.role=Number(val);$('#role-detail').innerHTML=roleView();updatePressed(act,val);break;
 case 'format-preview':openFormat(val);break;
 case 'paper':state.paper=val;$('#paper-detail').innerHTML=paperDetail();updatePressed(act,val);break;
 case 'resume-open':showResume(Number(val));break;
 case 'resume-prev':showResume(Number($('.resume-stage').dataset.index)-1);break;
 case 'resume-next':showResume(Number($('.resume-stage').dataset.index)+1);break;
 case 'resume-zoom':{
  const enlarged=$('.resume-stage').classList.toggle('enlarged');
  b.setAttribute('aria-pressed',enlarged);b.textContent=enlarged?'适合屏幕':'原始大小';break;
 }
 case 'image':openViewer(b.dataset.label,'课堂材料','<img alt="'+esc(b.dataset.label)+'" src="'+esc(b.dataset.src)+'">');break;
 case 'download':exportNotes();break;
 case 'motion':{const c=$('.research-model').modelControls;if(!c)break;if(c.paused)c.play();else c.pause();b.innerHTML=icon(c.paused?'play':'pause');b.setAttribute('aria-label',c.paused?'继续转动':'暂停转动');b.title=c.paused?'继续转动':'暂停转动';break}
 }
});
document.addEventListener('input',e=>{const el=e.target;if(el.id==='question-range')setStep(Number(el.value));if(el.dataset.draft){const key=el.dataset.draft;$('#draft-msg-'+key).textContent=persistDraft(key,el.value)?'已在此浏览器保存':'当前笔记可直接导出'}});
$('#close-viewer').addEventListener('click',()=>$('#viewer').close());
$('#viewer').addEventListener('click',e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()});
$('#viewer').addEventListener('close',()=>{document.body.style.overflow='';$('#dlg-content').innerHTML='';if(lastFocus?.isConnected&&lastFocus.offsetParent)lastFocus.focus({preventScroll:true})});
$('#fullscreen').addEventListener('click',toggleFullscreen);
document.addEventListener('fullscreenchange',syncFullscreen);document.addEventListener('webkitfullscreenchange',syncFullscreen);
$('#menu').addEventListener('click',()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',open)});
$('#nav').addEventListener('click',()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)});
function turn(delta){const list=['home',...chapters.map(c=>c.id)];const i=list.indexOf(state.page),to=i+delta;if(to>=0&&to<list.length)location.hash=list[to]}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('immersive')){document.body.classList.remove('immersive');syncFullscreen()}if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false);$('#menu').focus()}if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||$('#viewer').open||e.target.closest('input,textarea,select,[role=slider],button,summary,a'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}});
let touch=null;document.addEventListener('touchstart',e=>{if(e.touches.length!==1||state.page==='home'||$('#viewer').open||e.target.closest('input,textarea,button,a,summary,.table-wrap,.portal-rail,.paper-rail')){touch=null;return}touch=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
document.addEventListener('touchend',e=>{if(!touch||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;if(Math.abs(dx)>90&&Math.abs(dx)>Math.abs(dy)*2.5)turn(dx<0?1:-1)},{passive:true});
document.addEventListener('touchcancel',()=>{touch=null},{passive:true});
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
$('.hero-art').insertAdjacentHTML('beforeend','<button class="motion-button" data-act="motion" aria-label="暂停转动" title="暂停转动">'+icon('pause')+'</button>');
window.addEventListener('hashchange',setRoute);renderMap();setRoute();syncFullscreen();
