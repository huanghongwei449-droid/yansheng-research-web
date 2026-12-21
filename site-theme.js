;(()=>{
 if(window.YANSHENG_HISTORICAL!==false)return;
 const repair = () => {
  const main=document.querySelector('.frame>main');
  if(!main)return;
  // The original 06:57 issue contains unclosed emphasis. HTML formatting
  // reconstruction also wrapped labels and values in the adjacent close tab.
  if(window.YANSHENG_RELEASE==='b45faa6fb9253a25d0a48b21'){
   for(const b of main.querySelectorAll('article#close[data-date="2026-12-18"] strong:not([class]),.stock-pool strong:not([class]),.rd-lab strong strong:not([class])'))b.replaceWith(...b.childNodes);
  }
  const old=main.querySelector('article#premarket[data-date="2026-12-21"] .rd-primary:not([data-correction])');
  if(old && old.querySelector('.rd-title')?.textContent.trim()==='隔夜平台强制造弱，A股半导体资金回流仍要看量' && old.textContent.includes('6.7123') && old.textContent.includes('西安饮食八连板')){
   const tpl=document.createElement('template');
   tpl.innerHTML="<section class=\"rd-primary\" data-correction=\"93173f83cad0\">\n<div class=\"ys-copy\">\n<div class=\"rd-meta\">2026-12-21　/　盘前研究　·　资料截至 06:43　·　修订版</div>\n<div class=\"rd-title\" role=\"heading\" aria-level=\"1\">网安看银行改造，机器人看动作采集</div>\n<div class=\"prose\">\n<p class=\"lede\">上周五全 A 有 3,726 家下跌，东信和平、太极股份双双涨停，做声学产品的国光电器走出三连板。周末，星球里从微软的加密时间表聊到了银行改造，从 AI 新模型聊到了机器人怎么学动作。</p>\n<p>美股也在挑方向。纳指涨 1.92%，苹果和特斯拉跑赢指数，费城半导体指数只涨 0.14%。<a href=\"#pool-premarket\">看盘前观察池 ↓</a></p>\n<figure class=\"ys-bars\"><figcaption>上周五美股收盘　·　终端强，存储弱</figcaption>\n<div><span>特斯拉</span><i style=\"--bar:37%\"></i><b>+4.60%</b></div>\n<div><span>苹果</span><i style=\"--bar:22%\"></i><b>+2.75%</b></div>\n<div><span>纳斯达克</span><i style=\"--bar:15.4%\"></i><b>+1.92%</b></div>\n<div><span>费城半导体</span><i style=\"--bar:1.1%\"></i><b>+0.14%</b></div>\n<div class=\"fall\"><span>美光</span><i style=\"--bar:50%\"></i><b>−6.22%</b></div></figure>\n<h2 class=\"story-h\">银行升级加密，钱花在哪儿？</h2>\n<p>微软把关键产品和服务切换到抗量子加密的目标从 2029 年提前到 2027 年底。国内也有现成例子。12 月 8 日，四川天府银行为手机银行改造招标，清单里有一台加密机，还有手机端和后台的软件。</p>\n<p>这类改造有两处机会。硬件看做密码设备的<b>三未信安</b>。手机银行改用新设备，还要改程序、做测试，软件看服务银行的<b>宇信科技</b>。</p>\n<p>星球里，安全与密码比智能体少一篇讨论。近三天，安全方向 16 只里有 11 只上涨，智能体的 5 只都没涨。</p>\n<div data-keep=\".rgheat\"></div>\n<h2 class=\"story-h\">AI 走出屏幕，靠什么干活？</h2>\n<p><b>机器人</b>　星球里 17 篇谈到 GPT‑6.3 的讨论，有 14 篇也谈到具身智能或真机。英伟达的 SuperSONIC 展示了训练过程。开门、拉抽屉，靠人遥控示范了 210 小时。换个房间怎么走，在三千多个虚拟场景里练。训练数据采集看<b>海天瑞声</b>，仿真软件看<b>索辰科技</b>。</p>\n<p><b>端侧应用</b>　郭明錤预计，OpenAI 首款消费硬件量产推迟到明年二季度。AI 助手要随身用，先得听清人声，再把指令交给设备执行。<b>国光电器</b>做声学产品，<b>中科创达</b>把智能助手接入眼镜。</p>\n<h2 class=\"story-h\">MATCH 涉及哪些零部件？</h2>\n<p>美国参院通过的出口管制方案，本周排上众院议程。拟审查的清单点到静电吸盘和部分射频电源。对晶圆厂，这是备件供应风险。若转向本土采购，吸盘看<b>江丰电子</b>，射频电源看<b>恒运昌</b>。材料用量还得跟着开工率走。</p>\n<h2 class=\"story-h\">美债利率压估值，铜价影响谁的成本？</h2>\n<p>美联储本月加息后，美国十年期国债收益率仍在 4.98%，对靠远期利润支撑估值的科技股不利。上周五只降了 1 个基点，难以解释科技股内部的分化。伦铜接近每吨 1.2 万美元，铜矿能卖得更贵，签了固定价合同又没锁定铜价的线缆厂则要多付原料钱。</p>\n<details class=\"rd-more\"><summary>利率、汇率和大宗商品报价</summary><div data-keep=\".macro\"></div>\n<p>上周参考价按北京时间计，12 月 19 日 02:59 伦铜每吨 11,968.77 美元，05:59 纽约原油每桶 81.10 美元、纽约黄金每盎司 3,672.32 美元。</p></details>\n</div>\n<div data-keep=\".chain\"></div>\n<div class=\"endnote\">文中公司为产业举例，早间计划见观察池。　<a href=\"report-2026-12-21-premarket-93173f83cad0.html\">06:57 原刊</a></div>\n</div>\n<div data-keep=\".stock-pool\"></div></section>";
   const body=tpl.content.firstElementChild;
   for(const slot of body.querySelectorAll('[data-keep]')){
    const source=old.querySelector(slot.dataset.keep);
    if(!source){slot.remove();continue}
    const copy=source.cloneNode(true);
    copy.querySelectorAll('.macro-talk').forEach(el=>el.remove());
    if(slot.dataset.keep==='.stock-pool'){
     for(const b of copy.querySelectorAll('strong:not([class])'))b.replaceWith(...b.childNodes);
    }
    slot.replaceWith(copy);
   }
   old.replaceWith(body);
  }
  for(const col of main.querySelectorAll('.rd.news>.rd-primary:not(:has(>.ys-copy))')){
   const pool=col.querySelector(':scope>.stock-pool');
   if(!pool)continue;
   const text=document.createElement('div');text.className='ys-copy';
   for(const c of Array.from(col.children))if(c!==pool)text.append(c);
   col.prepend(text);
  }
  for(const panel of main.querySelectorAll('.ys-copy+.stock-pool')){
   if(panel.dataset.measured || !window.ResizeObserver)continue;
   panel.dataset.measured='1';
   new ResizeObserver(()=>panel.style.setProperty('--ys-h',panel.offsetHeight+'px')).observe(panel);
  }
 };
 repair();
 const frame=document.querySelector('.frame');
 if(frame)new MutationObserver(repair).observe(frame,{childList:true});
})();
/* Self-drawn SVGs, no external assets. Text nodes are preserved verbatim. */
(() => {
  'use strict';
  const ns = 'http://www.w3.org/2000/svg';
  const icons = {
    calendar: '<rect x="2.5" y="4" width="11" height="9.5" rx="1"/><path d="M5 2v4M11 2v4M3 7h10M5 9h2M9 9h2"/>',
    target: '<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="3"/><circle cx="8" cy="8" r=".7"/>',
    building: '<path d="M3 14V3l6-1v12M9 6h4v8M2 14h12M5 5h1M5 8h1M5 11h1M11 9h.5M11 11h.5"/>',
    market: '<path d="M2 13h12M3 11l3-3 2 1 4-5M10 4h2v2"/>',
    drivers: '<circle cx="8" cy="8" r="2"/><circle cx="3" cy="4" r="1"/><circle cx="13" cy="4" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="13" cy="12" r="1"/><path d="M4 4.5 6.5 7M12 4.5 9.5 7M4 11.5 6.5 9M12 11.5 9.5 9"/>',
    radar: '<circle cx="8" cy="8" r="6"/><path d="M8 2v6l4-3M8 5a3 3 0 1 0 3 3"/>',
    pool: '<path d="M3 3h10v10H3zM5 6h6M5 8h6M5 10h4"/><circle cx="11.5" cy="11.5" r="2"/>',
    plan: '<rect x="3" y="2.5" width="10" height="11" rx="1"/><path d="M5 6l1 1 2-2M9 6h2M5 10l1 1 2-2M9 10h2"/>',
    risk: '<path d="M8 2 14 13H2L8 2zM8 6v3M8 11h.01"/>',
    document: '<path d="M4 2h6l2 2v10H4zM10 2v3h2M6 7h4M6 9h4M6 11h3"/>',
    confirmed: '<circle cx="8" cy="8" r="6"/><path d="m4.5 8 2.3 2.3 4.7-5"/>',
    candidate: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3M7 5v4M5 7h4"/>',
    paused: '<circle cx="8" cy="8" r="6"/><path d="M6.3 5.3v5.4M9.7 5.3v5.4"/>',
    exited: '<path d="M8 2.5H3.5v11H8M7 8h6M10.5 5.5 13 8l-2.5 2.5"/>',
    pass: '<circle cx="8" cy="8" r="5.5"/><path d="m5 8 2 2 4-4"/>',
    fail: '<circle cx="8" cy="8" r="5.5"/><path d="m5.5 5.5 5 5m0-5-5 5"/>',
    wait: '<circle cx="8" cy="8" r="5.5"/><path d="M8 4.5v4l2.5 1.5"/>',
    plus: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v6M5 8h6"/>',
    up: '<path d="M8 13V3M4 7l4-4 4 4"/>',
    down: '<path d="M8 3v10m-4-4 4 4 4-4"/>',
    minus: '<circle cx="8" cy="8" r="5.5"/><path d="M5 8h6"/>'
  };
  const states = {'未通过':'fail','不通过':'fail','通过':'pass','候补':'wait','未触发':'wait','已触发':'pass','失效':'fail','新增':'plus','升级':'up','降级':'down','剔除':'minus'};
  const pattern = /未通过|不通过|未触发|已触发|通过|候补|失效|新增|升级|降级|剔除|[+\-−]\d+(?:\.\d+)?%/g;
  function svg(kind) {
    const el=document.createElementNS(ns,'svg'); el.setAttribute('viewBox','0 0 16 16');
    el.setAttribute('aria-hidden','true'); el.setAttribute('focusable','false');
    el.setAttribute('fill','none'); el.setAttribute('stroke','currentColor');
    el.setAttribute('stroke-width','1.7'); el.setAttribute('stroke-linecap','round'); el.setAttribute('stroke-linejoin','round');
    el.classList.add('theme-icon'); el.innerHTML=icons[kind]; return el;
  }
  function iconFor(el) {
    const text=el.textContent.trim();
    const group = el.parentElement && el.parentElement.id;
    if (group && {'pool-confirmed':1,'pool-candidate':1,'pool-paused':1,'pool-exited':1}[group]) return group.slice(5);
    if(el.matches('header nav a')) {
      if(text.includes('今日研究')) return 'calendar';
      if(text.includes('机会跟踪')) return 'target';
      if(text.includes('公司研究')) return 'building';
      return 'document';
    }
    if(/风险|公告/.test(text)) return 'risk';
    if(/交易计划|今日计划|明天怎么跟/.test(text)) return 'plan';
    if(/雷达|扫描/.test(text)) return 'radar';
    if(/关注池|个股池|观察名单|候选|二波池/.test(text)) return 'pool';
    if(/题材|驱动|方向|主线/.test(text)) return 'drivers';
    if(/市场背景|市场表现|外围|宏观/.test(text)) return 'market';
    return 'document';
  }
  function adorn(root) {
    if (!(root instanceof Element)) return;
    const all = (selector) => [...(root.matches(selector)?[root]:[]), ...root.querySelectorAll(selector)];
    all('header nav a, h2, h3, #pool-exited > summary').forEach(el => {
      if(el.dataset.themeIcon || el.closest('.pool-item')) return;
      el.dataset.themeIcon='1'; el.prepend(svg(iconFor(el)));
    });
    all('p').forEach(p => {
      const prev=p.previousElementSibling;
      if (/一句话定调|指引一句话|先说结论/.test(p.textContent) || (prev && /^一句话定调$/.test(prev.textContent.trim()))) p.classList.add('theme-callout');
      const strong=p.querySelector(':scope > strong:first-child');
      const classification=strong && strong.textContent.trim().match(/^(入选|候补)[一二三四五六七八九十\d]/);
      if(classification && !p.closest('.pool-item') && !p.classList.contains('theme-direction-card')) {
        p.classList.add('theme-direction-card');
        const badge=document.createElement('span');badge.className='theme-badge';
        badge.setAttribute('aria-hidden','true');badge.append(svg(classification[1]==='入选'?'pass':'wait'));
        badge.append(document.createTextNode(classification[1]));strong.after(badge);
      }
    });
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
      if(!node.parentElement || node.parentElement.closest('script,style,textarea,option,.theme-token,.theme-badge,svg,.theme-toc,.visual-radar')) return NodeFilter.FILTER_REJECT;
      pattern.lastIndex=0; return pattern.test(node.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
    }});
    const nodes=[];while(walker.nextNode()) nodes.push(walker.currentNode);
    for(const node of nodes){
      const frag=document.createDocumentFragment();let pos=0;pattern.lastIndex=0;
      for(const match of node.data.matchAll(pattern)){
        frag.append(document.createTextNode(node.data.slice(pos,match.index)));
        const span=document.createElement('span');span.className='theme-token';
        if(states[match[0]]){span.classList.add(['pass','plus','up'].includes(states[match[0]])?'theme-positive':'theme-negative');if (!node.parentElement.closest('.pool-item')) span.append(svg(states[match[0]]));}
        else span.classList.add(match[0][0]==='+'?'theme-positive':'theme-negative');
        span.append(document.createTextNode(match[0]));frag.append(span);pos=match.index+match[0].length;
      }
      frag.append(document.createTextNode(node.data.slice(pos)));node.replaceWith(frag);
    }
  }
  function toc() {
    if(document.querySelector('.theme-toc')) return;
    const main=document.querySelector('main'); if(!main) return;
    const details=document.createElement('details');details.className='theme-toc';
    const summary=document.createElement('summary');summary.textContent='本页目录'; details.append(summary);
    const list=document.createElement('div');details.append(list);main.before(details);
    function refresh(){
      list.replaceChildren();
      [...main.querySelectorAll('h2')].filter(h=>!h.closest('[hidden]')).forEach((h,i)=>{
        if(!h.id)h.id='theme-section-'+i;
        const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;list.append(a);
      });
    }
    details.addEventListener('toggle',()=>{if(details.open)refresh()});
  }
  adorn(document.body);toc();
  const observer=new MutationObserver(records=>{
    observer.disconnect();
    for(const record of records) for(const node of record.addedNodes){
      if(node.nodeType===Node.ELEMENT_NODE && !node.closest('.theme-token,.theme-badge,svg,.theme-toc')) adorn(node);
      else if(node.nodeType===Node.TEXT_NODE && node.parentElement && !node.parentElement.closest('.theme-token,script,style,.theme-toc')) adorn(node.parentElement);
    }
    observer.observe(document.body,{childList:true,subtree:true});
  });
  observer.observe(document.body,{childList:true,subtree:true});
})();

;(() => {
  if (window.YANSHENG_HISTORICAL !== false || !/\/(?:index\.html|today\.html)?$/.test(location.pathname)) return;
  const head=document.querySelector('header#reading'), nav=head?.querySelector('nav');
  if(!nav || head.classList.contains('ys-main-nav')) return;
  head.classList.add('ys-main-nav');
  if(!nav.querySelector('a[href="portfolio.html"]')){
    const a=document.createElement('a'); a.href='portfolio.html'; a.textContent='主组合';
    nav.insertBefore(a,nav.lastElementChild);
  }
  const css=document.createElement('style');
  css.textContent=`
  body header#reading.ys-main-nav{background:#122952!important}
  body:has(header.ys-main-nav) button[aria-pressed=true]{background:#214eae!important;color:#fff!important}
  body header#reading.ys-main-nav nav a[href="portfolio.html"]{color:#ffcf83!important;font-weight:750}
  .rd .ys-plan-link{display:flex!important;align-items:center;justify-content:space-between;gap:10px;background:#f0f5ff;color:#194789!important;padding:12px 16px;border:1px solid #d8e4fb;border-radius:9px;margin:12px 0 16px;font-size:15px;line-height:1.55;text-decoration:none!important;font-weight:600}
  .rd .ys-plan-link:after{content:'→';font-size:18px}
  .rd .ys-board-note{font-size:14px;line-height:1.75;color:#465976;display:block;margin:0 0 16px}
  @media(max-width:560px){
   body header#reading.ys-main-nav{gap:7px!important;padding-inline:12px!important;justify-content:space-between!important}
   body header#reading.ys-main-nav .brand{font-size:17px!important}
   body header#reading.ys-main-nav nav{gap:10px!important;flex-wrap:wrap;max-width:100%}
   body header#reading.ys-main-nav nav a{font-size:13px!important;padding-inline:0!important;white-space:nowrap}
   body header#reading.ys-main-nav nav svg{display:none!important}
  }
  @media(max-width:360px){body header#reading.ys-main-nav nav{gap:6px!important}body header#reading.ys-main-nav nav a{font-size:12px!important}}
  `; document.head.append(css);
  const links=[];
  for(const article of document.querySelectorAll('article.doc[data-date]')){
    const intro=article.querySelector('.rd-primary .prose');
    if(!intro || !['close','premarket'].includes(article.id))continue;
    const a=document.createElement('a');a.className='ys-plan-link';a.href='portfolio.html';a.textContent='看最新主组合 · 关注名单、仓位与退出';
    (intro.querySelector(':scope > .rgcall,:scope > .takeaway') || intro.firstElementChild || intro).after(a);
    links.push([article,a]);
    if(article.id==='close' && article.dataset.date==='2026-12-18'){
      const note=document.createElement('details');note.className='ys-board-note';
      const sm=document.createElement('summary');sm.textContent='连板更正 · 周五两只电力股均为首板';
      note.append(sm,document.createTextNode('近六个交易日大连热电、华电辽能分别涨停四次、三次。原文把多日内的涨停次数写成了连板。国光电器为三连板，西安饮食、诚邦股份和峨眉山Ａ均为本轮首板。'));a.after(note);
    }
  }
  if(!/^https?:$/.test(location.protocol) || !links.length)return;
  function reset(){
    for(const [article,a] of links) if(a.dataset.until && new Date(Date.now()+28800000).toISOString().slice(0,16)>=a.dataset.until)
      a.textContent='看最新主组合 · 早间计划回看';
  }
  fetch('portfolio.html',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(data=>{
    const page=new DOMParser().parseFromString(data,'text/html');
    const val=key=>page.querySelector('meta[name="portfolio-'+key+'"]')?.content || '';
    const day=val('day'),next=val('next'),msg=val('message');
    if(![day,next].every(d=>/^20\d\d-\d\d-\d\d$/.test(d)) || next<=day || !msg || msg.length>76)return;
    for(const [article,a] of links){
      if(article.dataset.date!==(article.id==='close'?day:next))continue;
      a.dataset.until=next+'T09:25';
      a.textContent=next.slice(5).replace('-','/')+' 开盘 · '+(msg.includes('主组合')?'':'主组合 · ')+msg;
    }
    reset();window.addEventListener('pageshow',reset);document.addEventListener('visibilitychange',reset);
    setInterval(reset,60000);
  }).catch(()=>{});
})();
