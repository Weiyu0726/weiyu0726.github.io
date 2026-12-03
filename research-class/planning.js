'use strict';
const pathways = [
  {
    label: '推免与科研', title: '想继续做研究',
    priority: '把专业课和英语学扎实，给一个能持续做下去的课题留出固定时间。',
    first: '从一门喜欢的课选一篇论文。读完后写下它的问题、证据，以及你想追问的一件事，再带着笔记找老师聊。',
    result: '一份课程成绩单、语言学习记录，以及一项能讲清自己贡献的研究成果。'
  },
  {
    label: '考研或留学', title: '想报考或申请一个目标专业',
    priority: '对照目标专业的课程要求安排必修课和选修课，再选相关的研究、实习或语言训练。',
    first: '找两个感兴趣的专业。准备考研就查招生目录、考试科目；准备留学就查先修课和语言要求。把下一学期需要选的课圈出来。',
    result: '一张目标专业对照表、一份含选修课的完整成绩记录，以及下一阶段的准备清单。'
  },
  {
    label: '体制内岗位', title: '想了解公共部门的工作',
    priority: '把学生工作、基层实践和文字表达放在一起练。选择一次能接触真实服务对象的任务。',
    first: '参加一次社区走访或校园服务，记下现场遇到的问题、工作人员的处理方式和后续反馈。',
    result: '一份有时间、对象和事实的工作简报，一段说明自己承担了什么的实践总结。'
  },
  {
    label: '企业实习与就业', title: '想尝试企业实习',
    priority: '从岗位要求倒推要练的能力，再选一门课、一次比赛或一个小项目来练习。',
    first: '找一则感兴趣的实习招聘。如果岗位要求数据分析，就用一份公开数据做一张图，写清发现和依据。',
    result: '一份可展示的作品，例如一页行业分析、一张带结论的图表，或一次产品调研。'
  },
  {
    label: '还在探索', title: '还没选定方向',
    priority: '给自己安排两次短体验：一次听研究分享，一次接触实践岗位。',
    first: '先从一场讲座、一次试访或一次项目讨论里选一件。结束后记下哪一步最有兴趣、哪一步愿意再做一次。',
    result: '两条具体的体验记录，以及下学期愿意继续投入的一件事。'
  }
];
function pathwayDetail() {
  const item = pathways[state.pathway];
  return '<h3>'+item.title+'</h3><dl class="path-facts">'+
    [['学期优先项',item.priority],['本周第一步',item.first],['学期末的成果',item.result]]
      .map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
}
function planningPage() {
  const choices = pathways.map((p,i)=>chip('pathway',i,p.label,state.pathway)).join('');
  return '<section class="pane planning-path"><div class="eyeline"><span></span>SEMESTER PLAN</div><h2>同样是一学期，时间该花在哪儿？</h2><div class="switches path-choices" aria-label="选择发展方向">'+choices+'</div><div id="pathway-detail" aria-live="polite">'+pathwayDetail()+'</div></section>'+
    '<section class="pane assessment section-gap"><div class="clue">2023 年学校推免办法示例</div><h2>科研竞赛在综合评价里占哪一部分？</h2><div class="formula"><span>学业水平 <b>× 90%</b></span><i>＋</i><span>素质能力 <b>× 10%</b></span><i>＝</i><strong>综合评价成绩</strong></div>'+
    '<div class="assessment-grid"><div><h3>基础素养 <em>60 分</em></h3><p>身心素养 15 分、文艺素养 15 分、劳动素养 25 分、创新素养基础部分 5 分。</p></div><div><h3>创新素养突破提升 <em>40 分</em></h3><p>科研成果、竞赛获奖、国际组织实习三个模块，模块内取最高分，模块间不可累加。</p></div></div>'+
    '<div class="assessment-source"><p>选比赛时，把项目能练的能力和学院当年的认定细则一起看。</p>'+ext('https://www.bkjx.sdu.edu.cn/info/1067/36635.htm','查看学校办法第十七条')+'</div></section>';
}
