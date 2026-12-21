(() => {
 const calendar = document.querySelector('main');
 const summary = document.createElement('main');
 summary.className = 'daily-summary';
 summary.hidden = true;
 summary.innerHTML = `<button type="button" class="summary-back">← 返回月曆</button>
 <h2 tabindex="-1"></h2>
 <details>
  <summary>今日活動</summary>
  <ul class="agenda"></ul>
  <p class="summary-no-activities" hidden>這天沒有已收錄的活動。</p>
 </details>
 <section aria-labelledby="daily-capture-title">
  <h3 id="daily-capture-title">捕捉重點</h3>
  <p class="summary-no-captures" hidden>這天沒有已收錄的捕捉重點。</p>
  <dl></dl>
 </section>`;
 calendar.after(summary);

 // Only encounters from active gameplay. Reward encounters stay in their activity details.
 const wildEncounters = {
  '1 月木守宮經典社群日': ['木守宮'],
  '1 月炭小侍社群日': ['炭小侍'],
  '索羅亞社群日': ['索羅亞'],
  '駒刀小兵社群日': ['駒刀小兵'],
  '冬日假期': ['信使鳥','迷你冰','幾何雪花','假日服飾蔓藤怪','假日服飾帕底亞烏波'],
  '冬季遠足：暖身': ['猴怪','腕力','幕下力士','滑滑小子'],
  '出門釣魚中': ['角金魚','鯉魚王','鐵炮魚','螢光魚','呆呆獸','大舌貝','海星星','暴鯉龍','拉普拉斯','大力鱷','巨牙鯊','吼吼鯨','滴蛛','刺梭魚'],
  '小隕星流星雨：雙子座': ['小隕星（紅色核心）'],
  '《Pokémon Champions》聯名活動': ['小火龍','姆克兒','敲音猴','阿勃梭魯','圓陸鯊'],
  'Twilight Wishes': ['皮皮','海星星','小灰怪','岩狗狗'],
  '萬聖節 2026 Part I': ['高禮帽超音蝠','夜巡靈','萬聖節惡作劇造型波加曼','萬聖節惡作劇造型隨風球'],
  '萬聖節 2026 Part II': ['燭光靈','萬聖節造型木木梟','墓仔狗','慶典造型耿鬼'],
  '熱帶樂園': ['呆呆獸','大舌貝','長翅鷗','懶人獺','卡比獸']
 };

 const heading = summary.querySelector('h2');
 const activitySection = summary.querySelector('details');
 const activityList = summary.querySelector('.agenda');
 const captureList = summary.querySelector('dl');
 let previousView;

 function capturesFor(item,key) {
  if(item.tier === 's5' && ![0,6].includes(parse(key).getUTCDay())) return [];
  const raidRows = item.tier === 'low' ? lowTierByStart[item.start] : tables[item.title];
  const names = [...(raidRows || []).map(row=>row.name),...(wildEncounters[item.title] || [])];
  if(item.kind === 'spotlight' || item.kind === 'raidHour') names.push(...(item.featured || []));
  if(item.title === '熱帶樂園' && key >= '2026-12-04') names.push('毽子草','蓮葉童子','蘑蘑菇','椰蛋樹（阿羅拉）');
  if(item.title === '出門釣魚中' && key >= '2027-01-22') names.push('寶石海星','巨翅飛魚','吼鯨王','輕飄飄','好壞星');
  return names;
 }

 function summaryDate() {
  const key = location.hash.slice('#day='.length);
  if(!location.hash.startsWith('#day=') || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const date = parse(key);
  return !isNaN(date) && dateKey(date) === key ? key : null;
 }

 function showSummary(key) {
  const matches = orderedEvents.filter(({item}) => item.start <= key && key <= item.end);
  const collected = new Map();
  heading.textContent = label(parse(key))+' 當日捕捉摘要';
  activitySection.open = false;
  activitySection.querySelector('summary').textContent = '今日活動（'+matches.length+'）';
  summary.querySelector('.summary-no-activities').hidden = matches.length !== 0;
  activityList.innerHTML = matches.map(({item,index})=>'<li>'+button(item,index,'','',true)+'</li>').join('');
  for(const {item,index} of matches) {
   const activity = activityList.querySelector('[data-event="'+index+'"]');
   activity.onclick = () => showDetail(item);
   for(const name of capturesFor(item,key)) {
    if(!collected.has(name)) collected.set(name,new Map());
    collected.get(name).set(index,item);
   }
  }

  const captures = Array.from(collected,([name,sources])=>({
   name,sources,icons:window.eventRankings?.captureIcons(name,[...sources.values()]) || []
  }));
  captures.sort((a,b)=>b.icons.length-a.icons.length);
  captureList.replaceChildren();
  for(const {name,sources,icons} of captures) {
   const row = document.createElement('div');
   const term = document.createElement('dt');
   term.textContent = name;
   if(icons.length) {
    const group = document.createElement('span');
    group.className = 'summary-ranks';
    group.append(...icons);
    term.append(group);
   }
   const links = document.createElement('dd');
   for(const item of sources.values()) {
    if(links.childNodes.length) links.append(' · ');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'summary-activity-link';
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.textContent = item.title;
    trigger.onclick = () => showDetail(item);
    links.append(trigger);
   }
   row.append(term,links);
   captureList.append(row);
  }
  summary.querySelector('.summary-no-captures').hidden = captures.length !== 0;
  calendar.hidden = true;
  summary.hidden = false;
  window.scrollTo(0,0);
  heading.focus({preventScroll:true});
 }

 function open(trigger) {
  previousView = {trigger,y:window.scrollY,x:$('calendar').scrollLeft};
  history.pushState({dailySummary:true},'', '#day='+trigger.dataset.day);
  showSummary(trigger.dataset.day);
 }
 function route() {
  const key = summaryDate();
  if(key) {
   showSummary(key);
   return;
  }
  if(summary.hidden) return;
  summary.hidden = true;
  calendar.hidden = false;
  if(previousView) {
   previousView.trigger.focus({preventScroll:true});
   $('calendar').scrollLeft = previousView.x;
   window.scrollTo(0,previousView.y);
  }
 }
 summary.querySelector('.summary-back').onclick = () => {
  if(history.state?.dailySummary && previousView) history.back();
  else {
   history.replaceState(null,'',location.pathname+location.search);
   route();
  }
 };
 window.addEventListener('popstate',route);
 window.dailySummary = {open};
 if(summaryDate()) {
  anchor = parse(summaryDate());
  render();
  route();
 }
})();
