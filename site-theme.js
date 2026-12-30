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
   tpl.innerHTML="<section class=\"rd-primary\" data-correction=\"93173f83cad0\">\n<div class=\"ys-copy\">\n<div class=\"rd-meta\">2026-12-21　/　盘前研究　·　资料截至 06:43　·　修订版</div>\n<div class=\"rd-title\" role=\"heading\" aria-level=\"1\">网安看银行改造，机器人看动作采集</div>\n<div class=\"prose\">\n<p class=\"lede\">周末星球里有两条线索。微软提前加密升级，国内银行也在改加密设备和手机银行软件。机器人要学会开门、拿东西，先得有人采集动作，再用仿真软件反复练。</p>\n<h2 class=\"story-h\">高利率下，资金挑着买科技股</h2>\n<p>美联储本月加息后，美国十年期国债收益率仍在 4.98%。利率越高，越靠远期利润支撑的科技股，估值压力越大。但上周五美债收益率只降了 1 个基点，解释不了科技股之间的差距。</p>\n<p>伦铜接近每吨 1.2 万美元。铜矿能卖得更贵，签了固定价合同又没锁定铜价的线缆厂，原料成本却跟着上升。</p>\n<details class=\"rd-more\"><summary>利率、汇率和大宗商品报价</summary><div data-keep=\".macro\"></div>\n<p>上周参考价按北京时间计，12 月 19 日 02:59 伦铜每吨 11,968.77 美元，05:59 纽约原油每桶 81.10 美元、纽约黄金每盎司 3,672.32 美元。</p></details>\n<p>上周五，美股涨得更好的是终端。苹果和特斯拉跑赢纳指，费城半导体指数只涨了 0.14%。</p>\n<figure class=\"ys-bars\"><figcaption>上周五美股收盘　·　终端强，存储弱</figcaption>\n<div><span>特斯拉</span><i style=\"--bar:37%\"></i><b>+4.60%</b></div>\n<div><span>苹果</span><i style=\"--bar:22%\"></i><b>+2.75%</b></div>\n<div><span>纳斯达克</span><i style=\"--bar:15.4%\"></i><b>+1.92%</b></div>\n<div><span>费城半导体</span><i style=\"--bar:1.1%\"></i><b>+0.14%</b></div>\n<div class=\"fall\"><span>美光</span><i style=\"--bar:50%\"></i><b>−6.22%</b></div></figure>\n<p>同一天，A 股有 3,726 家下跌，东信和平、太极股份却双双涨停，做声学产品的国光电器走出三连板。周末的消息给了这两个方向新的看点。</p>\n<h2 class=\"story-h\">银行升级加密，钱花在哪儿？</h2>\n<p>微软把关键产品和服务切换到抗量子加密的目标从 2029 年提前到 2027 年底。国内也有现成例子。12 月 8 日，四川天府银行为手机银行改造招标，清单里有一台加密机，还有手机端和后台的软件。</p>\n<p>这类改造有两处机会。硬件看做密码设备的<b>三未信安</b>。手机银行改用新设备，还要改程序、做测试，软件看服务银行的<b>宇信科技</b>。</p>\n<p>星球里，安全与密码比智能体少一篇讨论。近三天，安全方向 16 只里有 11 只上涨，智能体的 5 只都没涨。</p>\n<div data-keep=\".rgheat\"></div>\n<h2 class=\"story-h\">AI 走出屏幕，靠什么干活？</h2>\n<p><b>机器人</b>　星球里 17 篇谈到 GPT‑6.3 的讨论，有 14 篇也谈到具身智能或真机。英伟达的 SuperSONIC 展示了训练过程。开门、拉抽屉，靠人遥控示范了 210 小时。换个房间怎么走，在三千多个虚拟场景里练。训练数据采集看<b>海天瑞声</b>，仿真软件看<b>索辰科技</b>。</p>\n<p><b>端侧应用</b>　郭明錤预计，OpenAI 首款消费硬件量产推迟到明年二季度。AI 助手要随身用，先得听清人声，再把指令交给设备执行。<b>国光电器</b>做声学产品，<b>中科创达</b>把智能助手接入眼镜。</p>\n<h2 class=\"story-h\">半导体设备，为什么先看零部件？</h2>\n<p>星球在谈 MATCH。美国众院本周议程里的出口管制法案 S.6088，具体写了什么？草案要求审查的范围包括静电吸盘和部分射频电源。对晶圆厂，这是备件供应风险。若转向本土采购，吸盘看<b>江丰电子</b>，射频电源看<b>恒运昌</b>。材料用量还得跟着开工率走。</p>\n\n</div>\n<div data-keep=\".chain\"></div>\n<div class=\"endnote\">文中公司为产业举例，早间计划见今日观察仓。</div><details class=\"rd-more\"><summary>早间原文</summary><a href=\"report-2026-12-21-premarket-93173f83cad0.html\">06:57 原刊</a></details>\n</div>\n<div data-keep=\".stock-pool\"></div></section>";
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
  if(!nav || head.classList.contains('ys-main-nav'))return;
  head.classList.add('ys-main-nav');
  const pages=[['#reading','今日研究'],['model.html','主组合'],['independent.html','独立策略']];
  nav.replaceChildren(...pages.map(([href,title],i)=>{
    const a=document.createElement('a');a.href=href;a.textContent=title;
    if(!i)a.setAttribute('aria-current','page');
    return a;
  }));
  const update=()=>{
    const current=document.querySelector('article.doc:not([hidden])');
    if(!current||!['close','premarket'].includes(current.id))return;
    for(let i=1;i<pages.length;i++){
      nav.children[i].href=pages[i][0]+'?session='+current.id;
    }
  };
  const watch=new MutationObserver(update);
  const issue=document.querySelector('aside[data-current-session]')?.dataset.currentSession;
  // The close article and short-leader batch can arrive in either order.
  // Never let the newest roster replace the other tab's dated observation.
  function leaderCard(panel, day, phase, doc) {
    const list=doc?.watchlist, next=list?.next_day;
    const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
    const name=x=>typeof x==='string'&&x.trim().length>0&&x.length<=16;
    if(doc?.schema!=='yansheng-short-leader-v1'||doc?.backtest?.version!=='mood-v1'||
       !date(list?.date)||!date(next)||next<=list.date||doc.data_cutoff!==list.date||
       doc.signal?.date!==list.date||day!==(phase==='close'?list.date:next)||
       doc.generated_at?.slice(0,10)!==list.date||!Array.isArray(list.pool)||
       !doc.account||!('position' in doc.account)||!Array.isArray(doc.ledger)||
       doc.ledger.some(t=>!date(t?.trade_date)||t.trade_date>list.date))return;
    const held=doc.account.position, rows=list.pool;
    if(held!==null&&!name(held?.name))return;
    const spent=doc.ledger.some(t=>t.trade_date.slice(0,7)===next.slice(0,7));
    const node=(tag,text='',cl='')=>{
      const e=document.createElement(tag);e.textContent=text;if(cl)e.className=cl;return e;
    };
    const box=node('section','','play ys-leader');
    box.dataset.ysDay=list.date;box.dataset.ysNext=next;
    const head=node('h3','短线龙头');
    head.append(node('small',next.slice(5)+' 观察 · '+rows.length+' 只'));box.append(head);
    const seen=new Set();
    for(const r of rows){
      if(!r||!name(r.name)||r.date!==list.date||r.cycle!==true||typeof r.code!=='string'||
          !/^(?:00|60)\d{4}$/.test(r.code)||seen.has(r.code)||!Number.isInteger(r.height)||
          r.height<3||!Number.isFinite(r.close)||r.close<3||r.close>100)return;
      seen.add(r.code);
      const row=node('div','','ys-leader-row'),b=node('b',r.name);
      b.append(node('small',r.code));
      const px=node('span',(phase==='premarket'?'昨收 ':'收盘 ')+r.close.toFixed(2));
      const ref=Math.floor((Math.round(r.close*100)*11+5)/10)/100;
      px.append(node('small','参考涨停 '+ref.toFixed(2)));
      row.append(b,node('span',r.height+' 板'),px);box.append(row);
    }
    if(held)box.append(node('p','持有'+held.name+'，只跟踪退出条件，卖出当天也不开新仓。'));
    else if(spent)box.append(node('p','本月已模拟买入一次，月内不再开仓。'));
    if(!rows.length)box.append(node('p','没有入选股，盘中不临时加票。'));
    else{
      box.append(node('p','参考涨停按收盘价上浮 10% 估算，以当日行情为准。'));
      if(!held&&!spent)box.append(node('p','只看开板后最先回封的一只。五分钟线确认回封，再等满五分钟，后续成交价低于委托限价才模拟买入。'),node('p','仅空仓时参与，每月最多模拟买入一次。'));
    }
    const links=node('div','','ys-leader-links');
    for(const [label,key] of [['查看筛选原因','for='+next],['看一次演练','read=guide']]){
      const a=node('a',label);a.href='independent.html?session='+phase+'&'+key+'#leader';links.append(a);
    }
    box.append(links);
    panel.replaceWith(box);
  }
  for(const article of document.querySelectorAll('article.doc[data-date]')){
    watch.observe(article,{attributes:true,attributeFilter:['hidden']});
    const session=article.id, pool=article.querySelector('.rd-primary .stock-pool');
    if(!pool)continue;
    const title=pool.querySelector('h2.story-h');
    if(title && /^(今日|下一交易日)观察[池仓]$/.test(title.textContent.trim())){
      title.textContent=session==='premarket'?'今日观察仓':'下一交易日观察仓';
    }
    const legacy=article.querySelector('.rd-primary .prose>p.takeaway');
    if(legacy&&legacy.textContent.startsWith('主策略')){
      legacy.textContent=legacy.textContent.replace(/^主策略/,'原四策略组合');
    }
    const caption=pool.querySelector('.desk-label');
    if(caption)caption.textContent='观察名单 · 不等于持仓';
    const jump=document.createElement('button');
    jump.type='button';jump.className='ys-pool-jump';
    jump.textContent=session==='premarket'?'看今日观察仓 ↓':'看下一交易日观察仓 ↓';
    jump.setAttribute('aria-controls',pool.id);
    jump.onclick=()=>{pool.setAttribute('tabindex','-1');pool.focus({preventScroll:true});pool.scrollIntoView({block:'start'})};
    const lead=article.querySelector('.rd-primary .prose>p');
    if(lead&&!article.querySelector('.ys-pool-jump'))lead.after(jump);
    // The signed 12/21 daily archive has earlier account destinations. Keep the issue intact.
    for (const link of pool.querySelectorAll('a[href^="short-leader"]')){
      const row=link.closest('p');
      if(!row)continue;
      if(session==='premarket'){
        if(row.textContent.trim()===link.textContent.trim())row.remove();else link.remove();
      }else{
        row.dataset.leaderDay=article.dataset.date;
        row.textContent='短线龙头只看今天收盘后选出的股票。';
      }
    }
    // Same-day close can precede the independently published leader file.
    // Render names in place only when the actual cutoff matches this article.
    // Archived morning issue predates the richer static roster. Keep its own
    // zero count and point to the latest dated plan, without relabelling it.
    if(session==='premarket' && article.dataset.date==='2026-12-30' && !pool.querySelector('.ys-leader')){
      const row=[...pool.querySelectorAll('.no-plan')].find(p=>p.textContent.trim().replace(/\s/g,'')==='短线龙头没有符合回封条件的观察股。');
      if(row){
        const old=document.createElement('section');old.className='play ys-leader';
        old.innerHTML='<h3>短线龙头<small>12-30 观察 · 0 只</small></h3><p>没有入选股，盘中不临时加票。</p><div class="ys-leader-links"><a href="independent.html?session=premarket#leader">查看最新计划</a><a href="independent.html?session=premarket&amp;read=guide#leader">看一次演练</a></div>';
        row.replaceWith(old);
      }
    }
    const panel=pool.querySelector('[data-leader-day]');
    if(!panel || issue!=='close' || session!=='close' || !/^https?:$/.test(location.protocol))continue;
    fetch('short-leader.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(doc=>{
      const date=article.dataset.date, list=doc?.watchlist;
      if(date>='2026-12-30'){
        if(panel.dataset.leaderDay===date)leaderCard(panel,date,session,doc);
        return;
      }
      const mood=doc?.backtest?.version==='mood-v1';
      if(date>='2026-12-23'&&!mood)return;
      if(doc?.data_cutoff!==date||list?.date!==date||panel.dataset.leaderDay!==date||!Array.isArray(list.pool)||(!mood&&list.pool.length>40))return;
      if(mood){
        const next=list.next_day;
        if(!/^\d{4}-\d\d-\d\d$/.test(next)||next<=date||!doc.account||!Array.isArray(doc.ledger))return;
        const held=doc.account.position;
        const spent=doc.ledger.some(x=>typeof x?.trade_date==='string'&&x.trade_date.slice(0,7)===next.slice(0,7));
        if(held||spent){
          const title=document.createElement('b');title.textContent='短线龙头';
          const note=held?'持有'+held.name+'，下个交易日只跟踪退出条件。':'本月已买入一次，月内不再开仓。';
          panel.replaceChildren(title,document.createTextNode('　'+note));
          return;
        }
      }
      const sectors=new Set(), codes=new Set(), reps=[];
      const taken=new Set([...pool.querySelectorAll('.wave .pick .code')].map(el=>el.textContent.trim()));
      const details=document.createElement('details'), summary=document.createElement('summary');
      let count=0;
      for(const row of list.pool){
        if(!/^\d{6}$/.test(row.code)||codes.has(row.code)||typeof row.name!=='string'||row.name.length>16||
           typeof row.sector!=='string'||row.sector.length>24||typeof row.kind!=='string'||row.kind.length>10)return;
        codes.add(row.code);
        if(taken.has(row.code))continue;
        const t=document.createElement('div');
        t.textContent=row.name+'　'+row.sector+' · '+row.kind;
        details.append(t);count++;
        if((mood||row.sealed) && !sectors.has(row.sector) && reps.length<3){
          reps.push(row.name+'（'+row.sector+'）');sectors.add(row.sector);
        }
      }
      const b=document.createElement('b');b.textContent='短线龙头';
      panel.replaceChildren(b,document.createTextNode('　'+(reps.length?reps.join('、')+'。':(mood?(list.pool.length?'观察股已在上方列出。':'下个交易日没有新候选。'):'本批没有可单列的封板股。'))));
      if(count){
        panel.append(document.createTextNode(mood?'只观察开板后的首次回封，每月最多模拟买入一次。':'只看率先触板的一只，下一根五分钟线开盘仍封板就放弃。模拟进入后，次日开盘退出。'));
        details.className='ys-roster';summary.textContent='展开名单 · '+count+' 只';
        details.prepend(summary);panel.after(details);
      }
    }).catch(()=>{});
  }
  update();
  // Only a model with the same trading window may describe the current plan.
  if(/^https?:$/.test(location.protocol)){
    fetch('model.html',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(raw=>{
      const sheet=new DOMParser().parseFromString(raw,'text/html');
      const day=sheet.body.dataset.date, next=sheet.body.dataset.next;
      const title=sheet.querySelector('[data-heading="plan"]')?.textContent.trim();
      if(!day||!next||next<=day||!title||title.length>65)return;
      for(const article of document.querySelectorAll('article.doc[data-date]')){
        const morning=article.id==='premarket';
        if(article.dataset.date!==(morning?next:day))continue;
        const slot=article.querySelector('.rd-primary>.stock-pool .desk-label');
        if(!slot)continue;
        slot.textContent='主组合 · '+title;
      }
    }).catch(()=>{});
  }
})();


// Reader revision for one signed issue. Keep the archive, condition locks and account panels intact.
;(() => {
  'use strict';
  if (!/\/today\.html$/.test(location.pathname) || !window.crypto?.subtle) return;
  const release = '5e63baff5c09c82b105e6467', asset = 'reading-2026-12-30-8de4bb70228e.html', expected = 'da78842f2a2b2439f6222a45423e556d2ea1878284de6f4d95a9c0854b5acbc4';
  const labels = {"premarket": "两新补贴缩到新能源与家庭机器人，网安高标要带得动同伴", "close": "两新补贴落到电池链，权重护指数而中小盘普跌"};
  const main = () => document.querySelector('.frame > main');
  let previous = null, content;
  function targets(root) {
    if (!root || window.YANSHENG_HISTORICAL !== false || window.YANSHENG_RELEASE !== release) return null;
    const found = Object.keys(labels).map(k => root.querySelector('article.doc#'+k+'[data-date="2026-12-30"] .rd-primary>.ys-copy'));
    return found.every((el,i) => el && !el.dataset.readEdition &&
      el.querySelector('.rd-title')?.textContent.trim() === Object.values(labels)[i]) ? found : null;
  }
  async function load() {
    const response = await fetch(new URL(asset, location.href), {redirect:'error',credentials:'omit'});
    if (!response.ok) throw Error('revision unavailable');
    const bytes = await response.arrayBuffer();
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
    if (hash!==expected) throw Error('incomplete revision');
    const doc = new DOMParser().parseFromString(new TextDecoder().decode(bytes),'text/html');
    const copies = Object.keys(labels).map(k=>doc.querySelector('#'+k+' .rd-primary>.ys-copy[data-read-edition="8de4bb70228e"]'));
    if(!copies.every(c=>c && c.querySelector('.prose') && !c.querySelector('script,form,object,iframe,.stock-pool'))) throw Error('revision not bound');
    return copies;
  }
  async function apply() {
    const root=main();
    if(!root || root===previous || !targets(root)) return;
    previous=root;
    try {
      const next=await (content || (content=load()));
      const old=targets(root);
      if(root!==main() || !old) return;
      for(let i=0;i<old.length;i++) {
        const copy=document.importNode(next[i],true);
        const jump=old[i].querySelector('button.ys-pool-jump');
        if(jump) copy.querySelector('.prose>p')?.after(jump);
        old[i].replaceWith(copy);
      }
    } catch (_) {
      // On a stale CDN edge, retain the fully usable signed article until a later check.
      previous=null;content=null;
    }
  }
  const frame=document.querySelector('.frame');
  if(frame)new MutationObserver(apply).observe(frame,{childList:true});
  apply();
  window.addEventListener('pageshow',apply);
  window.addEventListener('focus',apply);
})();
