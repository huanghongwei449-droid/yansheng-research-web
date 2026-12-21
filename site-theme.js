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
   tpl.innerHTML="<section class=\"rd-primary\" data-correction=\"93173f83cad0\">\n<div class=\"ys-copy\">\n<div class=\"rd-meta\">2026-12-21　/　盘前研究　·　<a href=\"#notice-1221\">盘中勘误 ↓</a></div>\n<div class=\"rd-title\" role=\"heading\" aria-level=\"1\">纳指涨了，半导体还缺成交量</div>\n<div class=\"prose\">\n<p class=\"lede\">美股上周五的涨幅集中在平台和终端，纳指涨 1.92%，费城半导体指数只涨了 0.14%，美光跌 6.22%。A 股这边，资金回到部分设备和材料股，中芯国际虽然收在 120 元上方，量比只有 0.77。</p>\n<p>盘前先看设备股能否跟上，再看电力的买盘能否从发电延伸到电网。主组合没有新增计划，独立二波另有三只开盘观察股。<a href=\"#pool-premarket\">查看观察池 ↓</a></p>\n<figure class=\"ys-bars\"><figcaption>上周五美股收盘　·　终端强，存储弱</figcaption>\n<div><span>特斯拉</span><i style=\"--bar:37%\"></i><b>+4.60%</b></div>\n<div><span>苹果</span><i style=\"--bar:22%\"></i><b>+2.75%</b></div>\n<div><span>纳斯达克</span><i style=\"--bar:15.4%\"></i><b>+1.92%</b></div>\n<div><span>费城半导体</span><i style=\"--bar:1.1%\"></i><b>+0.14%</b></div>\n<div class=\"fall\"><span>美光</span><i style=\"--bar:50%\"></i><b>−6.22%</b></div></figure>\n<div data-keep=\".macro\"></div>\n<p>美元走强时，进口设备的人民币成本可能上升，出口回款折算也会变化。不同公司的结算币种和套保安排不同，单看汇率无法推算利润。盘前没有同一时刻的在岸报价，不比较两地价差。</p>\n<details class=\"rd-more\"><summary>大宗商品 · 周末前最后一组报价</summary><p>北京时间 12 月 19 日，02:59 伦铜每吨 11,968.77 美元，05:59 纽约原油每桶 81.10 美元、纽约黄金每盎司 3,672.32 美元。以上是上周末的参考价。判断电网设备成本，还要看铜材采购和合同调价条款。</p></details>\n<h2 class=\"story-h\">周五的资金去了哪里</h2>\n<p>全 A 成交 13,564 亿元，1,631 家上涨，3,726 家下跌。市场评分从 69 分降到 55 分。指数趋势少了 6 分，市场广度少了 8 分。量价结构仍是 0 分，卖压与修复仍是 30 分。</p>\n<p>半导体材料和设备的主力净流入分别为 6.81 亿、6.24 亿元。电力为 11.58 亿元，板块有四只涨停。资金愿意提前布局个别方向，普遍放量还没出现。</p>\n<h2 class=\"story-h\">星球在谈什么，股价跟上了吗</h2>\n<p>存储芯片和智能体各新增 17 篇讨论，但此前关联的股票里，存储只有 4 家近三日上涨，智能体的 5 家都没涨。灵巧手方向成交放大，28 家里也只有 11 家上涨。热度相近，资金反应并不相同。</p>\n<div data-keep=\".focus-note\"></div>\n<div data-keep=\".rgheat\"></div>\n<p class=\"ys-note\">本期统计截至 06:43:36。话题由两组实收文本归类，篇数不代表逐篇研读或观点获证实。价格和成交额截至 12 月 18 日。</p>\n<h2 class=\"story-h\">三条主线，各看一个确认条件</h2>\n<h4 class=\"line-h\">半导体 · 中芯国际站上 120 元，还要看板块</h4>\n<p>中芯国际收 120.15 元，北方华创涨 1.66%，拓荆科技只涨 0.29%。康强电子、诚邦股份和至纯科技三只涨停。设备和材料的资金回流值得跟踪，成交量仍是关键。</p>\n<p class=\"ys-if\">盘前条件是中芯国际放量站稳 120 元，且半导体涨停达到 3 家。若高开后缩量回落、仍在 120 元下方，就降低预期。</p>\n<h4 class=\"line-h\">电力 · 发电股领涨，电网设备要接得住</h4>\n<p>大连热电、华电辽能周五都是本轮首板。国电南瑞收 25.09 元，量比 0.78。若资金只集中在两只发电股，暂时看不到整条产业链走强的证据。</p>\n<p class=\"ys-if\">看电力资金能否连续第二日净流入，涨停能否扩散到板块中军。若资金转为净流出、领涨股开板，就下调判断。</p>\n<h4 class=\"line-h\">出行与消费 · 景区走强，白酒还需验证</h4>\n<p>旅游及景区板块涨 1.94%，凯撒旅业、峨眉山Ａ涨停。西安饮食属于酒店餐饮，周五也是首板。景区股上涨不能直接推导出白酒走强。</p>\n<p class=\"ys-if\">看贵州茅台能否放量站上 1,520 元，同时白酒板块走强。若缩量回落、同业没有跟上，仍以局部行情看待。</p>\n<p>机器人暂列候补。上周五北特科技跌停，恒立液压跌破 112 元。观察恒立能否收回 114 元、双环传动能否守住 45 元，以及拓普集团是否放量。</p>\n</div>\n<div data-keep=\".chain\"></div>\n<details id=\"notice-1221\" class=\"rd-more ys-errata\" open><summary>12 月 21 日盘中勘误　·　仅据早报截止前的资料</summary>\n<p>12 月 9 日美联储加息 25 个基点。6.7123 是离岸美元兑人民币报价。区间涨停次数曾被误写成连板，国光电器为三连板，大连热电、华电辽能、西安饮食和峨眉山Ａ均为本轮首板。另校正了行业归属和评分变化，撤下没有公告依据的交付日及未经逐篇核实的转述。</p>\n<p>早间名单和确认条件保持原样，没有加入开盘后的行情。<a href=\"report-2026-12-21-premarket-93173f83cad0.html\">查看 06:57 原刊（含上述误述）</a></p></details>\n<div class=\"endnote\">以上为盘前研究与模拟条件，实际成交以收盘核对为准。</div>\n</div>\n<div data-keep=\".stock-pool\"></div></section>";
   const body=tpl.content.firstElementChild;
   for(const slot of body.querySelectorAll('[data-keep]')){
    const source=old.querySelector(slot.dataset.keep);
    if(!source){slot.remove();continue}
    const copy=source.cloneNode(true);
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
