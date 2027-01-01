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
  <div class="summary-notices"></div>
 </section>`;
 calendar.after(summary);

 // Only encounters from active gameplay. Reward encounters stay in their activity details.
 const wildEncounters = {
  ...Object.fromEntries(tourDays.map(item=>[item.title,item.wildNames])),
  '12 月社群日｜12/12': ['六尾','六尾（阿羅拉）','敲音猴','炎兔兒','愛吃豚','小鍛匠','波加曼'],
  '12 月社群日｜12/13': ['索羅亞','駒刀小兵','淚眼蜥','偷兒狐','涼脊龍','圓陸鯊','單首龍'],
  // The sources for these two showers do not state a core colour.
  '小隕星流星雨：獵戶座': ['小隕星'],
  '小隕星流星雨：獅子座': ['小隕星'],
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

 // Dates stated by the source inside a longer event: [first day, last day, names].
 const datedCaptures = {
  '2027 新年活動': [['2026-12-30','2027-01-04',['伽勒爾魔牆人偶','波士可多拉','洗翠冰岩怪']]],
  '熱帶樂園': [['2026-12-04','2026-12-07',['毽子草','蓮葉童子','蘑蘑菇','椰蛋樹（阿羅拉）']]],
  '出門釣魚中': [['2027-01-22','2027-01-25',['寶石海星','巨翅飛魚','吼鯨王','輕飄飄','好壞星']]],
  '曠野週': [
   ['2026-11-11','2026-11-11',['極巨化雷吉斯奇魯']],
   ['2026-11-12','2026-11-12',['極巨化雷吉鐸拉戈']],
   ['2026-11-13','2026-11-13',['極巨化拉帝亞斯','極巨化拉帝歐斯']]
  ],
  '曠野地帶：全球': [
   ['2026-11-14','2026-11-14',['捷克羅姆','酋雷姆（焰白酋雷姆團體戰）']],
   ['2026-11-15','2026-11-15',['萊希拉姆','酋雷姆（闇黑酋雷姆團體戰）']]
  ]
 };
 // CP rows that must not be listed for the whole event.
 const skippedRows = {
  // The legendary rotation is its own event, starting 12/9.
  [championsTitle]: tables[championsRotation].map(row=>row.name),
  // Combined row, replaced by the two dated entries above.
  '曠野地帶：全球': [cpData.kyurem.name]
 };
 // The source gives a period, but not which days each boss appears.
 const unknownDays = new Set([championsRotation,'暗影帝牙盧卡','暗影帕路奇亞']);
 // Both raids are caught as plain Kyurem, so use that name for rankings.
 const rankName = name => name.replace(/（(?:焰白|闇黑)酋雷姆團體戰）$/,'');

 const heading = summary.querySelector('h2');
 const activitySection = summary.querySelector('details');
 const activityList = summary.querySelector('.agenda');
 const captureList = summary.querySelector('dl');
 const captureNotices = summary.querySelector('.summary-notices');
 let previousView;

 // Regular low-tier raids are unconfirmed during Clone Special Raid Day.
 function dayUnknown(item,key) {
  return unknownDays.has(item.title) || (item.tier === 'low' && key === '2026-12-19');
 }

 function activityLink(item) {
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'summary-activity-link';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.textContent = item.title;
  trigger.onclick = () => showDetail(item);
  return trigger;
 }

 function capturesFor(item,key) {
  if(dayUnknown(item,key)) return [];
  if(item.tier === 's5' && ![0,6].includes(parse(key).getUTCDay())) return [];
  const raidRows = item.tier === 'low' ? lowTierByStart[item.start] : tables[item.title];
  const names = [...(raidRows || []).map(row=>row.name),...(wildEncounters[item.title] || [])];
  // Raid Hour titles can name a rotation or raid form, so prefer the catchable names in the table.
  if(item.kind === 'spotlight' || (item.kind === 'raidHour' && !raidRows)) names.push(...(item.featured || []));
  const dated = datedCaptures[item.title] || [];
  const separate = new Set([...(skippedRows[item.title] || []),...dated.flatMap(entry=>entry[2])]);
  const timing = item.start === item.end ? 'date' : 'span';
  const captures = names.filter(name=>!separate.has(name)).map(name=>({name,timing}));
  for(const [from,to,list] of dated) {
   if(from <= key && key <= to) captures.push(...list.map(name=>({name,timing:'date'})));
  }
  return captures;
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
   for(const {name,timing} of capturesFor(item,key)) {
    if(!collected.has(name)) collected.set(name,new Map());
    collected.get(name).set(index,{item,timing});
   }
  }

  const captures = Array.from(collected,([name,sources])=>({
   name,sources,icons:window.eventRankings?.captureIcons(rankName(name),[...sources.values()].map(source=>source.item)) || []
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
   for(const {item} of sources.values()) {
    if(links.childNodes.length) links.append(' · ');
    links.append(activityLink(item));
   }
   row.append(term,links);
   captureList.append(row);
  }
  const unknown = matches.filter(({item})=>dayUnknown(item,key));
  captureNotices.replaceChildren(...unknown.map(({item})=>{
   const notice = document.createElement('p');
   notice.className = 'muted';
   notice.append(activityLink(item),'：當天陣容待確認，詳見活動內容。');
   return notice;
  }));
  summary.querySelector('.summary-no-captures').hidden = captures.length+unknown.length !== 0;
  calendar.hidden = true;
  summary.hidden = false;
  window.scrollTo(0,0);
  heading.focus({preventScroll:true});
 }

 // Only compare text metrics when leaving and returning to the same mobile grid.
 function mobileLayout() {
  if(!mobileView)return null;
  const month = $('calendar').querySelector('.phone-month');
  const label = month?.querySelector('.phone-event-label');
  if(!label)return null;
  const text = getComputedStyle(label);
  return [window.innerWidth,window.innerHeight,window.devicePixelRatio,month.getBoundingClientRect().width,
   text.fontFamily,text.fontSize,text.fontWeight,text.letterSpacing,text.wordSpacing].join('|');
 }

 function open(trigger) {
  previousView = {trigger,y:window.scrollY,x:$('calendar').scrollLeft,layout:mobileLayout()};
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
  const sameLayout = previousView?.trigger.isConnected && previousView.layout===mobileLayout();
  resumeCalendar(sameLayout);
  if(previousView) {
   // The calendar may have been redrawn, so look up the current day button.
   $('calendar').querySelector('[data-day="'+previousView.trigger.dataset.day+'"]')?.focus({preventScroll:true});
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
 window.dailySummary = {
  open,capturesFor,dayUnknown,
  eventKeys:[wildEncounters,datedCaptures,skippedRows].flatMap(Object.keys).concat([...unknownDays])
 };
 if(summaryDate()) {
  anchor = parse(summaryDate());
  render();
  route();
 }
})();
