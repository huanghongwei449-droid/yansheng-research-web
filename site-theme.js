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
  const pulse=main.querySelector('article#premarket[data-date="2026-12-21"] .rd-primary[data-correction="93173f83cad0"]');
  if(pulse && window.YANSHENG_RELEASE==='b45faa6fb9253a25d0a48b21' && document.querySelector('aside[data-current-session="premarket"]')){
   const col=pulse.querySelector(':scope>.ys-copy');
   if(col && !col.querySelector('.ym-edition')){
    const oldIssue=document.createElement('details'),sm=document.createElement('summary');
    oldIssue.id='ym-morning';oldIssue.className='ym-old';
    sm.textContent='回看 06:57 早报与盘中勘误';
    oldIssue.append(sm,...Array.from(col.childNodes));
    const tmpl=document.createElement('template');tmpl.innerHTML="<section class=\"ym-edition\" aria-label=\"12 月 21 日午间追踪\">\n<div class=\"rd-meta\">2026-12-21　/　午间追踪　·　<a href=\"#ym-morning\">回看盘前 ↓</a></div>\n<div class=\"rd-title\" role=\"heading\" aria-level=\"1\">网安先动，软件、试剂和机器人接力</div>\n<div class=\"prose\">\n<p class=\"lede\">9 点 35 分，安恒信息、三未信安已涨停，近岸蛋白还跌 2.28%。到午间，近岸蛋白和兆威机电也封住涨停。国光电器和用友网络也都封板，前者看新设备出货，后者看客户付费。</p>\n<div class=\"ym-ticker\"><span>上证 <b>+0.35%</b></span><span>深成指 <b>+1.30%</b></span><span>沪深成交 <b>8,999 亿</b></span></div>\n<figure class=\"ym-price\"><figcaption>同一个上午，谁先动了？</figcaption><div class=\"ym-row ym-col\"><span>盘面样本</span><span>走势</span><span>09:35</span><span>10:00</span><span>11:30</span><span>成交额</span></div><div class=\"ym-row\"><a href=\"https://quote.eastmoney.com/sh688023.html\" target=\"_blank\" rel=\"noopener noreferrer\">安恒信息<small>网安</small></a><svg viewBox=\"0 0 76 36\" aria-hidden=\"true\"><path d=\"M1 27H75\" stroke=\"#cbd6e5\"/><polyline points=\"3.00,23.88 3.58,15.84 4.17,9.47 4.75,4.59 5.33,4.59 5.92,4.59 6.50,4.59 7.08,4.59 7.67,4.59 8.25,4.59 8.83,4.59 9.42,4.59 10.00,4.59 10.58,4.59 11.17,4.59 11.75,4.59 12.33,4.59 12.92,4.59 13.50,4.59 14.08,4.59 14.67,4.59 15.25,4.59 15.83,4.59 16.42,4.59 17.00,4.59 17.58,4.59 18.17,4.59 18.75,4.59 19.33,4.59 19.92,4.59 20.50,4.59 21.08,4.59 21.67,4.59 22.25,4.59 22.83,4.59 23.42,4.59 24.00,4.59 24.58,4.59 25.17,4.59 25.75,4.59 26.33,4.59 26.92,4.59 27.50,4.59 28.08,4.59 28.67,4.59 29.25,4.59 29.83,4.59 30.42,4.59 31.00,4.59 31.58,4.59 32.17,4.59 32.75,4.59 33.33,4.59 33.92,4.59 34.50,4.59 35.08,4.59 35.67,4.59 36.25,4.59 36.83,4.59 37.42,4.59 38.00,4.59 38.58,4.59 39.17,4.59 39.75,4.59 40.33,4.59 40.92,4.59 41.50,4.59 42.08,4.59 42.67,4.59 43.25,4.59 43.83,4.59 44.42,4.59 45.00,4.59 45.58,4.59 46.17,4.59 46.75,4.59 47.33,4.59 47.92,4.59 48.50,4.59 49.08,4.59 49.67,4.59 50.25,4.59 50.83,4.59 51.42,4.59 52.00,4.59 52.58,4.59 53.17,4.59 53.75,4.59 54.33,4.59 54.92,4.59 55.50,4.59 56.08,4.59 56.67,4.59 57.25,4.59 57.83,4.59 58.42,4.59 59.00,4.59 59.58,4.59 60.17,4.59 60.75,4.59 61.33,4.59 61.92,4.59 62.50,4.59 63.08,4.59 63.67,4.59 64.25,4.59 64.83,4.59 65.42,4.59 66.00,4.59 66.58,4.59 67.17,4.59 67.75,4.59 68.33,4.59 68.92,4.59 69.50,4.59 70.08,4.59 70.67,4.59 71.25,4.59 71.83,4.59 72.42,4.59 73.00,4.59\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\"/><circle cx=\"5.92\" cy=\"4.59\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"20.50\" cy=\"4.59\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"73.00\" cy=\"4.59\" r=\"1.7\" fill=\"currentColor\"/></svg><span class=\"ym-pos\">+20.01%</span><span class=\"ym-pos\">+20.01%</span><span class=\"ym-pos\">+20.01%</span><b>2.22倍</b></div><div class=\"ym-row\"><a href=\"https://quote.eastmoney.com/sh600588.html\" target=\"_blank\" rel=\"noopener noreferrer\">用友网络<small>企业软件</small></a><svg viewBox=\"0 0 76 36\" aria-hidden=\"true\"><path d=\"M1 27H75\" stroke=\"#cbd6e5\"/><polyline points=\"3.00,26.59 3.58,25.36 4.17,23.87 4.75,24.00 5.33,23.46 5.92,22.37 6.50,22.37 7.08,22.09 7.67,21.28 8.25,21.41 8.83,21.14 9.42,20.87 10.00,21.00 10.58,21.14 11.17,21.00 11.75,20.19 12.33,19.23 12.92,18.69 13.50,18.82 14.08,18.96 14.67,18.96 15.25,18.69 15.83,18.96 16.42,18.42 17.00,17.60 17.58,18.69 18.17,18.96 18.75,19.23 19.33,19.64 19.92,19.23 20.50,19.23 21.08,19.10 21.67,19.37 22.25,19.23 22.83,18.28 23.42,17.73 24.00,17.33 24.58,18.55 25.17,18.55 25.75,18.28 26.33,18.28 26.92,18.69 27.50,18.14 28.08,18.14 28.67,18.42 29.25,18.55 29.83,18.69 30.42,18.96 31.00,19.10 31.58,19.37 32.17,19.91 32.75,19.91 33.33,19.78 33.92,20.05 34.50,20.32 35.08,20.19 35.67,19.91 36.25,19.78 36.83,20.19 37.42,19.91 38.00,19.91 38.58,19.37 39.17,19.37 39.75,19.23 40.33,19.23 40.92,18.96 41.50,18.96 42.08,19.10 42.67,19.23 43.25,19.23 43.83,19.10 44.42,18.69 45.00,18.82 45.58,19.10 46.17,18.96 46.75,18.82 47.33,18.69 47.92,18.82 48.50,18.82 49.08,18.82 49.67,18.82 50.25,18.96 50.83,18.96 51.42,18.42 52.00,18.42 52.58,18.42 53.17,18.14 53.75,18.01 54.33,18.28 54.92,17.87 55.50,17.87 56.08,17.87 56.67,18.01 57.25,18.42 57.83,18.28 58.42,18.28 59.00,18.01 59.58,18.42 60.17,18.42 60.75,17.87 61.33,16.92 61.92,16.78 62.50,16.51 63.08,16.78 63.67,17.05 64.25,16.64 64.83,16.92 65.42,16.64 66.00,15.83 66.58,15.83 67.17,15.83 67.75,15.83 68.33,15.83 68.92,15.83 69.50,15.83 70.08,15.83 70.67,15.83 71.25,15.83 71.83,15.83 72.42,15.83 73.00,15.83\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\"/><circle cx=\"5.92\" cy=\"22.36\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"20.50\" cy=\"19.24\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"73.00\" cy=\"15.82\" r=\"1.7\" fill=\"currentColor\"/></svg><span class=\"ym-pos\">+4.14%</span><span class=\"ym-pos\">+6.93%</span><span class=\"ym-pos\">+9.98%</span><b>4.13倍</b></div><div class=\"ym-row\"><a href=\"https://quote.eastmoney.com/sh688137.html\" target=\"_blank\" rel=\"noopener noreferrer\">近岸蛋白<small>科研试剂</small></a><svg viewBox=\"0 0 76 36\" aria-hidden=\"true\"><path d=\"M1 27H75\" stroke=\"#cbd6e5\"/><polyline points=\"3.00,32.54 3.58,28.49 4.17,30.94 4.75,30.41 5.33,28.60 5.92,29.56 6.50,28.83 7.08,27.85 7.67,26.43 8.25,26.57 8.83,24.88 9.42,25.90 10.00,24.44 10.58,23.18 11.17,22.22 11.75,21.66 12.33,22.10 12.92,22.53 13.50,21.25 14.08,19.78 14.67,18.95 15.25,18.10 15.83,16.57 16.42,18.04 17.00,18.16 17.58,14.92 18.17,13.90 18.75,13.59 19.33,14.61 19.92,10.31 20.50,8.66 21.08,8.04 21.67,10.70 22.25,12.11 22.83,11.03 23.42,13.57 24.00,11.03 24.58,10.76 25.17,10.77 25.75,12.84 26.33,10.60 26.92,8.05 27.50,7.11 28.08,9.11 28.67,10.18 29.25,9.14 29.83,10.18 30.42,10.26 31.00,10.91 31.58,9.20 32.17,8.88 32.75,10.72 33.33,10.34 33.92,9.39 34.50,11.24 35.08,12.31 35.67,12.20 36.25,13.16 36.83,12.32 37.42,11.59 38.00,12.32 38.58,12.44 39.17,11.23 39.75,9.97 40.33,9.12 40.92,7.53 41.50,6.13 42.08,5.45 42.67,5.09 43.25,5.17 43.83,7.61 44.42,6.80 45.00,6.11 45.58,6.59 46.17,7.55 46.75,6.28 47.33,7.09 47.92,7.19 48.50,6.88 49.08,6.96 49.67,5.94 50.25,5.70 50.83,4.60 51.42,4.60 52.00,4.60 52.58,4.60 53.17,4.60 53.75,4.60 54.33,4.60 54.92,4.60 55.50,4.60 56.08,4.60 56.67,4.60 57.25,4.60 57.83,4.60 58.42,4.60 59.00,4.60 59.58,4.60 60.17,4.60 60.75,4.60 61.33,4.60 61.92,4.60 62.50,4.60 63.08,4.60 63.67,4.60 64.25,4.60 64.83,4.60 65.42,4.60 66.00,4.60 66.58,4.60 67.17,4.60 67.75,4.60 68.33,4.60 68.92,4.60 69.50,4.60 70.08,4.60 70.67,4.60 71.25,4.60 71.83,4.60 72.42,4.60 73.00,4.60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\"/><circle cx=\"5.92\" cy=\"29.55\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"20.50\" cy=\"8.65\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"73.00\" cy=\"4.60\" r=\"1.7\" fill=\"currentColor\"/></svg><span class=\"ym-neg\">−2.28%</span><span class=\"ym-pos\">+16.38%</span><span class=\"ym-pos\">+20.00%</span><b>1.83倍</b></div><div class=\"ym-row\"><a href=\"https://quote.eastmoney.com/sz003021.html\" target=\"_blank\" rel=\"noopener noreferrer\">兆威机电<small>微型传动</small></a><svg viewBox=\"0 0 76 36\" aria-hidden=\"true\"><path d=\"M1 27H75\" stroke=\"#cbd6e5\"/><polyline points=\"3.00,24.99 3.58,24.83 4.17,25.70 4.75,26.63 5.33,26.99 5.92,27.49 6.50,26.52 7.08,26.13 7.67,26.02 8.25,25.56 8.83,26.19 9.42,26.16 10.00,26.96 10.58,25.86 11.17,26.08 11.75,25.79 12.33,25.38 12.92,24.62 13.50,24.76 14.08,25.14 14.67,24.95 15.25,25.28 15.83,25.65 16.42,26.05 17.00,26.08 17.58,26.27 18.17,26.64 18.75,25.71 19.33,26.04 19.92,25.43 20.50,25.09 21.08,24.26 21.67,24.49 22.25,24.75 22.83,24.73 23.42,24.70 24.00,25.25 24.58,25.38 25.17,25.38 25.75,25.06 26.33,24.92 26.92,24.51 27.50,24.31 28.08,23.74 28.67,23.92 29.25,23.63 29.83,24.49 30.42,25.09 31.00,25.25 31.58,24.91 32.17,24.86 32.75,24.71 33.33,24.70 33.92,24.87 34.50,25.30 35.08,25.17 35.67,25.22 36.25,24.81 36.83,24.40 37.42,24.80 38.00,23.82 38.58,23.11 39.17,23.48 39.75,22.71 40.33,22.77 40.92,21.00 41.50,20.24 42.08,20.17 42.67,20.31 43.25,20.58 43.83,21.44 44.42,21.62 45.00,21.61 45.58,21.48 46.17,21.67 46.75,22.39 47.33,22.26 47.92,21.51 48.50,22.21 49.08,22.00 49.67,22.08 50.25,21.72 50.83,22.58 51.42,22.24 52.00,22.37 52.58,22.36 53.17,22.44 53.75,22.40 54.33,22.48 54.92,21.96 55.50,22.04 56.08,21.77 56.67,20.54 57.25,20.94 57.83,19.16 58.42,18.91 59.00,19.68 59.58,19.90 60.17,20.13 60.75,19.47 61.33,19.47 61.92,19.58 62.50,19.60 63.08,19.15 63.67,18.11 64.25,16.26 64.83,16.27 65.42,16.21 66.00,17.23 66.58,16.05 67.17,15.80 67.75,15.80 68.33,15.80 68.92,15.80 69.50,15.80 70.08,15.80 70.67,15.80 71.25,15.80 71.83,15.80 72.42,15.80 73.00,15.80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\"/><circle cx=\"5.92\" cy=\"27.49\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"20.50\" cy=\"25.08\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"73.00\" cy=\"15.80\" r=\"1.7\" fill=\"currentColor\"/></svg><span class=\"ym-neg\">−0.44%</span><span class=\"ym-pos\">+1.71%</span><span class=\"ym-pos\">+10.00%</span><b>1.31倍</b></div><div class=\"ym-row\"><a href=\"https://quote.eastmoney.com/sz300666.html\" target=\"_blank\" rel=\"noopener noreferrer\">江丰电子<small>设备零件</small></a><svg viewBox=\"0 0 76 36\" aria-hidden=\"true\"><path d=\"M1 27H75\" stroke=\"#cbd6e5\"/><polyline points=\"3.00,27.00 3.58,27.76 4.17,27.22 4.75,27.73 5.33,27.68 5.92,28.20 6.50,27.93 7.08,28.20 7.67,28.40 8.25,28.90 8.83,29.61 9.42,29.41 10.00,29.76 10.58,29.00 11.17,29.20 11.75,28.74 12.33,28.80 12.92,28.97 13.50,28.59 14.08,28.44 14.67,28.15 15.25,28.79 15.83,29.18 16.42,29.00 17.00,29.20 17.58,29.57 18.17,29.65 18.75,29.59 19.33,29.38 19.92,28.81 20.50,28.58 21.08,28.07 21.67,27.91 22.25,27.63 22.83,27.53 23.42,27.77 24.00,27.59 24.58,27.83 25.17,27.84 25.75,27.55 26.33,27.24 26.92,27.83 27.50,27.38 28.08,27.74 28.67,27.98 29.25,28.13 29.83,28.02 30.42,28.34 31.00,28.07 31.58,28.04 32.17,28.39 32.75,28.51 33.33,28.69 33.92,28.89 34.50,28.67 35.08,28.74 35.67,28.69 36.25,28.43 36.83,28.76 37.42,28.49 38.00,28.14 38.58,28.05 39.17,28.05 39.75,27.64 40.33,27.26 40.92,27.21 41.50,27.04 42.08,27.49 42.67,27.21 43.25,27.48 43.83,27.73 44.42,27.52 45.00,27.69 45.58,28.10 46.17,28.13 46.75,28.34 47.33,28.24 47.92,27.94 48.50,28.13 49.08,28.01 49.67,27.81 50.25,27.74 50.83,27.88 51.42,27.51 52.00,27.09 52.58,27.36 53.17,27.23 53.75,27.24 54.33,26.93 54.92,26.88 55.50,27.08 56.08,26.99 56.67,27.18 57.25,27.24 57.83,27.05 58.42,27.08 59.00,27.16 59.58,26.93 60.17,27.20 60.75,27.01 61.33,26.85 61.92,27.05 62.50,26.72 63.08,26.78 63.67,26.67 64.25,26.24 64.83,26.52 65.42,26.42 66.00,26.72 66.58,26.67 67.17,26.58 67.75,26.48 68.33,26.43 68.92,26.27 69.50,26.22 70.08,25.92 70.67,25.83 71.25,25.70 71.83,25.80 72.42,26.01 73.00,25.74\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\"/><circle cx=\"5.92\" cy=\"28.20\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"20.50\" cy=\"28.58\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"73.00\" cy=\"25.75\" r=\"1.7\" fill=\"currentColor\"/></svg><span class=\"ym-neg\">−1.07%</span><span class=\"ym-neg\">−1.41%</span><span class=\"ym-pos\">+1.12%</span><b>0.98倍</b></div><div class=\"ym-row\"><a href=\"https://quote.eastmoney.com/sh688981.html\" target=\"_blank\" rel=\"noopener noreferrer\">中芯国际<small>晶圆代工</small></a><svg viewBox=\"0 0 76 36\" aria-hidden=\"true\"><path d=\"M1 27H75\" stroke=\"#cbd6e5\"/><polyline points=\"3.00,27.14 3.58,27.89 4.17,27.80 4.75,28.12 5.33,28.38 5.92,28.87 6.50,28.72 7.08,28.54 7.67,28.21 8.25,28.32 8.83,28.22 9.42,27.90 10.00,27.97 10.58,28.00 11.17,28.28 11.75,27.89 12.33,27.95 12.92,28.04 13.50,27.79 14.08,27.99 14.67,28.07 15.25,28.36 15.83,28.59 16.42,28.57 17.00,28.38 17.58,28.72 18.17,28.79 18.75,28.87 19.33,29.17 19.92,29.04 20.50,28.92 21.08,28.72 21.67,28.87 22.25,29.04 22.83,29.05 23.42,28.99 24.00,29.07 24.58,29.16 25.17,29.16 25.75,28.84 26.33,28.77 26.92,28.86 27.50,28.99 28.08,28.93 28.67,29.21 29.25,29.13 29.83,29.14 30.42,29.11 31.00,29.16 31.58,29.25 32.17,29.36 32.75,29.56 33.33,29.41 33.92,29.42 34.50,29.47 35.08,29.47 35.67,29.40 36.25,29.20 36.83,29.31 37.42,29.27 38.00,29.40 38.58,29.37 39.17,29.23 39.75,29.19 40.33,29.12 40.92,29.23 41.50,29.22 42.08,29.41 42.67,29.45 43.25,29.52 43.83,29.59 44.42,29.57 45.00,29.61 45.58,29.62 46.17,29.66 46.75,29.68 47.33,29.68 47.92,29.57 48.50,29.65 49.08,29.79 49.67,29.66 50.25,29.62 50.83,29.64 51.42,29.54 52.00,29.51 52.58,29.54 53.17,29.48 53.75,29.40 54.33,29.35 54.92,29.26 55.50,29.18 56.08,29.12 56.67,29.15 57.25,29.15 57.83,29.09 58.42,29.10 59.00,29.22 59.58,29.24 60.17,29.30 60.75,29.24 61.33,29.02 61.92,29.13 62.50,29.12 63.08,29.06 63.67,29.14 64.25,29.02 64.83,29.02 65.42,29.07 66.00,29.13 66.58,29.11 67.17,29.09 67.75,28.94 68.33,28.87 68.92,28.87 69.50,28.72 70.08,28.55 70.67,28.55 71.25,28.58 71.83,28.49 72.42,28.61 73.00,28.73\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\"/><circle cx=\"5.92\" cy=\"28.87\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"20.50\" cy=\"28.92\" r=\"1.7\" fill=\"currentColor\"/><circle cx=\"73.00\" cy=\"28.74\" r=\"1.7\" fill=\"currentColor\"/></svg><span class=\"ym-neg\">−1.67%</span><span class=\"ym-neg\">−1.71%</span><span class=\"ym-neg\">−1.55%</span><b>1.09倍</b></div><figcaption class=\"ym-cap\">涨跌幅相对上周五收盘。成交额和上周五上午相比，点公司名看行情。</figcaption></figure>\n<p class=\"ym-byline\">股价与板块截至 11:30。午后补看端侧应用、机器人数据和政策原文。<a href=\"#pool-premarket\">盘前观察池</a>保留原计划。</p>\n<p><b>谁涨得快，谁的成交更大？</b>　<a href=\"https://static.cninfo.com.cn/finalpage/2026-08-20/1225486547.PDF#page=3\">国子软件</a>做政务和教育资产管理，午间涨 30%，成交 1.55 亿元。做银行软件的宇信科技涨 19.98%，成交 12.28 亿元。盘前两组星球的可检索正文里，没有直接点名国子软件，只有 1 篇点名宇信科技。</p>\n<h2 class=\"story-h\">银行要改系统，哪笔钱可能更大？</h2>\n<p>「安全与密码」有 16 篇讨论，在盘前细分图排第三。盘前星球讨论已经提到三未信安、电科网安和安恒信息。早报却把银行归到金融，漏看了采购方背后的服务商。</p>\n<p><a href=\"https://static.cninfo.com.cn/finalpage/2026-12-11/1225722531.PDF#page=6\">宇信科技在 12 月 11 日披露的交流记录</a>里估计，银行为改系统做开发、测试和运维的支出，可能远高于购买软硬件的费用。</p>\n<p><a href=\"https://news.microsoft.com/microsoft-responds/2026/12/18/microsoft-responds-to-ai-advances-with-an-accelerated-post-quantum-cryptography-timeline/\">微软在 12 月 18 日宣布</a>，关键产品和服务迁移到混合密码体系的目标，从 2029 年提前到 2027 年底。国内更早就有小额采购。<a href=\"https://www.tf.cn/tfyh/2130235924546908161.html\">四川天府银行 12 月 8 日的招标</a>涉及移动银行改造，预算只有 35 万元。</p>\n<p><b>成交最热的公司，业务走到哪一步？</b>　东财午间涨停池的 79 只股票里，电科网安成交额最高，达 45.84 亿元。但<a href=\"https://static.cninfo.com.cn/finalpage/2026-12-10/1225717006.PDF#page=1\">公司 12 月 10 日披露</a>，抗量子密码新业务当时还没有收入。持续跟踪要看银行招标金额和实际中标人。</p>\n<p class=\"ys-if\">午间网络安全板块 124 家涨、2 家跌。盛邦安全涨 15.92%，数字认证涨 15.68%。若午后两者都跌回 10% 以下，即使几只股票还封板，板块跟进的力度也在减弱。</p>\n<figure class=\"ym-groups\"><figcaption>东财概念板块　·　午间涨幅与上涨面</figcaption><a href=\"https://quote.eastmoney.com/bk/90.BK1132.html\" target=\"_blank\" rel=\"noopener noreferrer\"><span>MLOps</span><i style=\"--n:89.10%\"></i><b>+8.91%</b><span>10 涨 / 0 跌</span></a><a href=\"https://quote.eastmoney.com/bk/90.BK1047.html\" target=\"_blank\" rel=\"noopener noreferrer\"><span>数据安全</span><i style=\"--n:88.50%\"></i><b>+8.85%</b><span>70 涨 / 1 跌</span></a><a href=\"https://quote.eastmoney.com/bk/90.BK0655.html\" target=\"_blank\" rel=\"noopener noreferrer\"><span>网络安全</span><i style=\"--n:68.40%\"></i><b>+6.84%</b><span>124 涨 / 2 跌</span></a><a href=\"https://quote.eastmoney.com/bk/90.BK1629.html\" target=\"_blank\" rel=\"noopener noreferrer\"><span>AI应用</span><i style=\"--n:51.50%\"></i><b>+5.15%</b><span>298 涨 / 14 跌</span></a><a href=\"https://quote.eastmoney.com/bk/90.BK1793.html\" target=\"_blank\" rel=\"noopener noreferrer\"><span>物理AI</span><i style=\"--n:46.40%\"></i><b>+4.64%</b><span>89 涨 / 1 跌</span></a><a href=\"https://quote.eastmoney.com/bk/90.BK1170.html\" target=\"_blank\" rel=\"noopener noreferrer\"><span>AI制药（医疗）</span><i style=\"--n:42.90%\"></i><b>+4.29%</b><span>76 涨 / 8 跌</span></a><figcaption>MLOps 指机器学习运维。概念有重叠，家数分别看。</figcaption></figure>\n<p><b>数据要素也在涨，催化来自哪里？</b>　<a href=\"https://www.nda.gov.cn/sjj/hdjl/yjzq/yjzqform/list/index_pc.html?code=ff808081-a22a1167-01a2-91ce04d0-5e1f\" target=\"_blank\" rel=\"noopener noreferrer\">国家数据局 12 月 20 日公布的数据基础设施建设行动计划征求意见稿</a>，给了网安之外的另一条线索。数据要在不同机构之间流通，得先确认谁能调用、出了问题如何追溯。午间<a href=\"https://quote.eastmoney.com/bk/90.BK1135.html\">数据要素板块</a>涨 5.24%，190 家上涨、8 家下跌。征求意见离开标还有距离，下一步看哪些地方公布预算。</p>\n<h2 class=\"story-h\">AI 应用和物理 AI，谁更快收到钱？</h2>\n<p>盘前两组星球里，17 篇明确提到 GPT‑6.3，14 篇同时谈到机器人、具身或真机等话题。在同一句里提到两者的有 6 篇。<a href=\"https://openai.com/index/introducing-gpt-6-3-astra/\">OpenAI 展示的进步</a>包括识别视频中的细微动作、处理复杂工程图。软件可以先卖给现有用户，机器人还得跨过真机可靠性和成本两关。</p>\n<p><b>企业软件</b>　模型运维板块涨幅居前，10 家股票全部上涨。AI 应用板块有 298 家上涨。沪深两市上午成交额比上周五同期多 7.9%，用友网络和金山办公则达到同期的 4.13 和 4.20 倍。</p>\n<p>企业软件的进展可以从财报里看。<a href=\"https://static.cninfo.com.cn/finalpage/2026-10-31/1225648003.PDF#page=6\">用友网络前三季度</a>的 AI 相关签约金额为 15.4 亿元，AI 相关收入为 7.6 亿元。公司整体仍亏损，接下来要看交付成本能否降下来、客户是否续费。</p>\n<h2 class=\"story-h\">从听懂指令到做完动作，难在哪里？</h2>\n<p><b>端侧应用看什么？</b>　盘前已有讨论把 OpenAI 和消费硬件联系起来。市场流传的明年二季度量产，来自<a href=\"https://www.ithome.com/1/042/393.htm\" target=\"_blank\" rel=\"noopener noreferrer\">12 月 15 日分析师预测</a>，比此前预期推迟一季。能否从尝鲜变成日用，要看耳机、眼镜在弱网下能否听懂指令、及时响应，电池能撑多久。</p>\n<p>国光电器和歌尔股份做声学硬件，中科创达把智能体接入眼镜和家居设备。硬件看追加订单，软件看客户是否愿意付授权费。<a href=\"https://static.cninfo.com.cn/finalpage/2026-12-18/1225732738.PDF#page=1\" target=\"_blank\" rel=\"noopener noreferrer\">国光电器 12 月 18 日披露</a>，前三季度搭载大模型的产品收入占比仍小。该公告未披露与 OpenAI 的供货关系。</p>\n<figure id=\"ym-links\" class=\"ym-groups\"><figcaption>产业环节　·　午间涨幅与成交额倍数</figcaption><a style=\"grid-template-columns:6.6em minmax(1em,1fr) 5.25em 5.4em\" href=\"https://static.cninfo.com.cn/finalpage/2026-12-18/1225732738.PDF#page=1\" target=\"_blank\" rel=\"noopener noreferrer\"><span>国光电器<small style=\"display:block;color:#4a6385;font-size:12px\">耳机眼镜</small></span><i style=\"--n:100.0%\"></i><b>+10.03%</b><span>5.35 倍</span></a><a style=\"grid-template-columns:6.6em minmax(1em,1fr) 5.25em 5.4em\" href=\"https://static.cninfo.com.cn/finalpage/2026-08-21/1225484419.PDF#page=10\" target=\"_blank\" rel=\"noopener noreferrer\"><span>歌尔股份<small style=\"display:block;color:#4a6385;font-size:12px\">声学整机</small></span><i style=\"--n:43.8%\"></i><b>+4.39%</b><span>1.45 倍</span></a><a style=\"grid-template-columns:6.6em minmax(1em,1fr) 5.25em 5.4em\" href=\"https://static.cninfo.com.cn/finalpage/2026-08-26/1225504619.PDF#page=14\" target=\"_blank\" rel=\"noopener noreferrer\"><span>中科创达<small style=\"display:block;color:#4a6385;font-size:12px\">端侧软件</small></span><i style=\"--n:55.2%\"></i><b>+5.54%</b><span>2.14 倍</span></a><a style=\"grid-template-columns:6.6em minmax(1em,1fr) 5.25em 5.4em\" href=\"https://static.cninfo.com.cn/finalpage/2026-10-31/1225646615.PDF#page=4\" target=\"_blank\" rel=\"noopener noreferrer\"><span>海天瑞声<small style=\"display:block;color:#4a6385;font-size:12px\">具身数据</small></span><i style=\"--n:67.6%\"></i><b>+6.78%</b><span>1.33 倍</span></a><a style=\"grid-template-columns:6.6em minmax(1em,1fr) 5.25em 5.4em\" href=\"https://static.cninfo.com.cn/finalpage/2026-08-26/1225505705.PDF#page=28\" target=\"_blank\" rel=\"noopener noreferrer\"><span>索辰科技<small style=\"display:block;color:#4a6385;font-size:12px\">仿真数据</small></span><i style=\"--n:40.9%\"></i><b>+4.10%</b><span>1.33 倍</span></a><figcaption>成交额对比上周五上午。点公司看业务原件。</figcaption></figure>\n<p><b>机器人训练，哪些动作需要实采？</b>　<a href=\"https://nvlabs.github.io/SuperSONIC/\" target=\"_blank\" rel=\"noopener noreferrer\">英伟达 SuperSONIC</a>用真人遥控机器人开门、拉抽屉，导航演示则全部来自仿真。门把手的阻力、抓取时的滑动更考验真机数据，换场景和路线可以在仿真环境先试。</p>\n<p>海天瑞声在做具身数据集，索辰科技提供物理仿真工具。两者午间成交额都约为上周五同期的 1.33 倍。要看客户有没有追加真实场景采集、续购数据或仿真软件，目前没有证据表明它们承接了这次训练。</p>\n<p><b>动作最终要靠零件执行。</b>　<a href=\"https://www.pi.website/pi1\">Physical Intelligence 的 π₁</a>也在测试连续操作。微型传动方向的<a href=\"https://static.cninfo.com.cn/finalpage/2026-08-14/1225475996.PDF#page=15\">兆威机电</a>午间涨停，双环传动涨 7.55%，恒立液压仍在 114 元以下。若午后恒立仍收不回 114 元，就要区分局部零件行情与整条产业链走强。</p>\n<h2 class=\"story-h\">AI 制药的弹性，先体现在科研试剂</h2>\n<p>盘前明确谈 AI 制药、AI 药物发现或 AI 与医药科研的 4 篇都来自同一组，与上面 17 篇没有重叠。更贴近这次行情的一条线索是 <a href=\"https://www.anthropic.com/conjectures\">Anthropic 公布最高 1 亿美元的科研资助计划</a>。模型提出更多假说，实验室要花钱验证，科研试剂与检测服务可能先接到需求。</p>\n<p><a href=\"https://static.cninfo.com.cn/finalpage/2026-08-26/1225503784.PDF#page=9\">义翘神州</a>、百普赛斯和<a href=\"https://static.cninfo.com.cn/finalpage/2026-08-28/1225522137.PDF#page=24\">近岸蛋白</a>上午都触及涨停，药明康德涨2.44%。三家公司是否实际接到相关订单，还要看客户采购和复购。这里跟踪产业变化，不加进交易池。</p>\n<h2 class=\"story-h\">中芯走弱，为什么还要看设备零件？</h2>\n<p>上周五晚至今早，两组星球有 11 篇讨论提到 MATCH。<a href=\"https://www.banking.senate.gov/newsroom/minority/warren-statement-on-passage-of-export-control-bills/\">美参议院通过相关立法</a>后，<a href=\"https://docs.house.gov/floor/Default.aspx?date=2026-12-21\">众院本周清单</a>列出 S.6088。<a href=\"https://docs.house.gov/billsthisweek/20261221/ROS26J83.pdf#page=17\">文本第 17 页</a>把静电吸盘、部分射频电源和阻抗匹配网络列入审查考虑范围。审查有待推进，不能把清单当作已生效的全面禁令。</p>\n<p>若采购和维修受限，晶圆厂要面对备件和扩产的不确定性。能通过客户验证的国内厂商才有替换机会。<a href=\"https://static.cninfo.com.cn/finalpage/2026-09-30/1225591210.PDF#page=14\">江丰电子</a>披露推进静电吸盘项目，<a href=\"https://static.cninfo.com.cn/finalpage/2026-08-31/1225534140.PDF#page=28\">恒运昌</a>的部分射频电源项目仍在验证或试产。两股分别涨1.12%、涨2.44%，上午成交额只有上周五同期的 0.98 和 1.04 倍。</p>\n<p class=\"ys-if\">中芯国际午间报 118.29 元。它能反映晶圆制造端的压力，不能替代零部件厂商的验证进度。电子特气还要看工厂开工率。若扩产推迟，材料用量反而可能放慢。</p>\n<h2 class=\"story-h\">利率还高，铜、油和金给了什么提示？</h2>\n<p><a href=\"https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm\">美联储 12 月 9 日加息 25 个基点</a>，上周五<a href=\"https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&amp;field_tdr_date_value_month=202612\">十年期美债收益率</a>只回落 1 个基点至 4.98%。早间至 11:34，美元兑离岸人民币从 6.7123 降至 6.7109。汇率变化很小，难以解释软件和硬件的涨幅差。若长端利率再抬高，利润要等几年才兑现的公司估值更容易承压。</p>\n<p>11:34 左右，伦铜每吨约 12,111 美元，较上周末报价高约 1.2%。铜矿企业卖价可能提高，电缆厂若接的是固定价合同，采购成本会先上升。同期纽约原油每桶约 81 美元，黄金每盎司约 3,665 美元，都接近周末报价。仅凭这组价格，还看不到能源成本突升或资金集中避险的迹象。</p>\n<p class=\"ym-byline\">数据取自东方财富、新浪财经与腾讯行情。星球统计截至 06:43:36，按去重帖子计。同篇提及只说明话题有关联，文中公司用于对照上午行情。</p>\n</div></section>";
    col.append(tmpl.content.cloneNode(true),oldIssue);
    const head=pulse.querySelector('#pool-premarket>h2.story-h'),sub=pulse.querySelector('#pool-premarket>.desk-label');
    if(head)head.textContent='盘前观察池';
    if(sub)sub.textContent='早间计划回看 · 午间不增补';
   }
   if(col && !col.dataset.noon){
    col.dataset.noon='1';
    const archive=col.querySelector('#ym-morning');
    const anchor=col.querySelector('a[href="#ym-morning"]');
    if(archive && anchor){
     anchor.addEventListener('click',()=>{archive.open=true;});
     if(location.hash==='#ym-morning'||location.hash==='#notice-1221')archive.open=true;
    }
   }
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
