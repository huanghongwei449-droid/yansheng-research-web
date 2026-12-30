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


// Reading revision for 30 Dec. No remote copy request, no changes to the signed editions.
;(() => {
  'use strict';
  if (!/\/today\.html$/.test(location.pathname)) return;
  const apply = () => {
    if (window.YANSHENG_HISTORICAL !== false || window.YANSHENG_RELEASE !== '5e63baff5c09c82b105e6467') return;
    const root = document.querySelector('.frame > main');
    if (!root) return;
    const original = {"premarket": "两新补贴缩到新能源与家庭机器人，网安高标要带得动同伴", "close": "两新补贴落到电池链，权重护指数而中小盘普跌"};
    const sessions = Object.keys(original);
    const targets = sessions.map(k => root.querySelector('article.doc#'+k+'[data-date="2026-12-30"] .rd-primary>.ys-copy'));
    if (!targets.every((el,i) => el && !el.dataset.readEdition &&
      el.querySelector('.rd-title')?.textContent.trim()===original[sessions[i]])) return;

    // Generated from the two visible copy blocks of reading-2026-12-30-8de4bb70228e.html.
    const contents = [
      "<div class=\"ys-copy\" data-read-edition=\"8de4bb70228e\" data-read-session=\"premarket\" data-read-source=\"013c144552a6\"><div class=\"rd-meta\">2026-12-30　/　盘前研究　·　资讯截至 06:42:32<details class=\"revision-note\"><summary>12 月 30 日修订</summary><div>补充网安、机床的赚钱效应和新购补贴的观察依据。盘前五项条件沿用原刊。 <a href=\"report-2026-12-30-premarket-013c144552a6.html\" rel=\"noopener noreferrer\" target=\"_blank\">查看盘前研究原刊</a>　<a href=\"reading-2026-12-30-8de4bb70228e.html?session=premarket\" rel=\"noopener noreferrer\" target=\"_blank\">本版固定链接</a></div></details></div><div aria-level=\"1\" class=\"rd-title\" role=\"heading\">网安涨势扩散，机床出现分歧</div><div class=\"prose\"><p>网安和机床都有连板股，差别在同行。周一跟踪的六家网安公司，昨天五家上涨，六家收盘都高于开盘。同期跟踪的四家机床公司，两家涨停，两家收跌。深圳要求排查银企直连风险。今天若<strong class=\"rd-stock\">天融信</strong>开板，<strong class=\"rd-stock\">深信服</strong>和<strong class=\"rd-stock\">绿盟科技</strong>能否继续走强，最能检验这次消息的分量。</p><p>购车补贴扩大到首购家庭，关注整车能否带动动力电池。</p><h2 class=\"story-h\">隔夜市场与昨日 A 股</h2><figure class=\"rgtape pm-tape\"><div class=\"rgcomp\"><b>隔夜外围</b><div class=\"rgbar\"><span>道琼斯</span><i><b style=\"width:1.29%;right:50%;background:#158372\"></b></i><strong style=\"color:#096957\">-0.05%</strong></div><div class=\"rgbar\"><span>纳斯达克</span><i><b style=\"width:15.72%;right:50%;background:#158372\"></b></i><strong style=\"color:#096957\">-0.61%</strong></div><div class=\"rgbar\"><span>费半</span><i><b style=\"width:50.00%;right:50%;background:#158372\"></b></i><strong style=\"color:#096957\">-1.94%</strong></div></div><div class=\"rgcomp\"><b>昨日 A 股</b><div class=\"rgbar\"><span>上证指数</span><i><b style=\"width:6.44%;left:50%;background:#c5543f\"></b></i><strong style=\"color:#b6412a\">+0.25%</strong></div><div class=\"rgbar\"><span>深证成指</span><i><b style=\"width:10.82%;left:50%;background:#c5543f\"></b></i><strong style=\"color:#b6412a\">+0.42%</strong></div><div class=\"rgbar\"><span>创业板指</span><i><b style=\"width:5.93%;left:50%;background:#c5543f\"></b></i><strong style=\"color:#b6412a\">+0.23%</strong></div><div class=\"rgbar\"><span>科创50</span><i><b style=\"width:9.79%;left:50%;background:#c5543f\"></b></i><strong style=\"color:#b6412a\">+0.38%</strong></div><div class=\"rgbar\"><span>中证1000</span><i><b style=\"width:15.72%;left:50%;background:#c5543f\"></b></i><strong style=\"color:#b6412a\">+0.61%</strong></div></div></figure><p>昨天两市成交 11645.60 亿元，比前一天多约 299 亿元。上证指数涨 0.25%，深证成指涨 0.42%，涨停 60 家、跌停 15 家。餐饮涨 7.55%，涨幅高于网络安全的 5.54%。今天把网安排在前面，还有两条依据。网安昨天主力净流入 65.68 亿元，盘后又有了银行排查企业付款系统的具体要求。</p><p>亚太市场方面，日经 225 涨 1.35%，恒生科技指数涨 0.48%。隔夜美国十年期国债收益率在 5.07%。利率居高不下，越依赖远期利润支撑估值的芯片股，对盈利预期的变化越敏感。纳指跌 0.61%，费城半导体指数跌 1.94%，美光跌 4.54%。昨天 A 股的交换设备和光通信刚有一轮上涨，今天若硬件回落，企业安全软件能否独立走强，更能看出资金对这轮安全改造的兴趣。</p><p>伦铜跌 0.37%，线束和电机用铜成本略有缓和。对车企而言，新购补贴能覆盖多少潜在客户，对明年的销量预期影响更直接。</p><details class=\"lr-quotes\"><summary>查看本期报价与来源</summary><p><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=premarket#:~:text=12%20%E6%9C%88%209%20%E6%97%A5%EF%BC%8C%E7%BE%8E%E8%81%94%E5%82%A8%E5%8A%A0%E6%81%AF%2025%20%E4%B8%AA%E5%9F%BA%E7%82%B9\" rel=\"noopener noreferrer\" target=\"_blank\">12 月 9 日，美联储加息 25 个基点</a>，联邦基金利率目标区间为 4.00% 至 4.25%。<a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=premarket#:~:text=12-29%20%E7%BE%8E%E5%80%BA%E6%94%B6%E7%9B%8A%E7%8E%87\" rel=\"noopener noreferrer\" target=\"_blank\">12-29 美债收益率</a>较 12-28，十年期上升 3 个基点。</p><figure><figcaption>外盘截至 06:42:32 · 美债较 12-28</figcaption><div class=\"macro-data\"><div><small>2 年期美债</small><strong>4.85%</strong><span>持平</span></div><div><small>10 年期美债</small><strong>5.07%</strong><span>升 3 个基点</span></div><div><small>纽约原油</small><strong>78.74</strong><span>美元 / 桶</span></div><div><small>伦铜</small><strong>11,874.60</strong><span>美元 / 吨</span></div><div><small>纽约黄金</small><strong>3,555.60</strong><span>美元 / 盎司</span></div><div><small>纽约白银</small><strong>41.38</strong><span>美元 / 盎司</span></div></div></figure><div class=\"macro-cn\"><div><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=premarket#:~:text=12-29%20%E4%B8%AD%E5%9B%BD%E5%9B%BD%E5%80%BA\" rel=\"noopener noreferrer\" target=\"_blank\">12-29 中国国债</a> · 十年期下行 1.43 个基点<div class=\"cn-units\"><span>1 年 1.04%</span><span>10 年 <b>1.53%</b></span><span>30 年 1.91%</span></div></div><div><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=premarket#:~:text=12-29%20%E7%BE%8E%E5%85%83%E5%85%91%E4%BA%BA%E6%B0%91%E5%B8%81%E4%B8%AD%E9%97%B4%E4%BB%B7\" rel=\"noopener noreferrer\" target=\"_blank\">12-29 美元兑人民币中间价</a><div class=\"cn-units\"><span><b>6.7002</b></span><span>较 12-28 人民币升值 15 点</span></div></div><div><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=premarket#:~:text=%E7%BE%8E%E5%85%83%E5%85%91%E4%BA%BA%E6%B0%91%E5%B8%81\" rel=\"noopener noreferrer\" target=\"_blank\">美元兑人民币</a><div class=\"cn-units\"><span>在岸 CNY <b>6.6723</b><small>03:00</small></span><span>离岸 CNH <b>6.6703</b><small>06:41</small></span></div></div></div><p>中国长债利率回落，美国走高。同日美国十年期收益率比中国高 354 个基点。</p></details><h2 class=\"story-h\">星球发酵</h2><h4 class=\"line-h\">网安涨势能否延续，先看企业防护</h4><p>企业财务系统一旦被入侵，银行收到的可能是一笔格式、权限都正常的付款指令。公安部刑侦局提示了这类风险。深圳要求排查银企直连业务后，银行要核验付款授权，企业也有动力加强账号和终端防护。后一个环节直接关系到企业安全厂商的业务。</p><p><strong class=\"rd-stock\">天融信</strong>昨天四连板，<strong class=\"rd-stock\">绿盟科技</strong>涨 13.97%，<strong class=\"rd-stock\">深信服</strong>涨 6.36%。从连板股到做企业防护的同行，网安正处在扩散期。银行增加安全投入的预期此前已经传开。今天这轮排查能否再推高股价，要看<strong class=\"rd-stock\">深信服</strong>能否放量站上 180 元，<strong class=\"rd-stock\">绿盟科技</strong>能否守住昨天的涨幅。</p><div class=\"pm-grid\"><table><thead><tr><th scope=\"col\">观察对象</th><th scope=\"col\">标的</th><th scope=\"col\">今天看什么</th></tr></thead><tbody><tr><td data-col=\"观察对象\">连板股</td><td data-col=\"标的\"><strong class=\"rd-stock\">天融信</strong></td><td data-col=\"今天看什么\">四连板后，开板时有多少买盘愿意接</td></tr><tr><td data-col=\"观察对象\">企业安全</td><td data-col=\"标的\"><strong class=\"rd-stock\">深信服</strong> / <strong class=\"rd-stock\">绿盟科技</strong></td><td data-col=\"今天看什么\">昨天两家都收在开盘价之上，今天看涨势能否延续</td></tr><tr><td data-col=\"观察对象\">支付核验</td><td data-col=\"标的\"><strong class=\"rd-stock\">三未信安</strong> / <strong class=\"rd-stock\">格尔软件</strong></td><td data-col=\"今天看什么\">两家都做密码产品，观察支付安全需求能否带动同业</td></tr></tbody></table></div><p><strong class=\"rd-stock\">天融信</strong>昨晚在异动公告里说明，AI 安全业务收入规模还小，后量子密码产品尚未贡献收入。如果<strong class=\"rd-stock\">天融信</strong>回落而同行继续走强，市场更可能在重估这家公司的盈利前景。若同行高开后也普遍回落，才值得警惕整个板块的买盘在减弱。</p><h4 class=\"line-h\">新购补贴打开首购市场，整车和电池能否一起走强</h4><p>国家发改委、财政部公布的 2027 年方案给新购新能源乘用车单列了一档，按车价补助 6%，每辆最高 1.3 万元。以一辆 15 万元的新车算，没有旧车可换的家庭也能少付 9000 元。这部分过去够不上置换门槛的家庭，是<strong class=\"rd-stock\">比亚迪</strong>等车企争取的新增客户。</p><p><strong class=\"rd-stock\">比亚迪</strong>昨天涨 0.90%，<strong class=\"rd-stock\">宁德时代</strong>跌 1.04%，整车和电池还没形成合力。新规今天才迎来首个完整交易日。<strong class=\"rd-stock\">比亚迪</strong>若放量站上 75.50 元，<strong class=\"rd-stock\">宁德时代</strong>也能从开盘继续走高，说明资金愿意把销量预期往电池需求上推。</p><div class=\"pm-grid\"><table><thead><tr><th scope=\"col\">补贴对象</th><th scope=\"col\">标的</th><th scope=\"col\">影响有多大</th></tr></thead><tbody><tr><td data-col=\"补贴对象\">新能源乘用车</td><td data-col=\"标的\"><strong class=\"rd-stock\">比亚迪</strong> / <strong class=\"rd-stock\">宁德时代</strong></td><td data-col=\"影响有多大\">新购单列一档，整车先受影响，装车量决定电池需求</td></tr><tr><td data-col=\"补贴对象\">扫地、擦窗机器人</td><td data-col=\"标的\"><strong class=\"rd-stock\">科沃斯</strong> / <strong class=\"rd-stock\">石头科技</strong></td><td data-col=\"影响有多大\">补助 15%，每件最多 500 元</td></tr><tr><td data-col=\"补贴对象\">一级能效燃气热水器</td><td data-col=\"标的\"><strong class=\"rd-stock\">万和电气</strong></td><td data-col=\"影响有多大\">先看符合能效要求的机型，和清洁电器分别观察</td></tr></tbody></table></div><p>清洁机器人也进了全国补贴目录。售价 3000 元能省 450 元，售价 5000 元也只省 500 元。<strong class=\"rd-stock\">科沃斯</strong>和<strong class=\"rd-stock\">石头科技</strong>若只有一家走强，先看具体机型的价格带。两家一起放量，才更像市场看好整个品类的销量。</p><h4 class=\"line-h\">两家机床厂连板，精密加工设备股收跌</h4><p><strong class=\"rd-stock\">秦川机床</strong>、<strong class=\"rd-stock\">日发精机</strong>昨天双双两连板，<strong class=\"rd-stock\">宇环数控</strong>跌 1.07%，<strong class=\"rd-stock\">浙海德曼</strong>跌 3.94%。周一收盘跟踪的这四家，昨天开盘后都曾回升，但只有两只连板股能让前一天持有的人继续赚钱。机床已经出现分歧。</p><p>昨晚的产业交流提到<strong class=\"rd-stock\">五洲新春</strong>的丝杠配套有望提速。丝杠厂扩产会增加精密加工设备的需求，但昨天做丝杠的<strong class=\"rd-stock\">五洲新春</strong>只涨 0.85%。今天先看它能否带动机床里掉队的两家回升。若<strong class=\"rd-stock\">秦川机床</strong>开板回落，<strong class=\"rd-stock\">宇环数控</strong>、<strong class=\"rd-stock\">浙海德曼</strong>还在下跌，就要下调设备这条线的优先级。</p><div class=\"pm-grid\"><table><thead><tr><th scope=\"col\">环节</th><th scope=\"col\">标的</th><th scope=\"col\">比较依据</th></tr></thead><tbody><tr><td data-col=\"环节\">机床</td><td data-col=\"标的\"><strong class=\"rd-stock\">秦川机床</strong> / <strong class=\"rd-stock\">日发精机</strong></td><td data-col=\"比较依据\">昨天收在涨停价，今天看开板后的承接</td></tr><tr><td data-col=\"环节\">精密加工</td><td data-col=\"标的\"><strong class=\"rd-stock\">宇环数控</strong> / <strong class=\"rd-stock\">浙海德曼</strong></td><td data-col=\"比较依据\">昨天低开后都有回升，收盘仍低于前收</td></tr><tr><td data-col=\"环节\">丝杠</td><td data-col=\"标的\"><strong class=\"rd-stock\">五洲新春</strong></td><td data-col=\"比较依据\">核对零件厂的进展能否带动设备厂一起走强</td></tr></tbody></table></div><h2 class=\"story-h\">盘面变化</h2><figure aria-label=\"相关板块昨日表现\" class=\"lr-board\"><figcaption>相关板块昨日表现</figcaption><div class=\"lr-grid lr-head\"><span>板块</span><span>昨收涨跌</span><span>主力净额</span></div><div class=\"lr-grid lr-row\"><span>网络安全</span><span class=\"lr-plus\"><i aria-hidden=\"true\" style=\"--m:73.4%\"></i>+5.54%</span><span class=\"lr-plus\">+65.68 亿</span></div><div class=\"lr-grid lr-row\"><span>餐饮</span><span class=\"lr-plus\"><i aria-hidden=\"true\" style=\"--m:100.0%\"></i>+7.55%</span><span class=\"lr-plus\">+4.00 亿</span></div><div class=\"lr-grid lr-row\"><span>通信设备</span><span class=\"lr-plus\"><i aria-hidden=\"true\" style=\"--m:34.4%\"></i>+2.60%</span><span class=\"lr-plus\">+47.79 亿</span></div><div class=\"lr-grid lr-row\"><span>通信</span><span class=\"lr-plus\"><i aria-hidden=\"true\" style=\"--m:31.0%\"></i>+2.34%</span><span class=\"lr-plus\">+49.52 亿</span></div><div class=\"lr-grid lr-row\"><span>CPO概念</span><span class=\"lr-plus\"><i aria-hidden=\"true\" style=\"--m:25.3%\"></i>+1.91%</span><span class=\"lr-plus\">+66.78 亿</span></div><figcaption>东财 12-29 收盘 · 板块间有重叠。</figcaption></figure><p>另一处值得留意的是银行。昨天部分银行股先创阶段新高，国资委提出，在央企负责人考核中给稳市成效突出的企业加分。回购增持的激励更明确了。今天若银行和一批中字头公司同时走强，权重股就有能力拉高指数。届时再对照中证 1000，能看出这轮上涨覆盖了多少中小盘公司。</p><p>昨天还有一组分歧。光通信设备走强，<strong class=\"rd-stock\">锐捷网络</strong>涨 12.34%，<strong class=\"rd-stock\">源杰科技</strong>涨 6.10%，<strong class=\"rd-stock\">中芯国际</strong>跌 1.16%。隔夜美股芯片承压后，若设备和光器件仍能守住昨天的涨幅，国内算力建设的需求就有机会抵消一部分海外估值压力。</p><h2 class=\"story-h\">风险与验证</h2><p>今天最容易误判的是高开。若早盘冲高，收盘时连昨天领涨的<strong class=\"rd-stock\">深信服</strong>、<strong class=\"rd-stock\">绿盟科技</strong>都低于今天开盘，原先持有的人仍可能赚钱，刚参与的人却开始亏损。下一次看这两家能否一起收复失地。</p></div><div class=\"endnote\">仅供研究参考，不构成投资建议。</div><style>.ys-copy[data-read-edition] .rd-meta{line-height:1.85}.ys-copy[data-read-edition] .prose strong.rd-stock{white-space:nowrap}#close .ys-copy[data-read-edition] .prose p strong.rd-stock{color:#103661;font-weight:720}.ys-copy .revision-note{display:inline-block;font-size:12px;line-height:1.8;letter-spacing:0;color:#275ba8;margin:0 0 0 10px;vertical-align:top;max-width:100%;font-weight:500}.ys-copy .revision-note[open]{display:block;margin:3px 0 1px}.revision-note summary{cursor:pointer;display:list-item}.revision-note div{font-weight:400;font-size:14px;line-height:1.7;color:#43597a;margin-top:3px}.revision-note a{color:#1b54b0!important;text-decoration:underline;text-underline-offset:2px}</style></div>",
      "<div class=\"ys-copy\" data-read-edition=\"8de4bb70228e\" data-read-session=\"close\" data-read-source=\"b2e5a94edc0d\"><div class=\"rd-meta\">2026-12-30　/　收盘复盘　·　资讯截至 15:14:03<details class=\"revision-note\"><summary>12 月 30 日修订</summary><div>补充三条主线的收盘反馈。分开核对深信服与网宿科技的条件，并更正秦川机床和万和电气的盘中表现。 <a href=\"report-2026-12-30-close-b2e5a94edc0d.html\" rel=\"noopener noreferrer\" target=\"_blank\">查看收盘复盘原刊</a>　<a href=\"reading-2026-12-30-8de4bb70228e.html?session=close\" rel=\"noopener noreferrer\" target=\"_blank\">本版固定链接</a></div></details></div><div aria-level=\"1\" class=\"rd-title\" role=\"heading\">网安高位分歧，整车和电池走强</div><div class=\"prose\"><p><strong class=\"rd-stock\">天融信</strong>和<strong class=\"rd-stock\">秦川机床</strong>都没能延续涨停。网安仍有同行走强，盘前跟踪的五家机床公司却全部下跌。明天继续跟踪网安，下调机床的优先级。购车补贴公布后，整车和电池同涨，盘前五项观察中只有<strong class=\"rd-stock\">比亚迪</strong>达到确认条件。全市场涨停 41 家、跌停 48 家。</p><p class=\"takeaway\">原四策略组合暂停开仓。</p><h2 class=\"story-h\">今天的资金去了哪里</h2><p>两市成交 12502.06 亿元，放量 856.46 亿元。沪深 300 涨 0.98%，中证 1000 跌 0.92%。银行主力净流入 67.28 亿元，中字头 82 家上涨、17 家下跌。银行和央企支撑了指数，中小盘股的压力更大。</p><section class=\"macro lr-context\"><p>隔夜美国十年期国债收益率在 5.07%，成长股估值仍有压力。今天补贴直接降低购车成本，电池股放量走强，机器人零件的扩产预期却没能让机床股止跌。</p><details class=\"lr-quotes\"><summary>查看本期报价与来源</summary><p><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=close#:~:text=12%20%E6%9C%88%209%20%E6%97%A5%EF%BC%8C%E7%BE%8E%E8%81%94%E5%82%A8%E5%8A%A0%E6%81%AF%2025%20%E4%B8%AA%E5%9F%BA%E7%82%B9\" rel=\"noopener noreferrer\" target=\"_blank\">12 月 9 日，美联储加息 25 个基点</a>，联邦基金利率目标区间为 4.00% 至 4.25%。<a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=close#:~:text=12-29%20%E7%BE%8E%E5%80%BA%E6%94%B6%E7%9B%8A%E7%8E%87\" rel=\"noopener noreferrer\" target=\"_blank\">12-29 美债收益率</a>较 12-28，十年期上升 3 个基点。</p><figure><figcaption>外盘截至 15:14:03 · 美债较 12-28</figcaption><div class=\"macro-data\"><div><small>2 年期美债</small><strong>4.85%</strong><span>持平</span></div><div><small>10 年期美债</small><strong>5.07%</strong><span>升 3 个基点</span></div></div></figure><div class=\"macro-cn\"><div><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=close#:~:text=12-29%20%E4%B8%AD%E5%9B%BD%E5%9B%BD%E5%80%BA\" rel=\"noopener noreferrer\" target=\"_blank\">12-29 中国国债</a> · 十年期下行 1.43 个基点<div class=\"cn-units\"><span>1 年 1.04%</span><span>10 年 <b>1.53%</b></span><span>30 年 1.91%</span></div></div><div><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=close#:~:text=12-30%20%E7%BE%8E%E5%85%83%E5%85%91%E4%BA%BA%E6%B0%91%E5%B8%81%E4%B8%AD%E9%97%B4%E4%BB%B7\" rel=\"noopener noreferrer\" target=\"_blank\">12-30 美元兑人民币中间价</a><div class=\"cn-units\"><span><b>6.6998</b></span><span>较 12-29 人民币升值 4 点</span></div></div><div><a data-issue-source=\"pending\" href=\"reading-2026-12-30-8de4bb70228e.html?session=close#:~:text=%E7%BE%8E%E5%85%83%E5%85%91%E4%BA%BA%E6%B0%91%E5%B8%81\" rel=\"noopener noreferrer\" target=\"_blank\">美元兑人民币</a><div class=\"cn-units\"><span>在岸 CNY <b>6.6631</b><small>15:12</small></span><span>离岸 CNH <b>6.6632</b><small>15:13</small></span></div></div></div><p>中国长债利率回落，美国走高。同日美国十年期收益率比中国高 354 个基点。</p></details></section><figure aria-label=\"同一交易日，哪些板块领涨？\" class=\"lr-board\"><figcaption>同一交易日，哪些板块领涨？</figcaption><div class=\"lr-grid lr-head\"><span>板块</span><span>收盘涨跌</span><span>主力净额</span></div><div class=\"lr-grid lr-row\"><span>固态电池</span><span class=\"lr-minus\"><i aria-hidden=\"true\" style=\"--m:15.8%\"></i>−0.33%</span><span class=\"lr-plus\">+32.92 亿</span></div><div class=\"lr-grid lr-row\"><span>中字头</span><span class=\"lr-plus\"><i aria-hidden=\"true\" style=\"--m:100.0%\"></i>+2.09%</span><span class=\"lr-plus\">+18.72 亿</span></div><figcaption>东财 12-30 收盘 · 板块间有重叠。</figcaption></figure><h4 class=\"line-h\">网安高位分歧，早一天参与差别有多大</h4><p><strong class=\"rd-stock\">天融信</strong>收在 10.43 元，较昨收涨 1.76%。按昨天开盘的 9.24 元算，仍有 12.88% 的涨幅。按今天开盘的 11.02 元算，已经亏了 5.35%。银企直连排查要求明确了，领涨股却没守住早盘涨幅。<strong class=\"rd-stock\">天融信</strong>昨晚提示新业务对业绩贡献有限，同行的涨势也在减弱。</p><p><strong class=\"rd-stock\">深信服</strong>盘中上过 180 元，收盘仅比开盘高一角。<strong class=\"rd-stock\">绿盟科技</strong>跌 2.53%。</p><p>网安仍跑赢大盘，赚钱却更难了。昨晚跟踪的九家公司今天平均涨 1.95%，高于沪深 300。同一批九家公司，昨天全部收涨，今天只剩五家。<strong class=\"rd-stock\">启明星辰</strong>再次封板，<strong class=\"rd-stock\">三未信安</strong>涨 7.98%，同做密码产品的<strong class=\"rd-stock\">格尔软件</strong>却跌 3.47%。强势集中在少数公司，密码产品内部也有分歧。</p><h4 class=\"line-h\">机床的回落比大盘更深</h4><p><strong class=\"rd-stock\">秦川机床</strong>和<strong class=\"rd-stock\">日发精机</strong>双双跌逾 5%，<strong class=\"rd-stock\">宇环数控</strong>跌停。跟踪的五家收盘都低于开盘，较昨收平均跌 5.88%，比中证 1000 多跌近 5 个百分点。<strong class=\"rd-stock\">五洲新春</strong>也跌了 5.62%，昨晚有关丝杠配套提速的消息没带来接力。板块从两家领涨转为普遍走弱。明天若中小盘回暖、这五家仍普遍走低，退潮风险会进一步加大。</p><h4 class=\"line-h\">购车补贴的第一天，整车和电池同涨</h4><p>新购补贴公布后的第一个交易日，<strong class=\"rd-stock\">比亚迪</strong>放量涨 5.30%，<strong class=\"rd-stock\">宁德时代</strong>涨 4.42%。两家高开后都继续上涨，整车的强势传到了动力电池。电池行业有 64 家上涨、42 家下跌。固态电池概念却是跌多涨少。资金更看好能直接受益于新车销量增长的环节。</p><p>同获补贴的清洁电器却有分歧。<strong class=\"rd-stock\">科沃斯</strong>涨 4.21%，<strong class=\"rd-stock\">石头科技</strong>盘中越过 164 元，收盘回到 162.66 元，成交也没放大。<strong class=\"rd-stock\">万和电气</strong>开板后回封，受益的是燃气具补贴。</p><details class=\"rd-more\"><summary>对照盘前判断与收盘表现</summary><div class=\"rd-list yd\"><div class=\"yd-item\"><div class=\"yd-pair\"><b>天融信</b><span>未触发</span></div><div><em>盘前</em><span>昨收 10.25、涨 9.98%、换手 19.84%；守住 9.80 且深信服、网宿科技同步放量；跌破 9.50 或开板放量回落，深信服失守 170.00</span></div><div><em>收盘</em><span>天融信开11.02元、最高11.28元后回落，收10.43元涨1.76%，最低10.24元守住9.80，换手47.87%；深信服涨0.27%收178.10元、量比1.01，网宿科技涨1.35%、量比0.92，均未放量，深信服守住170.00元</span></div></div><div class=\"yd-item\"><div class=\"yd-pair\"><b>深信服</b><span>未触发</span></div><div><em>盘前</em><span>昨收 177.62、涨 6.36%、量比 1.63；站上 180.00 且网安概念维持净流入；跌破 170.00 且量比回落至 1.0 以下</span></div><div><em>收盘</em><span>深信服最高183.00元、收178.10元涨0.27%，未收在180.00上方；最低174.04元未破170.00，量比1.01</span></div></div><div class=\"yd-item\"><div class=\"yd-pair\"><b>比亚迪</b><span>已触发</span></div><p class=\"sig-tag\">趋势视角</p><div><em>盘前</em><span>昨收 74.01、涨 0.90%、量比 1.00；放量站上 75.50 且宁德时代同向转强；跌破 72.50 且电池链继续缩量</span></div><div><em>收盘</em><span>比亚迪收77.93元涨5.30%、量比3.64、交投48.87亿元站上75.50元，宁德时代涨4.42%收215.85元、量比2.04</span></div></div><div class=\"yd-item\"><div class=\"yd-pair\"><b>石头科技</b><span>未触发</span></div><p class=\"sig-tag\">趋势视角</p><div><em>盘前</em><span>昨收 160.00、涨 0.19%、量比 0.53；放量站上 164.00 且科沃斯跟涨；跌破 156.00 且清洁电器无扩散</span></div><div><em>收盘</em><span>石头科技最高166.43元、收162.66元涨1.66%未收在164.00上方，量比0.94未放量，最低160.00元未破156.00；科沃斯涨4.21%</span></div></div><div class=\"yd-item\"><div class=\"yd-pair\"><b>秦川机床</b><span>失效</span></div><div><em>盘前</em><span>昨收 16.08、涨 9.99%、换手 25.25%；守住 15.30 且设备链同伴续强；跌破 15.00 或高换手断板、一线零部件仍不动</span></div><div><em>收盘</em><span>秦川机床收15.26元跌5.10%、最低15.02元、换手20.78%，最高16.58元，未能延续前两日涨停；日发精机跌5.05%、宇环数控跌停，恒立液压跌1.59%、双环传动跌2.17%</span></div></div></div></details></div><div class=\"prose\"><h2 class=\"story-h\">下一交易日看什么</h2><p>明天先看网安。<strong class=\"rd-stock\">绿盟科技</strong>若收回昨天的 17.79 元、<strong class=\"rd-stock\">深信服</strong>收在 180 元上方，而<strong class=\"rd-stock\">天融信</strong>仍弱，说明买盘开始转向同行。若只有<strong class=\"rd-stock\">启明星辰</strong>继续强，今天的分歧就还在扩大。</p><p>机床先看<strong class=\"rd-stock\">宇环数控</strong>、<strong class=\"rd-stock\">浙海德曼</strong>能否和<strong class=\"rd-stock\">秦川机床</strong>一起回升。整车要看<strong class=\"rd-stock\">比亚迪</strong>能否守住 75.50 元，<strong class=\"rd-stock\">宁德时代</strong>回落时电池行业还有多少公司收涨。</p></div><details class=\"rd-more rd-original\"><summary>收盘全文与对照表</summary><div class=\"rd-raw\"><h1>12月30日收盘：网安高位分歧，整车和电池走强</h1>\n<h2>市场背景</h2>\n<h3>结论</h3>\n<p>天融信和秦川机床都没能延续涨停。网安仍有同行走强，盘前跟踪的五家机床公司却全部下跌。明天继续跟踪网安，下调机床的优先级。购车补贴公布后，整车和电池同涨，盘前五项观察中只有比亚迪达到确认条件。全市场涨停 41 家、跌停 48 家。</p>\n<h3>今日盘面</h3><div class=\"sx\"><div class=\"cards\"><div class=\"card\"><b class=\"up\">3,583.57</b><i>上证指数 +0.59%</i></div><div class=\"card\"><b class=\"up\">涨停 41</b><i>跌停 48 家 · 炸板 18 家</i></div><div class=\"card\"><b>12,502 亿</b><i>沪深成交</i></div></div><div class=\"panel\"><h4>指数涨跌</h4><svg role=\"img\" viewbox=\"0 0 700 146\" width=\"100%\"><line stroke=\"#d8d3c2\" stroke-width=\"1\" x1=\"363.0\" x2=\"363.0\" y1=\"4\" y2=\"140\"></line><text fill=\"#252720\" font-size=\"12\" text-anchor=\"end\" x=\"88\" y=\"21\">上证指数</text><rect fill=\"#b23b2e\" height=\"16\" opacity=\".82\" rx=\"2\" width=\"261.0\" x=\"363.0\" y=\"10\"></rect><text fill=\"#ffffff\" font-size=\"12\" text-anchor=\"end\" x=\"616.0\" y=\"22\">+0.59%</text><text fill=\"#6b6857\" font-size=\"12\" text-anchor=\"end\" x=\"694\" y=\"22\">3583.57</text><text fill=\"#252720\" font-size=\"12\" text-anchor=\"end\" x=\"88\" y=\"55\">深证成指</text><rect fill=\"#b23b2e\" height=\"16\" opacity=\".82\" rx=\"2\" width=\"27.3\" x=\"363.0\" y=\"44\"></rect><text fill=\"#b23b2e\" font-size=\"12\" text-anchor=\"start\" x=\"398.3\" y=\"56\">+0.06%</text><text fill=\"#6b6857\" font-size=\"12\" text-anchor=\"end\" x=\"694\" y=\"56\">10324.18</text><text fill=\"#252720\" font-size=\"12\" text-anchor=\"end\" x=\"88\" y=\"89\">创业板指</text><rect fill=\"#2f6b4f\" height=\"16\" opacity=\".82\" rx=\"2\" width=\"83.2\" x=\"279.8\" y=\"78\"></rect><text fill=\"#2f6b4f\" font-size=\"12\" text-anchor=\"end\" x=\"271.8\" y=\"90\">-0.19%</text><text fill=\"#6b6857\" font-size=\"12\" text-anchor=\"end\" x=\"694\" y=\"90\">2195.34</text><text fill=\"#252720\" font-size=\"12\" text-anchor=\"end\" x=\"88\" y=\"123\">科创50</text><rect fill=\"#b23b2e\" height=\"16\" opacity=\".82\" rx=\"2\" width=\"46.7\" x=\"363.0\" y=\"112\"></rect><text fill=\"#b23b2e\" font-size=\"12\" text-anchor=\"start\" x=\"417.7\" y=\"124\">+0.11%</text><text fill=\"#6b6857\" font-size=\"12\" text-anchor=\"end\" x=\"694\" y=\"124\">1217.91</text></svg></div><div class=\"panel\"><h4>近 5 个交易日成交额（亿元）</h4><svg role=\"img\" viewbox=\"0 0 700 150\" width=\"100%\"><line stroke=\"#d8d3c2\" x1=\"54\" x2=\"688\" y1=\"128\" y2=\"128\"></line><rect fill=\"#b9b09a\" height=\"97.6\" rx=\"2\" width=\"81.2\" x=\"76.8\" y=\"30.4\"></rect><text fill=\"#252720\" font-size=\"11\" text-anchor=\"middle\" x=\"117.4\" y=\"25.4\">11,983</text><text fill=\"#6b6857\" font-size=\"11\" text-anchor=\"middle\" x=\"117.4\" y=\"143.0\">12/24</text><rect fill=\"#b9b09a\" height=\"99.9\" rx=\"2\" width=\"81.2\" x=\"203.6\" y=\"28.1\"></rect><text fill=\"#252720\" font-size=\"11\" text-anchor=\"middle\" x=\"244.2\" y=\"23.1\">12,265</text><text fill=\"#6b6857\" font-size=\"11\" text-anchor=\"middle\" x=\"244.2\" y=\"143.0\">12/25</text><rect fill=\"#b9b09a\" height=\"92.4\" rx=\"2\" width=\"81.2\" x=\"330.4\" y=\"35.6\"></rect><text fill=\"#252720\" font-size=\"11\" text-anchor=\"middle\" x=\"371.0\" y=\"30.6\">11,346</text><text fill=\"#6b6857\" font-size=\"11\" text-anchor=\"middle\" x=\"371.0\" y=\"143.0\">12/28</text><rect fill=\"#b9b09a\" height=\"94.8\" rx=\"2\" width=\"81.2\" x=\"457.2\" y=\"33.2\"></rect><text fill=\"#252720\" font-size=\"11\" text-anchor=\"middle\" x=\"497.8\" y=\"28.2\">11,646</text><text fill=\"#6b6857\" font-size=\"11\" text-anchor=\"middle\" x=\"497.8\" y=\"143.0\">12/29</text><rect fill=\"#8a6a3b\" height=\"101.8\" rx=\"2\" width=\"81.2\" x=\"584.0\" y=\"26.2\"></rect><text fill=\"#252720\" font-size=\"11\" text-anchor=\"middle\" x=\"624.6\" y=\"21.2\">12,502</text><text fill=\"#6b6857\" font-size=\"11\" text-anchor=\"middle\" x=\"624.6\" y=\"143.0\">12/30</text></svg></div></div>\n<p>两市成交 12502.06 亿元，放量 856.46 亿元。沪深 300 涨 0.98%，中证 1000 跌 0.92%。银行主力净流入 67.28 亿元，中字头 82 家上涨、17 家下跌。银行和央企支撑了指数，中小盘股的压力更大。</p>\n<p>隔夜美国十年期国债收益率在 5.07%，成长股估值仍有压力。今天补贴直接降低购车成本，电池股放量走强，机器人零件的扩产预期却没能让机床股止跌。</p>\n<h3>发酵对照</h3>\n<h4>网安高位分歧，早一天参与差别有多大</h4>\n<p>天融信收在 10.43 元，较昨收涨 1.76%。按昨天开盘的 9.24 元算，仍有 12.88% 的涨幅。按今天开盘的 11.02 元算，已经亏了 5.35%。银企直连排查要求明确了，领涨股却没守住早盘涨幅。天融信昨晚提示新业务对业绩贡献有限，同行的涨势也在减弱。深信服盘中上过 180 元，收盘仅比开盘高一角。绿盟科技跌 2.53%。</p>\n<p>网安仍跑赢大盘，赚钱却更难了。昨晚跟踪的九家公司今天平均涨 1.95%，高于沪深 300。同一批九家公司，昨天全部收涨，今天只剩五家。启明星辰再次封板，三未信安涨 7.98%，同做密码产品的格尔软件却跌 3.47%。强势集中在少数公司，密码产品内部也有分歧。</p>\n<h4>机床的回落比大盘更深</h4>\n<p>秦川机床和日发精机双双跌逾 5%，宇环数控跌停。跟踪的五家收盘都低于开盘，较昨收平均跌 5.88%，比中证 1000 多跌近 5 个百分点。五洲新春也跌了 5.62%，昨晚有关丝杠配套提速的消息没带来接力。板块从两家领涨转为普遍走弱。明天若中小盘回暖、这五家仍普遍走低，退潮风险会进一步加大。</p>\n<h4>购车补贴的第一天，整车和电池同涨</h4>\n<p>新购补贴公布后的第一个交易日，比亚迪放量涨 5.30%，宁德时代涨 4.42%。两家高开后都继续上涨，整车的强势传到了动力电池。电池行业有 64 家上涨、42 家下跌。固态电池概念却是跌多涨少。资金更看好能直接受益于新车销量增长的环节。</p>\n<p>同获补贴的清洁电器却有分歧。科沃斯涨 4.21%，石头科技盘中越过 164 元，收盘回到 162.66 元，成交也没放大。万和电气开板后回封，受益的是燃气具补贴。</p>\n<h2>题材与驱动</h2>\n<h3>策略复核</h3>\n<p>决策日 2026-12-30 收盘，中证全指连续 118 个交易日收盘低于 MA120，已触发禁止新开仓条件。</p>\n<h2>今日计划与观察名单</h2>\n<h3>明天怎么做</h3>\n<p>计划复核</p>\n<div class=\"table-wrap\"><table>\n<thead>\n<tr>\n<th>方向</th>\n<th>盘前条件</th>\n<th>今日结果</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>天融信</td>\n<td>昨收 10.25、涨 9.98%、换手 19.84%；守住 9.80 且深信服、网宿科技同步放量；跌破 9.50 或开板放量回落，深信服失守 170.00</td>\n<td>天融信开11.02元、最高11.28元后回落，收10.43元涨1.76%，最低10.24元守住9.80，换手47.87%；深信服涨0.27%收178.10元、量比1.01，网宿科技涨1.35%、量比0.92，均未放量，深信服守住170.00元</td>\n<td>未触发</td>\n</tr>\n<tr>\n<td>深信服</td>\n<td>昨收 177.62、涨 6.36%、量比 1.63；站上 180.00 且网安概念维持净流入；跌破 170.00 且量比回落至 1.0 以下</td>\n<td>深信服最高183.00元、收178.10元涨0.27%，未收在180.00上方；最低174.04元未破170.00，量比1.01</td>\n<td>未触发</td>\n</tr>\n<tr>\n<td>比亚迪</td>\n<td>昨收 74.01、涨 0.90%、量比 1.00；放量站上 75.50 且宁德时代同向转强；跌破 72.50 且电池链继续缩量</td>\n<td>比亚迪收77.93元涨5.30%、量比3.64、交投48.87亿元站上75.50元，宁德时代涨4.42%收215.85元、量比2.04</td>\n<td>已触发</td>\n</tr>\n<tr>\n<td>石头科技</td>\n<td>昨收 160.00、涨 0.19%、量比 0.53；放量站上 164.00 且科沃斯跟涨；跌破 156.00 且清洁电器无扩散</td>\n<td>石头科技最高166.43元、收162.66元涨1.66%未收在164.00上方，量比0.94未放量，最低160.00元未破156.00；科沃斯涨4.21%</td>\n<td>未触发</td>\n</tr>\n<tr>\n<td>秦川机床</td>\n<td>昨收 16.08、涨 9.99%、换手 25.25%；守住 15.30 且设备链同伴续强；跌破 15.00 或高换手断板、一线零部件仍不动</td>\n<td>秦川机床收15.26元跌5.10%、最低15.02元、换手20.78%，最高16.58元，未能延续前两日涨停；日发精机跌5.05%、宇环数控跌停，恒立液压跌1.59%、双环传动跌2.17%</td>\n<td>失效</td>\n</tr>\n</tbody>\n</table></div>\n<p>明天先看网安。绿盟科技若收回昨天的 17.79 元、深信服收在 180 元上方，而天融信仍弱，说明买盘开始转向同行。若只有启明星辰继续强，今天的分歧就还在扩大。</p>\n<p>机床先看宇环数控、浙海德曼能否和秦川机床一起回升。整车要看比亚迪能否守住 75.50 元，宁德时代回落时电池行业还有多少公司收涨。</p>\n<p>仅为研究记录，不构成投资建议。</p></div></details><div class=\"endnote\">仅供研究参考，不构成投资建议。</div><style>.ys-copy[data-read-edition] .rd-meta{line-height:1.85}.ys-copy[data-read-edition] .prose strong.rd-stock{white-space:nowrap}#close .ys-copy[data-read-edition] .prose p strong.rd-stock{color:#103661;font-weight:720}.ys-copy .revision-note{display:inline-block;font-size:12px;line-height:1.8;letter-spacing:0;color:#275ba8;margin:0 0 0 10px;vertical-align:top;max-width:100%;font-weight:500}.ys-copy .revision-note[open]{display:block;margin:3px 0 1px}.revision-note summary{cursor:pointer;display:list-item}.revision-note div{font-weight:400;font-size:14px;line-height:1.7;color:#43597a;margin-top:3px}.revision-note a{color:#1b54b0!important;text-decoration:underline;text-underline-offset:2px}</style></div>"
];
    const nodes = contents.map(html => {
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      return tpl.content.firstElementChild;
    });
    if (!nodes.every((node,i) => node && node.dataset.readEdition==='8de4bb70228e' &&
      node.dataset.readSession===sessions[i] && node.querySelector('.prose>p'))) return;
    // The verified article is the source of outbound citations. Text and prices
    // remain visible even when the optional reference list cannot be fetched.
    let refs;
    async function loadSources() {
      const response = await fetch(new URL('reading-2026-12-30-8de4bb70228e.html', location.href), {credentials:'omit',redirect:'error'});
      if (!response.ok) throw Error('Reading source unavailable');
      const bytes = await response.arrayBuffer();
      const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))]
        .map(x => x.toString(16).padStart(2,'0')).join('');
      if (hash !== 'da78842f2a2b2439f6222a45423e556d2ea1878284de6f4d95a9c0854b5acbc4') throw Error('Reading source changed');
      const doc = new DOMParser().parseFromString(new TextDecoder().decode(bytes),'text/html');
      const bindings = [];
      for (const el of nodes) {
        const id = el.dataset.readSession;
        const anchors = doc.querySelectorAll('article#'+id+' .ys-copy[data-read-edition="8de4bb70228e"] .lr-quotes a[href]');
        const selected = el.querySelectorAll('.lr-quotes a[data-issue-source]');
        if (anchors.length!==selected.length) throw Error('Citation count');
        selected.forEach((a,j) => {
          const url = new URL(anchors[j].getAttribute('href'));
          if (url.protocol!=='https:' || anchors[j].textContent!==a.textContent) throw Error('Citation label');
          bindings.push([a,url.href]);
        });
      }
      bindings.forEach(([a,url]) => { a.href = url; delete a.dataset.issueSource; });
    }
    for (const el of nodes) {
      const detail = el.querySelector('details.lr-quotes');
      if (!detail) continue;
      detail.addEventListener('toggle', () => {
        if (detail.open && window.crypto?.subtle && !refs) {
          refs = loadSources().catch(() => { refs = null; });
        }
      });
    }
    targets.forEach((el,i) => {
      const jump = el.querySelector('button.ys-pool-jump');
      if (jump) nodes[i].querySelector('.prose>p').after(jump);
      el.replaceWith(nodes[i]);
    });
  };
  apply();
})();
