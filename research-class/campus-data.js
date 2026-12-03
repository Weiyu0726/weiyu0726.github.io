window.PORTALS = [
  {
    id: "campus", name: "山东大学（威海）", host: "www.wh.sdu.edu.cn",
    url: "https://www.wh.sdu.edu.cn/", category: "校区首页",
    description: "想听一场讲座？从校区首页找到时间、地点和主讲人。",
    steps: ["打开威海校区首页，找到「预告」。", "点「查看更多」进入学术预告，挑一场感兴趣的讲座。", "记下时间、地点，再写一个想问主讲人的问题。"],
    links: [{label: "学术预告", url: "https://www.wh.sdu.edu.cn/index/xsyg.htm"}, {label: "教学院部", url: "https://www.wh.sdu.edu.cn/jxyb.htm"}, {label: "管理服务", url: "https://www.wh.sdu.edu.cn/glfw.htm"}],
    embed: "same-origin", preview: "campus/campus.webp", previewCaption: "威海校区官网首页截图 · 顶部导航",
    previewSource: "https://www.wh.sdu.edu.cn/"
  },
  {
    id: "edu", name: "本科生教育", host: "jwc.wh.sdu.edu.cn",
    url: "https://jwc.wh.sdu.edu.cn/index.htm", category: "威海校区教务处",
    description: "从教务处找竞赛通知，看看一份作品要怎样报名。",
    steps: ["在威海校区首页选「教育教学」，点「本科生教育」。", "进入教务处的「工作通知」，按竞赛名称查找原通知。", "打开正文和附件，记下参赛对象、作品要求和截止日期。"],
    links: [{label: "工作通知", url: "https://jwc.wh.sdu.edu.cn/gztz.htm"}, {label: "实践教学", url: "https://jwc.wh.sdu.edu.cn/sjjx.htm"}],
    embed: "same-origin", preview: "campus/jwc.webp", previewCaption: "教务处官网首页截图 · 工作通知位于左下方",
    previewSource: "https://jwc.wh.sdu.edu.cn/index.htm"
  },
  {
    id: "youth", name: "青年在线", host: "youth.wh.sdu.edu.cn",
    url: "https://youth.wh.sdu.edu.cn/", category: "威海校区团工委",
    description: "想参加科研训练或挑战杯，先查本届活动的申报安排。",
    steps: ["连接校园网或 aTrust。", "从校区首页的「学团工作」点进「青年在线」，也可直达「科创中心」。", "找「科研训练计划」或「挑战杯」，核对赛道、所需材料和学院收件时间。"],
    links: [{label: "科创中心", url: "https://youth.wh.sdu.edu.cn/kczx.jsp?urltype=tree.TreeTempUrl&wbtreeid=1125"}, {label: "科研训练立项实例", url: "https://www.wh.sdu.edu.cn/info/1050/13034.htm"}, {label: "挑战杯宣讲实例", url: "https://www.wh.sdu.edu.cn/info/1072/19140.htm"}],
    embed: "same-origin", access: "campus", preview: "campus/menu.webp", previewCaption: "校区官网菜单截图 · 学团工作下的「青年在线」",
    previewSource: "https://www.wh.sdu.edu.cn/"
  },
  {
    id: "student", name: "学生工作", host: "xsgzc.wh.sdu.edu.cn",
    url: "https://xsgzc.wh.sdu.edu.cn/", category: "威海校区学生工作部（处）",
    description: "查学生发展、学业支持与评奖通知，再对照学院的具体安排。",
    steps: ["连接校园网或 aTrust。", "从校区首页的「学团工作」点进「学生工作」。", "查找与你有关的通知，核对适用年级、提交方式和所需证明。"],
    links: [{label: "校区部门目录", url: "https://www.wh.sdu.edu.cn/glfw.htm"}, {label: "学院学生通知", url: "https://snea.wh.sdu.edu.cn/xtzx1/tzgg.htm"}, {label: "乐学讲堂实例", url: "https://fyxy.wh.sdu.edu.cn/info/1350/13479.htm"}],
    embed: "same-origin", access: "campus", preview: "campus/menu.webp", previewCaption: "校区官网菜单截图 · 学团工作下的「学生工作」",
    previewSource: "https://www.wh.sdu.edu.cn/"
  },
  {
    id: "snea", name: "东北亚学院", host: "snea.wh.sdu.edu.cn",
    url: "https://snea.wh.sdu.edu.cn/", category: "学院主页",
    description: "想讨论一个政经选题，可以先从学院主页认识做相关研究的老师。",
    steps: ["在校区首页点「教学院部」，选择「东北亚学院」。", "到「师资队伍」选「国际政治与经济系」，打开教师介绍。", "读一项相关成果，到「科学研究」的「学术活动」看看近期开过哪些讲座。"],
    links: [{label: "国际政治与经济系", url: "https://snea.wh.sdu.edu.cn/szdw/gjzzyjjx.htm"}, {label: "学术活动", url: "https://snea.wh.sdu.edu.cn/kxyj1/xshd.htm"}, {label: "学团通知", url: "https://snea.wh.sdu.edu.cn/xtzx1/tzgg.htm"}],
    embed: "same-origin", preview: "campus/snea.webp", previewCaption: "东北亚学院官网首页 · 学术讲坛轮播图",
    previewSource: "https://snea.wh.sdu.edu.cn/"
  },
  {
    id: "atrust", name: "aTrust 校外访问", host: "www.nc.sdu.edu.cn",
    url: "https://www.nc.sdu.edu.cn/info/1034/2013.htm", category: "客户端下载",
    description: "在校外访问青年在线、学生工作或校内附件，先连接山大 VPN。",
    steps: ["在学校的客户端下载页选择设备对应的安装包。", "打开 aTrust，按提示连接 vpn.sdu.edu.cn。", "学生选择信息服务平台的浏览器登录，完成账号认证与验证，再重开原网页。"],
    links: [{label: "软件下载", url: "https://www.nc.sdu.edu.cn/info/1034/2013.htm"}, {label: "学校 VPN 登录", url: "https://vpn.sdu.edu.cn/"}, {label: "macOS 图解", url: "https://www.nc.sdu.edu.cn/lxrvpn/MACxt.htm"}, {label: "Windows 图解", url: "https://www.nc.sdu.edu.cn/lxrvpn/Windowsxt.htm"}, {label: "手机操作指南", url: "https://www.nc.sdu.edu.cn/lxrvpn.htm"}],
    embed: "same-origin", preview: "campus/atrust.webp", previewCaption: "校方 macOS 指南原图 · 选择系统并下载客户端",
    previewSource: "https://www.nc.sdu.edu.cn/lxrvpn/MACxt.htm"
  }
];
