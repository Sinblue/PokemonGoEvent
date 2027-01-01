const dataUpdatedAt = '2027-01-01T08:08:59+08:00';
const previous = [
 {title:'五星與超級團體戰輪替',short:'團體戰輪替',raid:true,start:'2026-11-16',end:'2026-11-24',time:'11/16 06:00–11/24（截止時間待確認）',summary:'五星為克雷色利亞、達克萊伊，超級團體戰為超級詛咒娃娃。',community:'GO Hub 11/24 頭目頁列 10:00，11/23 週報與 Leek Duck 個別場次列 22:00。',links:[['GO Hub 11/24 頭目頁','https://pokemongohub.net/post/guide/current-go-raids/'],['GO Hub 11/23 週報','https://pokemongohub.net/post/news/this-week-in-pokemon-go-november-23-29-2026/'],['Leek Duck 五星','https://leekduck.com/events/cresselia-darkrai-in-5-star-raid-battles-november-2026/'],['Leek Duck 超級','https://leekduck.com/events/mega-banette-in-mega-raids-november-2026/'],['捕獲 CP 交叉查詢','https://www.hundo-hunter.com/raids'],['詛咒娃娃 CP','https://pokemongohub.net/post/guide/mega-banette-raid-guide/']],cp:[['克雷色利亞','1555–1633','1944–2041','強風'],['達克萊伊','2048–2136','2560–2671','霧'],['詛咒娃娃','1244–1313','1555–1642','霧']]},
 {title:'Twilight Wishes',short:'Twilight Wishes',start:'2026-11-24',end:'2026-11-30',time:'11/24 10:00 ～ 11/30 20:00',summary:'異色海星星與小灰怪出現機率提高。活動 GO Pass 第 10 級解鎖 2 倍捕捉星塵，豪華版為 3 倍。已解鎖的 GO Pass 獎勵可領到 12/2 20:00。',community:'GO Hub 整理了服裝團體戰陣容，包含日之圍巾太陽伊布與月之圍巾月亮伊布。',links:[['官方公告','https://pokemongo.com/news/twilight-wishes-2026'],['GO Hub 攻略','https://pokemongohub.net/post/event/twilight-wishes-2026/']],raidPending:true},
 {title:'代歐奇希斯團體戰時刻',short:'代歐奇希斯',raid:true,start:'2026-11-25',end:'2026-11-25',time:'11/25 18:00–19:00',summary:'普通、攻擊、防禦與速度四種形態登場。',links:[['Leek Duck','https://leekduck.com/events/']],raidPending:true},
 {title:'皮可西超級團體戰日',short:'超級皮可西',raid:true,start:'2026-11-28',end:'2026-11-28',time:'11/28 14:00–17:00',summary:'超級皮可西首次登場。道館最多提供 6 張免費入場券，捕獲的皮可西已解鎖超級等級 1。',links:[['官方公告','https://pokemongo.com/en/news/clefable-super-mega-raid-day-2026']],raidPending:true}
];

const categories={five:'5 星團體戰',three:'3 星團體戰',one:'1 星團體戰',s5:'5 星暗影團體戰',s3:'3 星暗影團體戰',s1:'1 星暗影團體戰',mega:'超級團體戰'};
const decemberUpdate='https://pokemongo.com/zh-Hant/news/monthly-content-update-dec2026';
const leekEvents='https://leekduck.com/events/';
const decemberLinks=[['官方 12 月更新',decemberUpdate],['Leek Duck 時段',leekEvents]];
const januaryUpdate='https://www.pokemongo.com/news/monthly-content-update-jan2027';
const januarySchedule='https://pokemongohub.net/post/event/pokemon-go-january-2027-events/';
const januaryLinks=[['官方 1 月更新',januaryUpdate],['GO Hub 1 月時程',januarySchedule],['Leek Duck 時程',leekEvents]];
const johtoRaidBosses='雷公／炎帝／水君';
const therianRaidBosses='龍捲雲／雷電雲／土地雲（靈獸形態）';
const tropicalAnnouncement='https://pokemongo.com/zh-Hant/news/tropical-paradise-2026';
const inteleonAnnouncement='https://pokemongo.com/zh-Hant/news/gigantamax-inteleon-max-battle-day-2026';
const championsAnnouncement='https://pokemongo.com/zh-Hant/news/pokemon-champions-celebration-event-2026';
const winterHolidayAnnouncement='https://pokemongo.com/zh-Hant/news/winter-holiday-2026';
const winterMarathonAnnouncement='https://pokemongo.com/zh-Hant/news/winter-marathon-warming-up-2027';
const fishingAnnouncement='https://pokemongo.com/zh-Hant/news/gone-fishing-2027';
const froslassAnnouncement='https://pokemongo.com/zh-Hant/news/froslass-super-mega-raid-day-2027';
const cloneRaidDayAnnouncement='https://pokemongo.com/zh-Hant/news/clone-special-raid-day-2026';
const championsTitle='《Pokémon Champions》聯名活動';
const championsRotation='聯名傳說輪替';
const championsRaidLineup='拉帝亞斯、拉帝歐斯、席多藍恩、勾帕路翁、代拉基翁、畢力吉翁、雷吉艾勒奇、雷吉鐸拉戈';
const sources=[['Pokémon GO Hub','https://pokemongohub.net/post/guide/current-go-raids/'],['巴哈姆特 11 月活動首樓','https://forum.gamer.com.tw/C.php?bsn=29659&snA=49328&tnum=2']];
const raid=(start,end,title,bosses,color,time)=>({start,end,title,short:title,bosses,color,time,raid:true,links:sources});
const lowShadow={
 title:'低星暗影團體戰',
 kind:'lowShadow',summary:'12/18 核對的一星與三星暗影頭目。GO Hub 列本期為 12/2 至 1/5，實際換檔以遊戲為準。',
 bosses:{s3:'暗影大岩蛇、暗影拉普拉斯、暗影驚角鹿',s1:'暗影迷你龍、暗影刺球仙人掌、暗影好啦魷'},
 links:[['Leek Duck 當期陣容','https://leekduck.com/raid-bosses/'],['GO Hub 當期陣容','https://pokemongohub.net/post/guide/current-go-raids/']]
};
const rotations=[
 ['2026-10-28','2026-11-03','騎拉帝納（起源）',{five:'騎拉帝納（起源形態）'}],
 ['2026-11-04','2026-11-08','騎拉帝納（別種）',{five:'騎拉帝納（別種形態）'}],
 ['2026-11-09','2026-11-13','蒼響／藏瑪然特',{five:'劍之王蒼響、盾之王藏瑪然特'}],
 ['2026-11-14','2026-11-14','捷克羅姆／焰白酋雷姆',{five:'捷克羅姆、焰白酋雷姆'}],
 ['2026-11-15','2026-11-15','萊希拉姆／闇黑酋雷姆',{five:'萊希拉姆、闇黑酋雷姆'}],
 ['2026-11-16','2026-11-24','克雷色利亞／達克萊伊',{five:'克雷色利亞、達克萊伊',three:'嘎啦嘎啦（阿羅拉）、酷豹、泥偶巨人',one:'喵喵（阿羅拉）、夢妖、哭哭面具（伽勒爾）、沙丘娃',mega:'超級詛咒娃娃'},previous[0].time],
 ['2026-11-25','2026-12-01','代歐奇希斯／超級巨金怪',{five:'代歐奇希斯（普通、攻擊、防禦、速度）',mega:'超級巨金怪'},'11/25 06:00–12/1 22:00']
].map(([start,end,title,bosses,time],index)=>raid(start,end,title,bosses,index%2?'b':'a',time));
rotations[5].cp=previous[0].cp;
rotations[5].community=previous[0].community;
rotations[5].links=previous[0].links;
rotations[6].links=[
 ['GO Hub 11/23 週報','https://pokemongohub.net/post/news/this-week-in-pokemon-go-november-23-29-2026/'],
 ['Leek Duck 五星','https://leekduck.com/events/deoxys-normal-defense-attack-speed-formes-in-5-star-raid-battles-november-2026/'],
 ['Leek Duck 超級','https://leekduck.com/events/mega-metagross-in-mega-raids-november-2026/']
];
const weekends=[
 ['2026-10-31','2026-11-01','暗影土地雲（化身）'],
 ['2026-11-07','2026-11-08','暗影龍捲雲（化身）'],
 ['2026-11-21','2026-11-22','暗影龍捲雲（化身）'],
 ['2026-11-28','2026-11-29','暗影龍捲雲（化身）']
].map(([start,end,title],i)=>raid(start,end,title,{s5:title},i?'b':'a'));
const eventRaidDates=new Set(['2026-11-09','2026-11-14','2026-11-15']);
const decemberRotations=[
 ['2026-12-02','2026-12-08','雷吉鐸拉戈','超級呆殼獸','12/2 06:00–12/8 22:00'],
 ['2026-12-09','2026-12-15',championsRotation,'超級耿鬼','12/9 06:00–12/15 22:00'],
 ['2026-12-16','2026-12-22','鳳王','超級盔甲鳥','12/16 06:00–12/22 22:00'],
 ['2026-12-23','2026-12-29','洛奇亞','超級冰鬼護','12/23 06:00–12/29 22:00'],
 ['2026-12-30','2027-01-05',therianRaidBosses,'超級列陣兵','12/30 06:00–1/5 22:00']
].map(([start,end,five,mega,time],index)=>({
 ...raid(start,end,five,{five,mega},index%2?'a':'b',time),links:decemberLinks
}));
const shadowDialga={
 ...raid('2026-12-02','2027-01-05','暗影帝牙盧卡',{s5:'暗影帝牙盧卡'},'a','12/2 06:00–1/5（輪替截止時間待確認）'),
 summary:'有機會遇見異色。GO Hub 月報列為週末出現。官方只列至 1/5，Leek Duck 當期陣容列 20:00、個別場次列 22:00，GO Hub 暗影頭目表列約 21:30。實際出現日與開場時間請以遊戲內道館為準。',
 links:[['官方 12 月更新',decemberUpdate],['Leek Duck 輪替',leekEvents+'shadow-dialga-in-shadow-raids-december-2026/'],['Leek Duck 當期陣容','https://leekduck.com/raid-bosses/'],['GO Hub 暗影頭目表',sources[0][1]],['GO Hub 12 月月報','https://pokemongohub.net/post/event/pokemon-go-december-2026-events/']]
};
// 2026-12-31 台灣查核。12/29 10:00 只有一星換成新年活動陣容。
const december29Lineup='https://leekduck.com/raids/raid-lineup-december-29-2026.html';
const groupedEvents=[...rotations.filter(item=>!eventRaidDates.has(item.start)),raid('2026-10-28','2026-11-08','超級勾魂眼',{mega:'超級勾魂眼'},'a'),...weekends,
 ...decemberRotations,shadowDialga,
 {
  ...raid('2026-12-29','2026-12-29','三星／一星團體戰',{
   three:'雷丘（阿羅拉）、火爆猴、阿勃梭魯',one:'腕力、妙喵、冰寶、鹽石寶'
  },'low','12/29 一星 06:00–10:00，三星 06:00 起（截止時間待確認）'),
  summary:'10:00 起一星換成新年活動陣容，三星維持不變。Leek Duck 的三星欄列至 20:00，The Silph Road 記錄整批頭目至約 21:30。',
  links:[['Leek Duck 早場陣容',december29Lineup],['Leek Duck 新年首日','https://leekduck.com/raids/new-years-2027.html'],
   ['早場時段紀錄','https://www.reddit.com/r/TheSilphRoad/comments/1yw0pou/raid_boss_rotation_following_the_end_of_the/'],
   ['10:00 後時段紀錄','https://www.reddit.com/r/TheSilphRoad/comments/1yw0y3m/raid_boss_rotation_for_the_new_years_2027_event/']]
 },
 ...[
  ['2026-12-01','2026-12-01','12/1 06:00–10:00','皮可西、老翁龍、詭角鹿','海星星、食夢夢、哥德寶寶、樹枕尾熊',
   'https://www.reddit.com/r/TheSilphRoad/comments/1y9kkg6/raid_bosses_have_changed_following_the_end_of_the/'],
  ['2026-12-08','2026-12-08','12/8 06:00–10:00','椰蛋樹（阿羅拉）、鑽角犀獸、河馬獸','地鼠（阿羅拉）、大舌貝、蔓藤怪、小貓怪',
   'https://www.reddit.com/r/TheSilphRoad/comments/1yf9txy/raid_boss_rotation_following_the_end_of_the/'],
  ['2026-12-15','2026-12-15','12/15 06:00–約 21:30','果然翁、風鈴鈴、勇士雄鷹（洗翠）','勾魂眼、瑪沙那、搬運小匠、哭哭面具',
   'https://getgodex.com/raids'],
  ['2026-12-16','2026-12-22','12/16 06:00–12/22 10:00','隆隆岩（阿羅拉）、三合一磁怪、嘎啦嘎啦（阿羅拉）','卡蒂狗（洗翠）、銅鏡怪、傘電蜥、咚咚鼠',
   'https://leekduck.com/raid-bosses/','12/19 有複製特別團體戰，一般低星頭目當天是否同步出現，以遊戲內道館為準。']
 ].map(([start,end,time,three,one,url,summary])=>({
  ...raid(start,end,'三星／一星團體戰',{three,one},'low',time),summary,
  links:[['輪替紀錄',url],...(summary?[
   ['12/16 陣容備查','https://www.reddit.com/r/TheSilphRoad/comments/1yly1p3/raid_boss_rotation_5star_hooh_4star_mega_skarmory/'],
   ['複製特別團體戰公告',cloneRaidDayAnnouncement]
  ]:[])]
 })),
 ...[
  ['2027-01-06','2027-01-12',null,'超級拉帝歐斯','1/6 06:00–1/12 22:00'],
  ['2027-01-13','2027-01-19',null,'超級拉帝亞斯','1/13 06:00–1/19 22:00'],
  ['2027-01-20','2027-01-26',johtoRaidBosses,'超級大嘴娃','1/20 06:00–1/26 22:00'],
  ['2027-01-27','2027-02-02','萊希拉姆','超級大鋼蛇','1/27 06:00–2/2 22:00']
 ].map(([start,end,five,mega,time],index)=>({...raid(start,end,five||mega,{five,mega},index%2?'b':'a',time),links:januaryLinks})),
 {...raid('2027-01-06','2027-02-02','暗影帕路奇亞',{s5:'暗影帕路奇亞'},'b','1/6 06:00–2/2 22:00'),
  summary:'五星暗影團體戰輪替，有機會遇見異色。',links:januaryLinks},
 previous[1],{...previous[3],kind:'general',title:'皮可西極致超級團體戰日',stripName:'皮可西團體戰日',mobileShortName:'超級皮可西'}];


const tierLabels={five:'5★',low:'3★／1★',s5:'暗影 5★',mega:'超級'};
const megaColor=new Map(groupedEvents.filter(item=>item.color&&item.bosses?.mega)
 .sort((a,b)=>a.start.localeCompare(b.start)).map((item,index)=>[item,index%2?'mega-b':'mega-a']));
const events=groupedEvents.flatMap(item=>{
 if(item.kind==='general'||!item.bosses)return [item];
 const bands=[];
 for(const tier of ['five','s5','mega']){
  const boss=item.bosses[tier];
  if(!boss)continue;
  const color=tier==='mega'?(megaColor.get(item)||'mega-a'):tier==='s5'?'shadow-'+item.color:'five-'+(item.color||'a');
  bands.push({...item,tier,color,stripName:item.color?boss:item.short,
   bosses:{[tier]:boss},title:item.color?boss:item.title,
   cp:item.cp?.filter(row=>tier==='mega'?row[0].includes('詛咒娃娃'):!row[0].includes('詛咒娃娃'))});
 }
 const bosses=Object.fromEntries(['three','one'].filter(tier=>item.bosses[tier]).map(tier=>[tier,item.bosses[tier]]));
 if(Object.keys(bosses).length){
  bands.push({...item,tier:'low',color:'low',stripName:Object.entries(bosses).map(([tier,boss])=>(tier==='three'?'3★ ':'1★ ')+boss).join('　｜　'),title:'三星／一星團體戰',bosses,cp:undefined,community:undefined});
 }
 return bands.flatMap(band=>{
  if(!['five','mega','s5'].includes(band.tier)||band.start>='2026-12-19'||band.end<='2026-12-19')return [band];
  const [startTime,endTime]=band.time.split('–');
  const links=[...band.links,['12/19 輪替暫停公告',cloneRaidDayAnnouncement]];
  return [
   {...band,end:'2026-12-18',time:startTime+'–12/18（12/19 暫停）',links},
   {...band,start:'2026-12-20',time:'12/20–'+endTime+'（12/19 暫停）',links}
  ];
 });
});
const championsFiveStar=events.find(item=>item.title===championsRotation);
championsFiveStar.summary=championsRaidLineup+'於這一週排程輪替，每日陣容待公布。聯名特別背卡僅在 12/14 20:00 活動結束前可取得。';
championsFiveStar.links=[['官方繁中公告',championsAnnouncement],['Leek Duck 輪替',leekEvents+'unannounced-pokemon-in-5-star-raid-battles-december-2026/']];

const maxMonday='https://pokemongohub.net/post/guide/max-monday-schedule/';
const spotlightSource='https://pokemongohub.net/post/guide/spotlight-hour-schedule/';
const officialWild='https://pokemongo.com/zh-Hant/news/into-the-wild-2026';
const maxSchedule=[
 ['2026-10-26','2026-11-01','極巨化勾魂眼','10/26 週一主打時段 06:00–21:00。','https://leekduck.com/events/max-mondays-2026-10-26/'],
 ['2026-11-02','2026-11-08','極巨化腕力','11/2 週一主打時段 06:00–21:00。','https://leekduck.com/events/max-mondays-2026-11-02/'],
 ['2026-11-09','2026-11-13','曠野週','五星團體戰有劍之王蒼響與盾之王藏瑪然特。極巨對戰有拉魯拉絲、腕力。傳說極巨對戰 18:00–19:00：11/11 雷吉斯奇魯、11/12 雷吉鐸拉戈、11/13 拉帝亞斯與拉帝歐斯。',officialWild,'11/9 10:00–11/13 20:00'],
 ['2026-11-16','2026-11-23','巨大足跡','已登場的極巨化寶可夢回歸，傳說與幻之寶可夢除外。11/23 與妙喵輪替重疊。','https://pokemongo.com/zh-Hant/news/dynamax-trails-eternamax-eternatus-2026','11/16 10:00–11/23 20:00'],
 ['2026-11-23','2026-11-29','極巨化妙喵','11/23 週一主打時段 06:00–21:00。','https://leekduck.com/events/max-mondays-2026-11-23/'],
 ['2026-11-30','2026-12-06','極巨化幾何雪花','11/30 週一主打時段 06:00–21:00。','https://leekduck.com/events/max-mondays-2026-11-30/'],
 ['2026-12-07','2026-12-13','極巨化單首龍','12/7 週一主打時段 06:00–21:00。',decemberUpdate],
 ['2026-12-14','2026-12-20','極巨化伊布','12/14 週一主打時段 06:00–21:00。',decemberUpdate],
 ['2026-12-21','2026-12-27','極巨化穿山鼠（阿羅拉）','12/21 週一主打時段 06:00–21:00。',decemberUpdate],
 ['2026-12-28','2027-01-03','極巨化鯉魚王','12/28 週一主打時段 06:00–21:00。',decemberUpdate],
 ['2027-01-04','2027-01-10','極巨化石丸子','1/4 極巨週一，當週能量點 06:00–21:00。',januaryUpdate],
 ['2027-01-11','2027-01-17','極巨化呆呆獸','1/11 極巨週一，當週能量點 06:00–21:00。',januaryUpdate],
 ['2027-01-18','2027-01-24','極巨化好壞星','1/18 極巨週一，當週能量點 06:00–21:00。',januaryUpdate],
 ['2027-01-25','2027-01-31','極巨化大顎蟻','1/25 極巨週一，當週能量點 06:00–21:00。',januaryUpdate]
];

const specialMaxDates=new Set(['2026-11-09','2026-11-16']);
let nextMaxColor=0;
for(const [start,end,title,summary,url,time] of maxSchedule){
 const special=specialMaxDates.has(start);
 events.push({start,end,title,summary,time,kind:special?'general':'max',
  color:special?'general':['max-a','max-b'][nextMaxColor++%2],
  links:special?[['官方公告',url]]:[['活動資料',url],['極巨週一時程',maxMonday]]
 });
}
events.push({
 title:'曠野地帶：全球',start:'2026-11-14',end:'2026-11-15',time:'11/14–11/15 每天 10:00–18:00',
 summary:'11/14 五星團體戰為捷克羅姆與焰白酋雷姆，11/15 為萊希拉姆與闇黑酋雷姆。',
 kind:'general',links:[['官方活動頁','https://pokemongo.com/zh-Hant/gowildarea/global']]
});

events.push(...[
 ['2026-11-05','魔女帽熊寶寶','進化 XP ×2'],
 ['2026-11-19','敲音猴／炎兔兒／淚眼蜥','捕捉糖果 ×2'],
 ['2026-11-26','嗡蝠','捕捉糖果 ×2'],
 ['2026-12-03','膽小蟲','傳送糖果 ×2',decemberUpdate],
 ['2026-12-10','姆克兒','捕捉星星沙子 ×2',decemberUpdate],
 ['2026-12-17','冰寶','進化 XP ×2',decemberUpdate],
 ['2026-12-24','信使鳥','捕捉 XP ×2',decemberUpdate],
 ['2026-12-31','正電拍拍／負電拍拍','捕捉糖果 ×2',decemberUpdate],
 ['2027-01-07','腕力','傳送糖果 ×2',januaryUpdate],
 ['2027-01-14','蘑蘑菇','捕捉星星沙子 ×2',januaryUpdate],
 ['2027-01-21','角金魚／鐵炮魚／螢光魚','進化 XP ×2',januaryUpdate],
 ['2027-01-28','臭鼬噗','捕捉 XP ×2',januaryUpdate]
].map(([start,name,summary,url=spotlightSource])=>({
 start,end:start,title:'聚焦時刻：'+name,stripName:name,summary,time:start.slice(5).replace('-','/')+' 18:00–19:00',
 kind:'spotlight',color:'spotlight',featured:name.split('／'),links:[['聚焦時刻時程',url]]
})));


const raidHourSource='https://pokemongohub.net/post/guide/raid-hour-schedule/';
events.push(...[
 ['2026-11-04','騎拉帝納（別種）'],
 ['2026-11-09','蒼響（劍之王）','曠野週加開場次。','https://pokemongo.com/zh-Hant/news/into-the-wild-2026'],
 ['2026-11-10','藏瑪然特（盾之王）','曠野週加開場次。','https://pokemongo.com/zh-Hant/news/into-the-wild-2026'],
 ['2026-11-18','克雷色利亞／達克萊伊'],
 ['2026-11-25','代歐奇希斯',previous[2].summary,'https://leekduck.com/events/raidhour20261125/'],
 ['2026-12-02','雷吉鐸拉戈',undefined,decemberUpdate],
 ['2026-12-09',championsRotation,'本場五星頭目：'+championsRaidLineup+'。','https://leekduck.com/events/raidhour20261209/'],
 ['2026-12-16','鳳王',undefined,decemberUpdate],
 ['2026-12-23','洛奇亞',undefined,decemberUpdate],
 ['2026-12-30',therianRaidBosses,undefined,decemberUpdate],
 ['2027-01-06','超級拉帝歐斯','本場為超級團體戰，捕獲形態為拉帝歐斯。',januarySchedule],
 ['2027-01-13','超級拉帝亞斯','本場為超級團體戰，捕獲形態為拉帝亞斯。',januarySchedule],
 ['2027-01-20',johtoRaidBosses,undefined,januarySchedule],
 ['2027-01-27','萊希拉姆',undefined,januarySchedule]
].map(([start,name,summary,url])=>({
 start,end:start,title:name+'團體戰時刻',stripName:name,summary,
 time:start.slice(5).replace('-','/')+' 18:00–19:00',kind:'raidHour',color:'raid-hour',
 featured:name===therianRaidBosses?['龍捲雲','雷電雲','土地雲'].map(n=>n+'（靈獸形態）'):name.split('／'),
 links:[['團體戰時刻時程',raidHourSource],...(url?[['場次詳情',url]]:[])]
})));

const $ = id => document.getElementById(id);
const dateKey = date => date.toISOString().slice(0,10);
const parse = key => new Date(key+'T00:00:00Z');
const add = (date,days) => new Date(date.getTime()+days*86400000);
const taipeiDate = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'});
const readTaipeiToday = () => taipeiDate.format(new Date());
let taipeiToday = readTaipeiToday();
let anchor = parse(taipeiToday);
const mobileView = document.documentElement.dataset.layout === 'mobile';
let mode = 'month';
const label = date => dateKey(date).slice(5).replace('-','/');

const filter=$('filter');
for(const [key,name] of Object.entries({...categories,general:'一般活動',communityDay:'社群日',max:"極巨對戰",raidHour:'團體戰時刻',spotlight:'聚焦時刻'})) filter.add(new Option(name,key));
let activeFilter=filter.value;
filter.onchange=()=>{
 // Low-tier shadow raids have a card but no calendar entries, so keep the current filter.
 if(lowShadow.bosses[filter.value]){
  filter.value=activeFilter;
  showDetail(lowShadow);
  return;
 }
 activeFilter=filter.value;
 const preset=presetHiddenGroups[activeFilter];
 if(preset){
  hiddenGroups.clear();
  for(const group of preset)hiddenGroups.add(group);
  syncCategories();
 }
 render();
};


const october='https://pokemongohub.net/post/event/october-2026-events/';
const november='https://pokemongohub.net/post/event/pokemon-go-november-2026-events/';
const news='https://pokemongo.com/news/';
const eventDate=s=>s.slice(5).replace('-','/');
function addEvent(title,start,end,hours,summary,slug,highlights=[],monthSource=october){
 const prefix=eventDate(start)+(start===end?'':'–'+eventDate(end));
 events.push({title,start,end,kind:'general',time:prefix+(hours?' · '+hours:''),summary,highlights,
 links:slug?[['官方公告',news+slug],['月度排程',monthSource]]:[['月度排程',monthSource]]});
}
addEvent('豐收節：採蘋果','2026-09-29','2026-10-05','10:00 起／20:00 結束','主打啃果蟲。','harvest-festival-2026',[['異色首次開放','啃果蟲。']]);
addEvent('豐收節：火箭隊入侵','2026-10-02','2026-10-05','00:00 起／20:00 結束','火箭隊活動，從坂木手中拯救暗影捷克羅姆。','harvest-festival-tgr-2026',[['寶可夢首次登場','暗影捷克羅姆，透過坂木遭遇。'],['異色首次開放','滋汁鼴，透過孵蛋取得。']]);
addEvent('超極巨閃焰王牌極巨對戰日','2026-10-03','2026-10-03','14:00–17:00','主打超極巨化閃焰王牌。','gigantamax-cinderace-max-battle-day-2026',[['寶可夢首次登場','超極巨化閃焰王牌，透過極巨對戰。']]);
addEvent('世界太空週','2026-10-04','2026-10-10','00:00 起／23:59 結束','太空主題活動。','world-space-week-2026',[['特殊造型','太空人皮卡丘。']]);
addEvent('索羅亞社群日','2026-10-10','2026-10-10','14:00–17:00','當天 21:00 前進化索羅亞，可取得會使用突襲的索羅亞克。','communityday-october-2026-zorua',[['特殊背卡','野生索羅亞有機會帶特殊背卡；付費特殊調查包含三次對應遭遇。']]);
addEvent('秋季馬拉松：夥伴健行','2026-10-13','2026-10-19','10:00 起／20:00 結束','GO Pass 等級 10 可解鎖薰香持續兩小時，散步薰香除外。','fall-marathon-buddy-trek-2026',[
 ['寶可夢首次登場','納噬草，透過 GO Pass 任務或一般薰香遭遇。'],
 ['異色機率提高','落雷獸；10/16 10:00 至 10/19 20:00 使用一般薰香時，洗翠卡蒂狗的異色機率也提高。'],
 ['特殊造型','戴馬拉松遮陽帽的皮卡丘，透過免費限時調查取得。']]);
addEvent('黑眼鱷孵化日','2026-10-17','2026-10-17','11:00–17:00','主打黑眼鱷孵化。','sandile-hatch-day-2026',[['異色機率提高','黑眼鱷，透過孵蛋取得。']]);
addEvent('小隕星流星雨：獵戶座','2026-10-19','2026-10-24','17:00 起／23:59 結束','主打小隕星的流星雨活動。','minior-meteor-showers-2026',[['寶可夢首次登場','小隕星。']]);
addEvent('湖之眾神極巨對戰日','2026-10-24','2026-10-24','14:00–17:00','主打極巨化由克希、艾姆利多與亞克諾姆。','dynamax-uxie-mesprit-azelf-max-battle-day-2026',[['寶可夢首次登場','極巨化由克希、艾姆利多與亞克諾姆，透過極巨對戰。']]);
addEvent('萬聖節 2026 Part I','2026-10-27','2026-11-01','10:00 起／10:00 結束','GO Pass 等級 10 解鎖捕捉糖果加倍，等級 20 解鎖捕捉星星沙子加倍；豪華版對應為三倍。','halloween-part-1-2026',[
 ['特殊造型','帽子與短披肩皮卡丘、蝴蝶結來悲茶可在一星團體戰取得；皮卡丘也可透過免費限時調查取得。'],
 ['特殊造型','高禮帽超音蝠在野外出現。']]);
addEvent('水晶燈火靈極致超級團體戰日','2026-10-31','2026-10-31','14:00–17:00','轉動道館轉盤最多可領六張免費團體戰入場券；捕獲後已解鎖超級等級 1。','chandelure-super-mega-raid-day-2026',[
 ['寶可夢首次登場','超級水晶燈火靈，透過極致超級團體戰登場；實際捕獲水晶燈火靈。'],
 ['異色機率提高','水晶燈火靈，限活動的極致超級團體戰遭遇。']]);
addEvent('萬聖節 2026 Part II','2026-11-01','2026-11-05','10:00 起／20:00 結束','超級勾魂眼開放極致超級等級。','halloween-part-2-2026',[
 ['異色首次開放','墓仔狗，可在野外、GO Pass 或田野調查遇到。'],
 ['特殊造型','帽子與短披肩皮卡丘、蝴蝶結來悲茶出現在一星團體戰；萬聖節造型木木梟及慶典造型耿鬼可在野外遇到。']],november);
addEvent('小隕星流星雨：獅子座','2026-11-14','2026-11-19','17:00 起／23:59 結束','小隕星主題流星雨。','minior-meteor-showers-2026',[],november);
addEvent('駒刀小兵社群日','2026-11-21','2026-11-21','14:00–17:00','活動期間孵蛋距離為 1/4。當天 21:00 前將劈斬司令進化成仆斬將軍，可學會仆刀。','communityday-november-2026-pawniard',[
 ['特殊背卡','野生駒刀小兵有機會帶特殊背卡；付費特殊調查包含三次對應遭遇。']],november);
const existingHighlights={
 'Twilight Wishes':[
 ['異色機率提高','海星星、小灰怪。'],
 ['特殊造型','太陽／月亮冠飾皮卡丘出現在一星團體戰；太陽圍巾太陽伊布、月亮圍巾月亮伊布出現在三星團體戰。'],
 ['特殊造型','慶典造型耿鬼與萬聖節造型隨風球，11/26 10:00 到 11/30 20:00 可透過活動田野調查遭遇。']],
 '巨大足跡':[['特殊背卡','活動期間成功捕捉極巨對戰頭目時有機會取得。GO Pass 也提供帶特殊背卡的活動極巨寶可夢遭遇。']],
 '皮可西極致超級團體戰日':[
 ['寶可夢首次登場','超級皮可西，透過極致超級團體戰登場；實際捕獲皮可西。'],
 ['異色機率提高','皮可西，限活動的極致超級團體戰遭遇。']]
};
for(const item of events){
 if(existingHighlights[item.title])item.highlights=existingHighlights[item.title];
 item.links=item.links.filter(([,url])=>!url.includes('forum.gamer.com.tw'));
}
const octoberRotations=[
 ['2026-09-30','2026-10-06','哲爾尼亞斯','超級大食花'],
 ['2026-10-07','2026-10-13','伊裴爾塔爾','超級水箭龜'],
 ['2026-10-14','2026-10-20','帝牙盧卡','超級快龍'],
 ['2026-10-21','2026-10-27','帕路奇亞','超級噴火龍 X／Y']
];
octoberRotations.forEach(([start,end,five,mega],index)=>{
 for(const [tier,title] of [['five',five],['mega',mega]]){
  events.push({start,end,title,tier,raid:true,color:tier+(index%2?'-b':'-a'),bosses:{[tier]:title},links:[['GO Hub 10 月月表',october]]});
 }
});
[
 ['2026-09-28','2026-10-04','極巨化淚眼蜥'],
 ['2026-10-05','2026-10-11','極巨化燒火蚣'],
 ['2026-10-12','2026-10-18','極巨化稚山雀'],
 ['2026-10-19','2026-10-25','極巨化狃拉']
].forEach(([start,end,title],index)=>events.push({start,end,title,kind:'max',color:index%2?'max-b':'max-a',summary:'週一主打日，極巨對戰時段 06:00–21:00。',links:[['GO Hub 10 月月表',october]]}));
const sableyeOctober=events.find(item=>item.title==='極巨化勾魂眼');
const firstNovemberMax=events.find(item=>item.title==='極巨化腕力');
if(sableyeOctober&&firstNovemberMax&&sableyeOctober.color===firstNovemberMax.color){
 for(const item of events.filter(item=>item.kind==='max'&&item.start>='2026-11-01'))item.color=item.color==='max-a'?'max-b':'max-a';
}
const scheduled=(day,name,kind,summary)=>events.push({
 start:'2026-10-'+day,end:'2026-10-'+day,title:name+(kind==='raidHour'?'團體戰時刻':'聚焦時刻'),
 stripName:name,time:'10/'+Number(day)+' 18:00–19:00',kind,color:kind==='raidHour'?'raid-hour':'spotlight',
 summary,links:[['GO Hub 10 月月表',october]]
});
for(const [day,name] of [['07','伊裴爾塔爾'],['14','帝牙盧卡'],['21','帕路奇亞'],['28','騎拉帝納（起源形態）']])scheduled(day,name,'raidHour');
for(const [day,name,bonus] of [['01','橡實果','捕捉 XP ×2'],['08','小灰怪','捕捉糖果 ×2'],['15','童偶熊','傳送糖果 ×2'],['22','睡睡菇','捕捉星星沙子 ×2'],['29','鬼斯','進化 XP ×2']])scheduled(day,name,'spotlight',bonus);
for(const [start,end,title,color] of [
 ['2026-10-03','2026-10-04','暗影雷電雲（化身）','shadow-b'],
 ['2026-10-10','2026-10-11','暗影土地雲（化身）','shadow-a'],
 ['2026-10-17','2026-10-18','暗影土地雲（化身）','shadow-a'],
 ['2026-10-24','2026-10-25','暗影土地雲（化身）','shadow-a']
])events.push({start,end,title,tier:'s5',raid:true,color,links:[['GO Hub 10 月月表',october]]});


const spotlightBonusTags=new Map([
 ['捕捉 XP ×2','捕XP'],
 ['捕捉糖果 ×2','捕糖'],
 ['傳送糖果 ×2','傳糖'],
 ['捕捉星星沙子 ×2','補星'],
 ['進化 XP ×2','進XP']
]);
for(const item of events.filter(event=>event.kind==='spotlight')){
 const tag=spotlightBonusTags.get(item.summary);
 if(!tag)continue;
 const prefix='['+tag+'] ';
 item.stripName=prefix+(item.stripName||item.title);
 item.title=prefix+item.title;
}


events.push(
 {title:'新光三越限定明信片',start:'2026-10-01',end:'2026-12-31',kind:'general',time:'10/1–12/31（起訖時刻未公布）',
  summary:'在全台指定新光三越店點附近旋轉寶可補給站，可蒐集 6 款地區限定遊戲內明信片。',
  links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/2026oct-skmtw']]},
 {title:'Pokémon GO × Duolingo 限時調查',start:'2026-11-17',end:'2026-12-31',kind:'general',time:'11/17 09:00–12/31 23:59',
  summary:'12/21 23:59 前開始 Duolingo 特別任務，12/29 23:59 前在 7 個不同日期各完成至少一堂課並領取優惠代碼。到 Pokémon GO Web Store 兌換後，須在 12/31 23:59 前完成調查並領獎。',
  sections:{other:['可遇到帶特別背卡的皮卡丘、喵喵、聒噪鳥及路卡利歐，有機會遇見異色。']},
  links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/duolingo-2026']]}
);

const decemberSources={
 dates:'https://pokemongo.com/zh-Hant/news/save-the-date-s25',
 community:'https://pokemongo.com/zh-Hant/news/community-day-december-2026',
 meteor:'https://pokemongo.com/news/minior-meteor-showers-2026'
};
events.push(
 {title:'GO Pass：12 月',start:'2026-12-01',end:'2027-01-05',kind:'general',time:'12/1 10:00–1/5 10:00',
  summary:'免費路線可遇見酋雷姆，有機會遇見異色。已解鎖獎勵須於 1/7 10:00 前領取。豪華版達 20 級可領限時孵化器，有效至 1/12 10:00。',
  links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/go-pass-december-2026']]},
 {title:'Daydream Destinations 新賽季開始',mobileShortName:'新賽季',start:'2026-12-01',end:'2026-12-01',kind:'general',time:'12/1 10:00',
  summary:'本賽季至 2027/3/1 10:00。超極巨化千面避役於 12/5 的極巨對戰日登場，Leek Duck 列出 1/23 主打超極巨化顫弦蠑螈，詳見當日場次。',
  links:[['官方賽季公告','https://pokemongo.com/seasons/daydream-destinations']]},
 {title:'GO 對戰聯盟新賽季首週',start:'2026-12-02',end:'2026-12-09',kind:'general',time:'12/2 05:00–12/9 05:00',
  summary:'超級聯盟、高級聯盟與大師聯盟皆開放超級進化寶可夢。勝場獎勵星星沙子 ×4，不含每組對戰結算獎勵。',
  links:[['官方對戰聯盟公告','https://pokemongo.com/news/go-battle-league-daydream-destinations']]},
 {title:'黃昏時分的心願 GO Pass 領獎截止',mobileShortName:'黃昏領獎',start:'2026-12-02',end:'2026-12-02',kind:'general',time:'12/2 20:00',
  summary:'活動與累積 GO 點數於 11/30 20:00 結束，已解鎖的獎勵須在 12/2 20:00 前領取。',
  links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/twilight-wishes-2026']]},
 {title:'熱帶樂園',start:'2026-12-01',end:'2026-12-07',kind:'general',time:'12/1 10:00–12/7 20:00',
  sections:{
   debut:['拳海參首次登場，可透過三星團體戰或活動 GO Pass 遇見，並可學會浸水。'],
   shiny:['拳海參有機會以異色登場。'],
   bonuses:['活動 GO Pass 10 級解鎖團體戰 XP ×2。20 級解鎖探索超級能量 ×5，須曾超級進化呆殼獸，並以呆呆獸、呆殼獸或呆呆王為夥伴。'],
   wild:['可遇見呆呆獸*、大舌貝*、長翅鷗*、懶人獺*，也有機會遇見卡比獸*。','12/4 10:00 起至活動結束，追加毽子草*、蓮葉童子*、蘑蘑菇*，也有機會遇見椰蛋樹（阿羅拉的樣子）*。','* 有機會遇見異色。'],
   raids:['一星：地鼠（阿羅拉的樣子）*、輕飄飄（雌性）*、輕飄飄（雄性）*、沙丘娃*。','三星：拳海參*。','* 有機會遇見異色。'],
   other:['超級呆殼獸可從頂尖級提升至超級頂尖級，並可學會潑冷水＋。部分活動田野調查可獲得呆殼獸超級能量。','活動 GO Pass 獎勵可領至 12/9 20:00。']
  },links:[['官方繁中公告',tropicalAnnouncement],['Leek Duck 場次',leekEvents+'tropical-paradise-2026/']]},
 {title:'超極巨化千面避役極巨對戰日',stripName:'千面避役極巨對戰日',mobileShortName:'極巨千面避役',start:'2026-12-05',end:'2026-12-05',kind:'general',time:'12/5 14:00–17:00',
  sections:{
   shiny:['異色超極巨化千面避役首次開放。'],
   bonuses:['活動期間，能量點增加、刷新更頻繁，能量點極巨粒子 ×8，蒐集上限 1,600，當日最多可進行 3 次特殊交換。','12/5 00:00–17:00，探索獲得極巨粒子 ×2，領取所需探索距離降至 1/4，適用條件見官方公告。','12/5 08:00–12/6 12:00，遠距團體戰上限提高至 20。'],
   raids:['六星極巨對戰：超極巨化千面避役。'],
   other:['付費限時調查與極巨對戰 XP ×2 於 14:00–17:00 生效。調查獎勵為 1 個極巨菇菇、25,000 XP 和 6,400 極巨粒子。']
  },links:[['官方繁中公告',inteleonAnnouncement]]},
 {title:'複製特別團體戰日',mobileShortName:'複製團戰',start:'2026-12-19',end:'2026-12-19',kind:'general',time:'12/19 00:00–23:59（團體戰分時段）',
  summary:'裝甲超夢於 14:00–17:00 登場，捕捉後會學會精神擊破。複製寶可夢在其他指定時段登場。',
  sections:{
   bonuses:['12/19 全天旋轉道館轉盤最多可領 6 張免費團體戰入場券。','12/18 18:00–12/20 17:59，遠距團體戰參與上限提高至 20 次。','12/19 付費入場券加碼：道館轉盤入場券最多 14 張、神奇糖果 XL 掉落機率提高、團體戰 XP ×1.5、星星沙子 ×2。'],
   raids:['約 06:00–14:00、17:00–21:00，一星為複製皮卡丘，三星為複製妙蛙花、複製噴火龍和複製水箭龜。','14:00–17:00，傳說團體戰為裝甲超夢。'],
   other:['本次活動的裝甲超夢與複製寶可夢均無異色。','12/19 暫停當季傳說、超級及暗影團體戰。']
  },links:[['官方繁中公告',cloneRaidDayAnnouncement],['Leek Duck 場次',leekEvents+'clone-special-raid-day-2026/']]},
 {title:championsTitle,stripName:'Pokémon Champions 聯名',start:'2026-12-08',end:'2026-12-14',kind:'general',time:'12/8 10:00–12/14 20:00',
  sections:{
   bonuses:['寶可補給站遇見變隱龍的機率提高。','活動 GO Pass 1 級解鎖 GO 傳送裝置每小時能量 ×7。10 級解鎖捕捉糖果 ×2，與 12 月社群日加碼無法疊加。20 級每場完成的團體戰額外獲得 3,000 XP，豪華版每日最多可從道館轉盤領 2 張免費入場券。'],
   wild:['可遇見小火龍*、姆克兒*、敲音猴*，也有機會遇見阿勃梭魯*、圓陸鯊*。','* 有機會遇見異色。'],
   raids:['一星：寶貝龍、火斑喵、涼脊龍。','三星：雷丘、烈咬陸鯊、轟擂金剛猩。','12/9–12/15 傳說輪替：'+championsRaidLineup+'。每日陣容待公布。特別背卡僅可於聯名活動期間取得。'],
   other:['活動田野調查可取得神奇糖果。已解鎖的活動 GO Pass 獎勵可領至 12/16 20:00。']
  },links:[['官方繁中公告',championsAnnouncement],['Leek Duck 場次',leekEvents+'pokemon-champions-celebration-event-2026/']]},
 {title:'冬日假期',start:'2026-12-22',end:'2026-12-28',kind:'general',time:'12/22 10:00–12/28 20:00',
  sections:{
   debut:['假日服飾蔓藤怪與帕底亞烏波可在野外遇見，假日服飾巨蔓藤與土王會在三星團體戰登場。四種新造型皆有機會遇見異色。'],
   shiny:['異色小炭仔首次開放，可透過一星團體戰遇見。'],
   bonuses:['活動 GO Pass 1 級解鎖孵蛋距離減半，豪華版開禮物可得雙倍星星沙子。20 級解鎖團體戰 XP ×1.5，豪華版每日可從道館轉盤多領 1 張免費入場券。','12/25 10:00 起追加 Pass 課題。12/26 00:00 至 12/28 20:00，GO 點數不限每日累積量。'],
   wild:['野外可遇見戴蝴蝶結的信使鳥*、迷你冰*、幾何雪花* 等，也有機會遇見假日服飾蔓藤怪*與帕底亞烏波*。','* 有機會遇見異色。'],
   raids:['一星：假日服飾咚咚鼠*、假日服飾毛辮羊*、小炭仔*。','三星：節慶裝飾樹才怪*、假日服飾巨蔓藤*、節慶裝飾蟲電寶*、假日服飾土王*。','* 有機會遇見異色。巨蔓藤與土王的捕獲 CP 以同種一般型態數值供參考。'],
   other:['超級冰鬼護可提升至超級頂尖級，並可學會冰凍光束＋。部分活動田野調查會給予冰鬼護超級能量。','活動 GO Pass 獎勵可領至 12/30 20:00。']
  },links:[['官方繁中公告',winterHolidayAnnouncement],['Leek Duck 場次',leekEvents+'winter-holiday-2026/']]},
 {title:'鈴鐺響孵化日',mobileShortName:'鈴鐺響孵化',start:'2026-12-26',end:'2026-12-26',kind:'general',time:'12/26 11:00–17:00',
  summary:'鈴鐺響更常從 2 公里蛋孵出，異色孵出機率提高，旋轉寶可補給站也更容易拿到 2 公里蛋。',
  sections:{
   bonuses:['孵蛋糖果 ×2，孵蛋距離減半。付費票的孵蛋距離為 1/4。這些孵蛋加碼與其他活動或 GO Pass 加碼無法疊加。'],
   other:['免費限時調查獎勵為孵化器與 XP。付費限時調查含星星碎片與 2 個超級孵化器。兩種調查都須在 12/26 17:00 前完成並領獎。']
  },links:[['官方公告','https://pokemongo.com/news/chingling-hatch-day-2026']]}
);
for(const [start,end,time] of [
 ['2026-12-15','2026-12-21','12/15 10:00–12/21 20:00'],
 ['2027-01-12','2027-01-18','1/12 10:00–1/18 20:00'],
 ['2027-01-26','2027-02-01','1/26 10:00–2/1 20:00'],
 ['2027-02-16','2027-02-21','2/16 10:00–2/21 20:00']
]){
 events.push({title:'自選路線限時調查',start,end,kind:'general',time,
  summary:'可從探索、捕捉或對戰選一條路線，各有不同課題與加碼。須在期限前完成課題及領獎，截止時區以領取調查時所在地為準。',
  ...(start==='2026-12-15'?{sections:{bonuses:['探索：活動期間放入孵化器的蛋，孵化距離減半。','捕捉：以 Nice 或以上的投球捕捉，可獲得額外糖果。','對戰：擊敗 GO 火箭隊手下可獲得額外神秘零件。']}}:{}),
  links:[['官方公告','https://pokemongo.com/news/choose-your-path-daydream-destinations-2026'],
   ...(start==='2026-12-15'?[['Leek Duck 路線與課題',leekEvents+'choose-your-path-daydream-destinations-2026-12-15/']]:[])]});
}
for(const [label,date,time,summary,url] of [
 ['11 月','2026-12-03','12/3 10:00','11 月 GO Pass 點數累積於 12/1 10:00 結束。','https://pokemongo.com/en/news/go-pass-november-2026'],
 ['熱帶樂園','2026-12-09','12/9 20:00','熱帶樂園活動與 GO 點數累積於 12/7 20:00 結束。',tropicalAnnouncement],
 ['聯名慶典','2026-12-16','12/16 20:00','Pokémon Champions 聯名活動與 GO 點數累積於 12/14 20:00 結束。',championsAnnouncement],
 ['冬日假期','2026-12-30','12/30 20:00','冬日假期活動與 GO 點數累積於 12/28 20:00 結束。',winterHolidayAnnouncement],
 ['12 月','2027-01-07','1/7 10:00','12 月 GO Pass 點數累積於 1/5 10:00 結束。','https://pokemongo.com/zh-Hant/news/go-pass-december-2026'],
 ['1 月','2027-02-04','2/4 10:00','1 月 GO Pass 點數累積於 2/2 10:00 結束。豪華版亮晶晶首飾於 2/7 23:59 到期。','https://pokemongo.com/zh-Hant/news/go-pass-january-2027'],
 ['冬季遠足','2027-01-13','1/13 20:00','冬季遠足 GO Pass 點數累積於 1/11 20:00 結束。',winterMarathonAnnouncement],
 ['出門釣魚中','2027-01-27','1/27 20:00','出門釣魚中 GO Pass 點數累積於 1/25 20:00 結束。',fishingAnnouncement]
]){
 events.push({title:label+' GO Pass 領獎截止',mobileShortName:label.endsWith(' 月')?'Pass 領獎':label+'領獎',start:date,end:date,kind:'general',time,summary,links:[['官方公告',url]]});
}
events.push({title:'2027 新年活動',start:'2026-12-29',end:'2027-01-04',kind:'general',time:'12/29 10:00–1/4 20:00',
 sections:{
  bonuses:['田野調查與限時調查的異色凱西、長尾怪手和球球海獅機率提高。'],
  raids:['一星：戴著派對禮帽的皮卡丘、戴著蝴蝶結的胖丁、戴著新年裝飾品的咕咕，皆有機會遇見異色。','三星（12/30 06:00–1/4 20:00）：伽勒爾魔牆人偶、波士可多拉、洗翠冰岩怪。'],
  other:['限時調查三選一：投曲球可遇見凱西與伽勒爾魔牆人偶，轉補給站可遇見長尾怪手與沙奈朵，捕捉時用樹果可遇見象牙豬與球球海獅。1/4 20:00 前須完成並領獎。','田野調查可獲得 2,027 星星沙子，或遇見凱西、長尾怪手和球球海獅。','活動 2 公里蛋包含利歐路、毒電嬰、小卡比獸與其他幼年寶可夢，完整名單見官方公告。','12/30 02:00 起，保證亮晶晶交換上限由 45 提高至 55。自 2021 年或更早就存放在寶可夢盒內的寶可夢，符合條件且未達上限時，交換可保證亮晶晶。']
 },links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/new-years-2027'],['Leek Duck 場次',leekEvents+'new-years-2027/'],['Leek Duck 12/30 起團體戰','https://leekduck.com/raids/new-years-2027-therian-formes.html']]});
// 2026-12-27 台灣查核
events.push(
 {title:'GO Pass：1 月',start:'2027-01-05',end:'2027-02-02',kind:'general',time:'1/5 10:00–2/2 10:00',
  summary:'免費路線可遇見萊希拉姆，有機會遇見異色。1/30、1/31 每日 GO 點數無上限。已解鎖獎勵可領至 2/4 10:00。',
  sections:{bonuses:['1 級增加友誼升級 XP，團體戰友誼傷害加成加倍。','25 級每日可開 40 份、轉得 125 份友情禮物，包包可多放 10 份。豪華版分別為 50、150、20 份。','50 級散步小薰香時間加倍，75 級增加孵蛋星星沙子與 XP。'],other:['豪華版亮晶晶首飾於 2/7 23:59 到期。']},
  links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/go-pass-january-2027']]},
 {title:'超極巨化千面避役極巨對戰補償場',mobileShortName:'千面避役補償',start:'2027-01-17',end:'2027-01-17',kind:'general',time:'1/17 14:00–17:00',
  summary:'補辦 12/5 受技術問題影響的場次，限 GMT+8 至 GMT+14，包含台灣。',
  sections:{bonuses:['能量點增加且刷新加快，全部開放超極巨對戰。能量點極巨粒子 ×8，每日蒐集上限 1,600，當天最多 3 次特殊交換。','1/17 00:00–17:00 探索極巨粒子 ×2、距離縮至 1/4，須先領完「看看附近」可領的粒子。','1/17 08:00–17:00 遠距團體戰每日上限提高至 20 次。'],
   raids:['六星極巨對戰：超極巨化千面避役。'],other:['受影響地區原購票者會自動收到補發的入場券、限時調查與加碼，未購票者無法補買。']},
  links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/gmax-inteleon-returns'],['Leek Duck 補償場',leekEvents+'gigantamax-inteleon-max-battle-day-makeup/']]},
 {title:'超極巨化顫弦蠑螈極巨對戰日',mobileShortName:'極巨顫弦蠑螈',start:'2027-01-23',end:'2027-01-23',kind:'general',time:'1/23 14:00–17:00（官方時間待確認）',
  summary:'官方已公布日期。主打、時段與加碼依 Leek Duck，待官方確認。',
  sections:{shiny:['有機會遇見異色。'],bonuses:['能量點增加且刷新加快，全部開放超極巨對戰。能量點極巨粒子 ×8，每日蒐集上限 1,600，當天最多 3 次特殊交換。','1/23 00:00–17:00 探索極巨粒子 ×2、距離縮至 1/4，須先領完「看看附近」可領的粒子。','1/23 08:00–1/24 12:00 遠距團體戰每日上限提高至 20 次。'],
   raids:['六星極巨對戰：超極巨化顫弦蠑螈。擊敗後才會知道是高調或低調的樣子。']},
  links:[['官方日期公告',decemberSources.dates],['Leek Duck 場次',leekEvents+'gigantamax-toxtricity-max-battle-day-2027/']]}
);
for(const [date,title,kind,time,url] of [
 ['2027-01-30','極致超級團體戰日','general','1/30 14:00–17:00',leekEvents],
 ['2027-02-06','2 月社群日','communityDay','2/6 14:00–17:00',leekEvents+'february-communityday2027/'],
 ['2027-02-13','團體戰日','general','2/13 14:00–17:00',leekEvents+'raid-day-february-2027/']
]){
 events.push({title,start:date,end:date,kind,time:time+'（Leek Duck，官方時間待確認）',
  summary:'官方已公布日期，主打寶可夢與加碼待公布。',
  links:[['官方日期公告',decemberSources.dates],['Leek Duck',url]]});
}
events.push({title:'雪妖女極致超級團體戰日',mobileShortName:'超級雪妖女',start:'2027-01-09',end:'2027-01-09',kind:'general',time:'1/9 14:00–17:00',
 sections:{
  debut:['超級雪妖女首次登場，可解鎖超級頂尖級並使用冰屬性「氣象球＋」。'],
  bonuses:['旋轉道館轉盤最多可領 6 張免費入場券，異色雪妖女出現機率提高。','1/9 08:00 至 1/10 12:00 遠距團體戰上限提高至 20 次。'],
  raids:['超級雪妖女。捕獲時為雪妖女，已解鎖第 1 級超級等級。'],
  other:['限時調查可遇見黑魯加並獲得 1 張特級對戰入場券。','全球大挑戰為 1/9 09:00 至 1/10 12:00。依解鎖結果，超級雪妖女於 1/12 04:00 至 1/25 04:00 獲得招式或 CP 加成。']
 },links:[['官方繁中公告',froslassAnnouncement],['Leek Duck 場次',leekEvents+'froslass-super-mega-raid-day-2027/']]});
events.push({title:'1 月木守宮經典社群日',mobileShortName:'木守宮',start:'2027-01-02',end:'2027-01-02',kind:'communityDay',time:'1/2 14:00–17:00',
 sections:{
  bonuses:['活動期間捕捉 XP ×3，普通薰香持續 3 小時。14:00–21:00，普通誘餌模組持續 1 小時，並更容易吸引木守宮。'],
  wild:['木守宮大量出現，有機會遇見異色或帶特別背卡的木守宮。'],
  other:['1/2 14:00–21:00 將森林蜥蜴進化，可獲得學會「瘋狂植物」的蜥蜴王。']
 },links:[['官方繁中公告','https://www.pokemongo.com/zh-Hant/news/communitydayclassic-treecko-jan-2027'],['Leek Duck 場次',leekEvents+'january-communitydayclassic2027/']]});
events.push(
 {title:'1 月炭小侍社群日',mobileShortName:'炭小侍',start:'2027-01-16',end:'2027-01-16',kind:'communityDay',time:'1/16 14:00–17:00',
  sections:{
   bonuses:['14:00–17:00 捕捉星星沙子 ×3、糖果 ×2。等級 31 以上捕捉獲得糖果 XL 的機率 ×2，普通薰香持續 3 小時。','14:00–21:00 普通誘餌模組持續 1 小時並更容易吸引炭小侍，特殊交換一天最多 2 次，交換所需星星沙子減半。'],
   wild:['炭小侍大量出現，有機會遇見異色或帶特別背卡的炭小侍。'],
   other:['14:00–21:00，以炭小侍為夥伴擊敗 3 隻超能力屬性寶可夢，可進化成學會「鎧農炮」的紅蓮鎧騎。擊敗 3 隻幽靈屬性寶可夢，可進化成學會「悔念劍」的蒼炎刃鬼。21:00 恢復原本的進化條件。']
  },links:[['官方繁中公告','https://pokemongo.com/zh-Hant/news/communityday-january-2027-charcadet']]},
 {title:'冬季遠足：暖身',mobileShortName:'冬季遠足',start:'2027-01-05',end:'2027-01-11',kind:'general',time:'1/5 10:00–1/11 20:00',
  sections:{
   shiny:['異色拳拳蛸首次登場，異色腕力及滑滑小子出現機率提高。'],
   bonuses:['活動 GO Pass 10 級解鎖轉補給站 XP ×2，豪華版 ×3。20 級解鎖孵化距離減半，豪華版降至 1/4，適用活動期間放入孵化器的蛋。'],
   wild:['可遇見猴怪、腕力、幕下力士及滑滑小子等。'],
   other:['活動 5 公里蛋可孵出伽勒爾大蔥鴨、無畏小子、利歐路及拳拳蛸，皆有機會為異色。','1/8 10:00 至 1/11 20:00，部分田野調查提供恰雷姆或長耳兔超級能量，也有拳拳蛸遭遇。','免費限時調查可獲 12,600 XP、12,600 星星沙子、20 顆神奇糖果、10 顆神奇糖果 XL，並遇見戴馬拉松遮陽帽的皮卡丘。1/11 20:00 前須完成並領獎。','1/9 10:00 至 1/11 20:00，活動 GO 點數無每日上限。已解鎖獎勵可領至 1/13 20:00。']
  },links:[['官方繁中公告',winterMarathonAnnouncement],['Leek Duck 場次',leekEvents+'winter-marathon-warming-up-2027/']]},
 {title:'出門釣魚中',mobileShortName:'出門釣魚',start:'2027-01-19',end:'2027-01-25',kind:'general',time:'1/19 10:00–1/25 20:00',
  sections:{
   debut:['首次可透過小隊合作遇見弱丁魚。牠會在訓練家對戰中依剩餘 HP 在魚群與單獨的樣子之間切換。'],
   shiny:['米立龍首次開放異色。台灣團體戰出現的是平挺姿勢。'],
   wild:['野外有角金魚、鯉魚王、鐵炮魚、螢光魚等。'],
   raids:['一星：米立龍（平挺姿勢）。三星：拳海參、吃吼霸。'],
   bonuses:['GO Pass 1 級解鎖雨露誘餌模組時間 ×2，豪華版團體戰獲勝 XP ×2。20 級解鎖 Nice Throw 或更好投球的捕捉 XP ×2。'],
   other:['雨露誘餌可吸引呆呆獸、大舌貝、海星星、鯉魚王、暴鯉龍、拉普拉斯、大力鱷、巨牙鯊、吼吼鯨、滴蛛、刺梭魚。1/22 10:00 起另有寶石海星、巨翅飛魚、吼鯨王、兩種性別的輕飄飄及好壞星。','部分田野調查提供呆殼獸超級能量。1/23 10:00 至 1/25 20:00，指定活動 GO 點數無每日上限。已解鎖獎勵可領至 1/27 20:00。']
  },links:[['官方繁中公告',fishingAnnouncement],['Leek Duck 場次',leekEvents+'gone-fishing-2027/']]},
 {title:'每日 XP 限時調查',mobileShortName:'每日 XP',start:'2026-12-15',end:'2027-01-03',kind:'general',time:'12/15 10:00–1/3 10:00',
  summary:'活動分頁每天更新課題，捕捉 5、10、15 隻寶可夢分別可領 3,000、6,000、9,000 XP，完成整組再領 9,000 XP。每天最多 27,000 XP，須在隔天 10:00 前完成並領取。',
  links:[['Leek Duck 調查詳情',leekEvents+'earn-xp-every-day/']]},
 {title:'冬日禮物限時調查',mobileShortName:'冬日禮物',start:'2026-12-25',end:'2026-12-28',kind:'general',time:'12/25 登入領取，12/28 20:00 前完成並領獎',
  summary:'12/25 當天登入遊戲取得調查。獎勵包含佳節造型信使鳥、冬日服裝樹才怪、小炭仔、幸運蛋及特級對戰入場券。',
  links:[['Leek Duck 調查詳情',leekEvents+'holiday-gift-timed-research/']]}
);
events.push({title:'小隕星流星雨：雙子座',start:'2026-12-11',end:'2026-12-16',kind:'general',time:'12/11 17:00–12/16 23:59',links:[['官方公告',decemberSources.meteor],['Leek Duck 場次',leekEvents+'minior-showers-geminids-2026/']],sections:{
 debut:['台灣等北半球地區首度登場的是小隕星（紅色核心），南半球則是小隕星（藍色核心）。'],
 bonuses:['捕捉小隕星可獲得更多星星沙子，Leek Duck 列為每隻 1,000。'],
 wild:['每天 17:00–21:00，野外遇見小隕星的機會提高。其他活動重疊時，小隕星可能暫停出現。']
}});
const decemberLineups=[
 ['12','六尾*、六尾（阿羅拉的樣子）*、敲音猴*、炎兔兒*、愛吃豚*、小鍛匠*。另有機會遇見波加曼*。'],
 ['13','索羅亞*、駒刀小兵*、淚眼蜥*、偷兒狐*、涼脊龍*。另有機會遇見圓陸鯊*、單首龍*。']
];
for(const [day,lineup] of decemberLineups){
 const start='2026-12-'+day;
 events.push({title:'12 月社群日｜12/'+day,start,end:start,kind:'communityDay',time:'12/'+day+' 14:00–17:00',links:[['官方繁中公告',decemberSources.community]],sections:{
 bonuses:['每日 14:00–17:00：捕捉 XP、糖果與星星沙子 ×2，孵蛋距離減半。等級 31 以上捕捉獲得糖果 XL 的機率 ×2，普通薰香延長至 3 小時。','12/12 09:00–12/13 21:00：誘餌模組延長至 1 小時、每天最多 2 次特殊交換、交換星星沙子減半。'],
 wild:['14:00–17:00 主打：'+lineup,'兩天 09:00–21:00 都可能遇到本次主打寶可夢。','*運氣好的話，還有機會遇見異色寶可夢喔！'],
 other:['異色機率比照各寶可夢原本的社群日。','特殊背卡：活動期間有機會遇見帶背卡的寶可夢，付費特殊調查也有背卡遭遇。','限定招式：12/12 09:00–12/13 21:00 進化可取得對應招式，完整對照見官方公告。','同一時段內，以劈斬司令為夥伴擊敗 1 隻惡屬性或鋼屬性團體戰頭目，就能將牠進化成會使用「仆斬」的仆斬將軍。12/13 21:00 恢復原本的進化條件。']
 }});
}
// 2027-01-01 核對。每天分開建卡，避免夜場及兩天不同的頭目跨日。
const alolaUrl='https://pokemongo.com/zh-Hant/gotour/';
const nullNews='https://pokemongo.com/zh-Hant/news/type-null-and-silvally';
const habitats=[
 ['齊樂齊樂修行場','10:00–11:00、14:00–15:00','小拉達（阿羅拉） 臭泥（阿羅拉） 嘎啦嘎啦（阿羅拉） 木木梟 火斑喵 球球海獅 小篤兒 貓鼬少 好勝蟹 童偶熊 投擲猴 樹枕尾熊'],
 ['可拉魯岩礁','11:00–12:00、15:00–16:00','小拳石（阿羅拉） 嘎啦嘎啦（阿羅拉） 木木梟 火斑喵 球球海獅 岩狗狗 好壞星 滴蛛 偽螳草 膽小蟲 磨牙彩皮魚'],
 ['芙哇芙哇市集','12:00–13:00、16:00–17:00','雷丘（阿羅拉） 穿山鼠（阿羅拉） 六尾（阿羅拉） 喵喵（阿羅拉） 木木梟 火斑喵 球球海獅 強顎雞母蟲 沙丘娃 托戈德瑪爾 謎擬Ｑ'],
 ['衝浪小屋','13:00–14:00、17:00–18:00','雷丘（阿羅拉） 地鼠（阿羅拉） 椰蛋樹（阿羅拉） 木木梟 火斑喵 球球海獅 萌虻 泥驢仔 睡睡菇 甜竹竹 智揮猩 心鱗寶']
];
const tourDays=[];
function tourDay(day,label,short,hours,summary,sections,wildNames,bossIds,links){
 const date='2027-02-'+day;
 const item={title:'GO Tour：阿羅拉地區 – '+label+'｜2/'+day,mobileShortName:short,start:date,end:date,
  kind:'general',time:'2/'+day+' '+hours,summary,sections,wildNames:[...new Set(wildNames)],bossIds,links};
 tourDays.push(item);
 events.push(item);
}
const nightWild='小拉達（阿羅拉） 皮皮 走路草 圓絲蛛 夢妖 熊寶寶 溜溜糖球 月石 小灰怪 禿鷹丫頭 岩狗狗 睡睡菇 墓仔狗';
const nightRare='月亮伊布 未知圖騰';
for(const day of [19,20,21,27,28]){
 const local=day<22;
 const lastBoss=day===27?'露奈雅拉':'索爾迦雷歐';
 const wild=habitats.map(([name,hours,list])=>name+(local?'':' '+hours)+'：'+list.replaceAll(' ','、'));
 if(local)wild.push('各區還可能遇見老翁龍、破破舵輪。');
 wild.push('運氣好時有機會遇見異色寶可夢。');
 tourDay(day,local?'高雄':'全球',local?'高雄白天':'全球巡迴',local?'09:00–17:00':'10:00–18:00',
  local?'限當日持票者。愛河灣與駁二藝術特區可探索四個棲息地，高雄市區也能遇見各區寶可夢。':'全台免費參加，四個棲息地逐時輪替。',{
   debut:['屬性：空可透過傳說團體戰取得，有機會遇見異色。設為夥伴獲得 20 顆心心後，花 50 顆糖果進化為銀伴戰獸。記憶碟可改變銀伴戰獸的屬性。'],
   shiny:local?['長期調查可遇見異色毒貝比，10 公里蛋有機會孵出異色花療環環。']:[],
   bonuses:local?['當日高雄市區異色機率提高、孵蛋距離減半、特殊交換最多 6 次、交換星塵減半，轉道館最多 9 張團體戰入場券。']:
    ['全天特殊交換最多 6 次，交換星塵減半。薰香可吸引四位卡璞。','持票者活動時段異色機率提高、薰香時間加倍。全天轉道館最多 9 張免費團體戰入場券，皮卡丘、蛋蛋、卡拉卡拉可進化為阿羅拉形態。'],
   wild,raids:local?['三星：拳海參。傳說：屬性：空、索爾迦雷歐、露奈雅拉。']:
    ['一星：皮卡丘（阿羅拉帽子、針織帽、漁夫帽、草帽）。','傳說：屬性：空、卡璞・鳴鳴、卡璞・蝶蝶、卡璞・哞哞、卡璞・鰭鰭、'+lastBoss+'。'],
   other:local?['會場限時調查須於當日 17:00 前完成並領獎。']:['持票者可於 2/27 10:00 至 2/28 17:59 領取太陽或月亮分歧限時調查。']
  },habitats.flatMap(h=>h[2].split(' ')).concat(local?['老翁龍','破破舵輪']:[]),
  local?[771,772,791,792]:[25,772,785,786,787,788,day===27?792:791],
  [['官方活動內容',alolaUrl+(local?'kaohsiung/gameplay':'global')],['屬性：空與銀伴戰獸',nullNews],...(local?[['高雄入場時段',alolaUrl+'kaohsiung']]:[])]);
 if(local)tourDay(day,'高雄究極之夜','究極之夜','17:00–19:00','愛河灣與駁二藝術特區。需另購當日究極之夜加值入場券。',{
  bonuses:['完成團體戰額外獲得 5,000 XP，捕捉糖果 ×2。'],
  wild:[nightWild.replaceAll(' ','、'),'還可能遇見月亮伊布與未知圖騰（A、L、R、T、U）。運氣好時有機會遇見異色。'],
  raids:['傳說團體戰輪流登場：虛吾伊德、爆肌蚊、費洛美螂、電束木、鐵火輝夜、紙御劍、惡食大王、壘磊石、砰頭小丑。'],
  other:['特定究極異獸登場時會開放短期限時調查，可獲特級對戰入場券與糖果。']
 },(nightWild+' '+nightRare).split(' '),[793,794,795,796,797,798,799,805,806],[['官方究極之夜',alolaUrl+'kaohsiung/ultra-night']]);
}
events.push({title:'屬性：空特殊調查開放',start:'2027-02-22',end:'2027-02-22',kind:'general',time:'2/22 10:00 起',
 summary:'全體訓練家可透過特殊調查遇見屬性：空，依分支獲得草、火或水屬性的記憶碟碎片。此處只標示開放日。',links:[['官方全球活動',alolaUrl+'global']]});
for(const item of events){
 if(['索羅亞社群日','駒刀小兵社群日'].includes(item.title))item.kind='communityDay';
 if(item.kind==='communityDay')item.color='community-day';
}
const detailedSections={
 '萬聖節 2026 Part I':{
  bonuses:['GO Pass 等級 10：捕捉糖果 ×2；等級 20：捕捉星星沙子 ×2。豪華版各為 ×3。'],
  wild:['野外可能遇見高禮帽超音蝠*、夜巡靈*、萬聖節惡作劇造型波加曼*等，也可能遇見萬聖節惡作劇造型隨風球*。','*運氣好時，有機會遇見異色。'],
  raids:['一星：帽子與短披肩皮卡丘*、蝴蝶結來悲茶*。帽子與短披肩皮卡丘也可透過免費限時調查取得。']
 },
 '萬聖節 2026 Part II':{
  wild:['野外可能遇見燭光靈*、萬聖節造型木木梟*、墓仔狗*等，也可能遇見慶典造型耿鬼*。','*運氣好時，有機會遇見異色。'],
  raids:['一星：帽子與短披肩皮卡丘*、蝴蝶結來悲茶*。']
 },
 'Twilight Wishes':{
  bonuses:['海星星與小灰怪的異色機率提高。','GO Pass 等級 1 提高交換取得亮晶晶寶可夢及成為亮晶晶好朋友的機率。等級 10 解鎖捕捉星星沙子 ×2，豪華版 ×3。'],
  wild:['野外可能遇見皮皮*、海星星*、小灰怪*等，也可能遇見岩狗狗*。','*運氣好時，有機會遇見異色。'],
  raids:['一星：太陽冠飾皮卡丘*、月亮冠飾皮卡丘*。','三星：太陽圍巾太陽伊布*、月亮圍巾月亮伊布*。','超級：超級大針蜂*、超級黑魯加*、超級勾魂眼*、超級雷電獸*。']
 },
 '巨大足跡':{bonuses:['GO Pass 等級 15：捕捉星星沙子 ×2；等級 35：極巨炮冒險效果的糖果和星星沙子消耗減半；等級 55：極巨對戰額外糖果及糖果 XL。']},
 '駒刀小兵社群日':{bonuses:['活動期間孵蛋距離為 1/4。'],wild:['駒刀小兵在野外出現的機會增加，也有機會遇見異色。']},
 '索羅亞社群日':{wild:['索羅亞在野外出現的機會增加，也有機會遇見異色。']}
};
for(const item of events){
 const detail=detailedSections[item.title];
 if(detail)item.sections=detail;
}

const groupOrder=["general","communityDay","five","mega","max","raidHour","spotlight","s5","low"];
const groupOf=item=>item.tier||item.kind||'general';
// Groups hidden by the default and show-all choices. Any other mix appears as the custom choice.
const presetHiddenGroups={'':["s5","low"],all:[]};
const hiddenGroups=new Set(presetHiddenGroups['']);
const customOption=new Option('自訂分類','custom');
const singleFilter=(value=filter.value)=>value in presetHiddenGroups||value===customOption.value?'':value;
function syncCategories(){
 for(const control of $('category-toggles').querySelectorAll('button[data-group]')){
  control.setAttribute('aria-pressed',String(!hiddenGroups.has(control.dataset.group)));
 }
 const preset=Object.keys(presetHiddenGroups).find(key=>{
  const groups=presetHiddenGroups[key];
  return groups.length===hiddenGroups.size&&groups.every(group=>hiddenGroups.has(group));
 })??customOption.value;
 const single=singleFilter();
 if(preset!==customOption.value)customOption.remove();
 else if(!customOption.parentNode)filter.add(customOption,2);
 filter.value=single||preset;
 activeFilter=filter.value;
}
const orderedEvents=events.map((item,index)=>({item,index})).sort((a,b)=>
 groupOrder.indexOf(groupOf(a.item))-groupOrder.indexOf(groupOf(b.item))||
 a.item.start.localeCompare(b.item.start)
);
$('category-toggles').onclick=event=>{
 const control=event.target.closest('button[data-group]');
 if(!control)return;
 const group=control.dataset.group;
 if(!hiddenGroups.delete(group))hiddenGroups.add(group);
 syncCategories();
 render();
};
// These filters show their group while selected, without changing the toggles.
const filterGroups={s5:'s5',three:'low',one:'low'};
const overrideHint=(value=filter.value)=>hiddenGroups.has(filterGroups[value])
 ?'<p class="muted">暫時顯示'+categories[value]+'，分類開關不變。</p>':'';
function visible(item,single=singleFilter()){
 const group=groupOf(item);
 return (!hiddenGroups.has(group)||filterGroups[single]===group)&&
  (!single||group===single||Boolean(item.bosses?.[single]));
}
function visibleEvents(first,last){
 const single=singleFilter();
 return orderedEvents.filter(({item})=>item.start<=last&&item.end>=first&&visible(item,single));
}

const range=item=>item.time||label(parse(item.start))+(item.start===item.end?'':'–'+label(parse(item.end)));
const mobileMonthName=item=>item.tier==='low' ? (item.stripName||item.title) : item.title;
function mobileMonthLabel(name, item) {
 const label = name.replace(/^(?:1[0-2]|0?[1-9])\s*月\s*/u, '');
 return item.kind==='communityDay' ? label.replace(/\s*[｜|]\s*\d{1,2}\/\d{1,2}$/u, '') : label;
}
function button(item,index,extra='',style='',agenda=false){
 const compact = mobileView && extra.includes(' span');
 const name = compact ? mobileMonthName(item) : (item.stripName||item.title);
 const badge=!compact && item.tier&&item.tier!=='low'?'<span class="tier">'+tierLabels[item.tier]+'</span>':'';
 const caption = compact ? '<span class="phone-event-label">'+mobileMonthLabel(name,item)+'</span>' : name;
 const time=range(item);
 return '<button class="event '+(item.raid?'raid ':'')+(item.color||'general')+extra+'" data-event="'+index+'" style="'+style+'" title="'+name+' · '+time+'" aria-label="'+(item.tier?(categories[item.tier]||'三星與一星團體戰')+'，':'')+name+'，'+time+'">'+badge+caption+(agenda?' · '+time:'')+'</button>';
}
function weekRow(start,month,items){
 const dates=Array.from({length:7},(_,i)=>add(start,i));
 const keys=dates.map(dateKey);
 const heads=dates.map((date,i)=>{
  const col=' style="grid-column:'+(i+1)+'"';
  const current=keys[i]===taipeiToday?' aria-current="date"':'';
  const action=' type="button" data-day="'+keys[i]+'" aria-label="'+keys[i]+' 捕捉摘要"';
  if(mobileView) {
   const outside=date.getUTCMonth()!==month?' outside':'';
   return '<button class="phone-date'+outside+'"'+action+current+col+'>'+date.getUTCDate()+'</button>';
  }
  return '<div class="day-bg '+(date.getUTCMonth()!==month?'outside':'')+'"'+col+'></div><div class="date-num"'+current+col+'><button class="summary-date"'+action+'>'+date.getUTCDate()+'</button></div>';
 }).join('');
 const lanes=[];
 let previousGroup;
 let firstLane=0;
 const bars=[];
 for(const {item,index} of items??visibleEvents(keys[0],keys[6])){
  if(item.end<keys[0]||item.start>keys[6])continue;
  const from=item.start<keys[0]?0:keys.indexOf(item.start);
  const to=item.end>keys[6]?6:keys.indexOf(item.end);
  const mask=((1<<(to-from+1))-1)<<from;
  const group=item.kind==='spotlight' ? 'raidHour' : groupOf(item);
  if(group!==previousGroup){
   firstLane=lanes.length;
   previousGroup=group;
  }
  let lane=firstLane;
  while(lane<lanes.length && (lanes[lane]&mask))lane++;
  if(lane===lanes.length)lanes.push(0);
  lanes[lane]|=mask;
  bars.push(button(item,index,' span'+(item.start<keys[0]?' left':'')+(item.end>keys[6]?' right':''),'grid-column:'+(from+1)+' / '+(to+2)+';grid-row:'+(lane+2)));
 }
 const todayIndex=keys.indexOf(taipeiToday);
 const highlight=todayIndex>=0
  ? '<div class="today-column" aria-hidden="true" style="grid-column:'+(todayIndex+1)+' / '+(todayIndex+2)+'"></div>'
  : '';
 return '<div class="week-row">'+heads+bars.join('')+highlight+'</div>';
}
const syncWeekdays=()=>{$('weekday-header').scrollLeft=$('calendar').scrollLeft;};
$('calendar').onscroll=syncWeekdays;
function render(){
 $('weekday-header').hidden=mode!=='month';
 for(const view of ['month','week']) $(view).setAttribute('aria-pressed',String(mode===view));
 if(mode==='week'){
  const end=add(anchor,6);
  $('period').textContent=label(anchor)+'～'+label(end);
  const items=visibleEvents(dateKey(anchor),dateKey(end));
  const agenda=items.length?'<ul class="agenda">'+items.map(({item,index})=>'<li>'+button(item,index,'','',true)+'</li>').join('')+'</ul>':'<p class="muted">這段日期沒有符合的活動。</p>';
  $('calendar').innerHTML=overrideHint()+agenda;
  return;
 }
 if (mobileView) {
  renderMobileMonth();
  return;
 }
 renderMonth('<div class="grid">');
 syncWeekdays();
}
function renderMobileMonth() {
 renderMonth('<div class="phone-month" style="touch-action:pan-y pinch-zoom">');
 fitMobileMonthNames(true);
}
function renderMonth(wrapper) {
 const year = anchor.getUTCFullYear(), month = anchor.getUTCMonth();
 const first = new Date(Date.UTC(year, month, 1));
 const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
 $('period').textContent = year+' 年 '+(month+1)+' 月';
 const offset = (first.getUTCDay()+6)%7;
 const firstWeek=add(first,-offset);
 const weekCount=Math.ceil((offset+count)/7);
 // The grid includes adjacent months. The empty-month message only counts this month.
 const items=visibleEvents(dateKey(firstWeek),dateKey(add(firstWeek,weekCount*7-1)));
 const weeks=Array.from({length:weekCount},(_,i)=>weekRow(add(firstWeek,7*i),month,items));
 $('calendar').innerHTML = monthHint(year,month,items)+wrapper+weeks.join('')+'</div>';
}
let calendarStale=false;
const calendarHidden=()=>$('calendar').closest('main').hidden;
function monthHint(year,month,items){
 const first=dateKey(new Date(Date.UTC(year,month,1)));
 const last=dateKey(new Date(Date.UTC(year,month+1,0)));
 const found=(items??visibleEvents(first,last)).some(({item})=>item.start<=last&&item.end>=first);
 return overrideHint()+(found?'':'<p class="muted">這個月沒有符合的活動。</p>');
}
function rerenderInPlace(){
 const calendar=$('calendar'),x=calendar.scrollLeft,y=window.scrollY;
 const focused=[...calendar.querySelectorAll('button')].indexOf(document.activeElement);
 render();
 // Anchor and filters are unchanged, so buttons keep the same order.
 calendar.querySelectorAll('button')[focused]?.focus({preventScroll:true});
 calendar.scrollLeft=x;
 syncWeekdays();
 window.scrollTo(0,y);
}
function flushCalendar(){
 if(!calendarStale||calendarHidden()||$('detail').open)return;
 calendarStale=false;
 rerenderInPlace();
}
function refreshToday(){
 if(document.visibilityState==='hidden')return;
 const next=readTaipeiToday();
 if(next!==taipeiToday){
  taipeiToday=next;
  calendarStale=true;
 }
 flushCalendar();
}
// Call after unhiding the calendar. The caller restores focus and scroll afterwards.
function resumeCalendar(namesStillFit=false){
 const next=readTaipeiToday();
 if(!calendarStale&&next===taipeiToday){
  if(!namesStillFit)fitMobileMonthNames();
  return;
 }
 taipeiToday=next;
 calendarStale=false;
 render();
}
function mobileShortLabel(name,item) {
 const shortForm = name
   .replace(/^(超極巨)(?:化)?(.+)極巨對戰日$/u, '$1$2')
   .replace(/^(.+)極致超級團體戰日$/u, '超級$1')
   .replace(/^極巨化/u, '極巨');
 const shortName = item.mobileShortName || (shortForm!==name ? shortForm : (item.stripName || item.short || name));
 return mobileMonthLabel(shortName,item);
}
function fitMobileMonthNames(fresh=false) {
 if(!mobileView || calendarHidden())return;
 const labels = [...$('calendar').querySelectorAll('.phone-event-label')];
 // Fresh buttons already contain the full name. Existing bars may be shortened.
 for (const label of labels) {
  if(!fresh){
   const item = events[Number(label.parentElement.dataset.event)];
   label.textContent = mobileMonthLabel(mobileMonthName(item),item);
  }
  label.classList.add('measuring');
 }
 // Read all widths together before changing any labels back to two lines.
 const clipped = labels.filter(label=>label.scrollWidth>label.clientWidth);
 for (const label of labels) label.classList.remove('measuring');
 for (const label of clipped) {
  const item = events[Number(label.parentElement.dataset.event)];
  label.textContent = mobileShortLabel(mobileMonthName(item),item);
 }
}
if (mobileView) window.addEventListener('resize',()=>fitMobileMonthNames());
window.addEventListener('pageshow',refreshToday);
document.addEventListener('visibilitychange',refreshToday);
$('detail').addEventListener('close',flushCalendar);
function shift(direction){
 anchor=mode==='week'?add(anchor,7*direction):new Date(Date.UTC(anchor.getUTCFullYear(),anchor.getUTCMonth()+direction,1));
 render();
 // Pinned controls can change periods even while the viewport is near the bottom.
 window.scrollTo(0,0);
}
$('prev').onclick=()=>shift(-1);
$('next').onclick=()=>shift(1);
// Puts today's week just below the pinned controls. Not for resuming the app, which keeps its scroll.
function scrollToToday(){
 const calendar=$('calendar');
 const day=calendar.querySelector('[data-day="'+taipeiToday+'"]');
 if(!day||calendarHidden())return;
 const pinned=[...document.querySelectorAll('header,.calendar-controls,.weekday-header')].map(element=>{
  const {position,top}=getComputedStyle(element);
  return ['sticky','fixed'].includes(position)?(parseFloat(top)||0)+element.offsetHeight:0;
 });
 const row=day.closest('.week-row').getBoundingClientRect();
 window.scrollTo(0,window.scrollY+row.top-Math.max(...pinned));
 const cell=day.getBoundingClientRect(),frame=calendar.getBoundingClientRect();
 calendar.scrollLeft+=cell.left-frame.left-(calendar.clientWidth-cell.width)/2;
 syncWeekdays();
}
$('today').onclick=()=>{
 taipeiToday=readTaipeiToday();
 calendarStale=false;
 mode='month';
 anchor=parse(taipeiToday);
 render();
 scrollToToday();
};
if(mobileView){
 let swipe=null;
 $('calendar').addEventListener('touchstart',event=>{
  const {clientX,clientY}=event.touches[0];
  swipe=mode==='month'&&event.touches.length===1&&event.target.closest('.phone-month')?{x:clientX,y:clientY}:null;
 },{passive:true});
 $('calendar').addEventListener('touchmove',event=>{
  if(!swipe)return;
  const dx=Math.abs(event.touches[0].clientX-swipe.x),dy=Math.abs(event.touches[0].clientY-swipe.y);
  // A drag that starts out vertical stays a scroll.
  if(event.touches.length!==1||(!swipe.horizontal&&dy>10&&dy>=dx))swipe=null;
  else if(dx>10)swipe.horizontal=true;
 },{passive:true});
 $('calendar').addEventListener('touchend',event=>{
  const start=swipe;
  swipe=null;
  if(!start||event.touches.length)return;
  const {clientX,clientY}=event.changedTouches[0];
  const dx=clientX-start.x,dy=clientY-start.y;
  if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*2)return;
  // Keep the finished swipe from also clicking the date or event under the finger.
  if(event.cancelable)event.preventDefault();
  shift(dx<0?1:-1);
 });
 $('calendar').addEventListener('touchcancel',()=>{swipe=null;});
}
for(const view of ['month','week']) $(view).onclick=()=>{
 const changed=mode!==view;
 mode=view;
 render();
 if(changed)window.scrollTo(0,0);
};
$('calendar').onclick=event=>{
 const day=event.target.closest('[data-day]');
 if(day){window.dailySummary?.open(day);return;}
 const button=event.target.closest('[data-event]');
 if(!button)return;
 showDetail(events[Number(button.dataset.event)]);
};
$("shadow").onclick=()=>showDetail(lowShadow);

const hub='https://db.pokemongohub.net/pokemon/';
const currentRaids='https://leekduck.com/raid-bosses/';
const addCP=(name,lv20,lv25,weather,source)=>({name,lv20,lv25,weather,source});
const cpData={
 origin:addCP('騎拉帝納（起源）','2018–2105','2523–2631','強風／霧',hub+'487-Origin'),
 altered:addCP('騎拉帝納（別種）','1848–1931','2310–2414','強風／霧',hub+'487-Altered'),
 cresselia:addCP('克雷色利亞','1555–1633','1944–2041','強風',currentRaids),
 darkrai:addCP('達克萊伊','2048–2136','2560–2671','霧',currentRaids),
 sableye:addCP('勾魂眼','789–843','986–1054','霧',hub+'302'),
 banette:addCP('詛咒娃娃','1244–1313','1555–1642','霧',currentRaids),
 metagross:addCP('巨金怪','2078–2166','2598–2708','強風／下雪',hub+'376-Mega/iv-chart'),
 clefable:addCP('皮可西','1322–1392','1653–1741','陰天','https://pokemongohub.net/post/event/super-mega-clefable-raid-day/'),
 zacian:addCP('蒼響（百戰勇者）','2100–2188','2625–2735','陰天','https://pokemongohub.net/post/guide/zacian-crowned-sword-raid-guide/'),
 zamazenta:addCP('藏瑪然特（百戰勇者）','2100–2188','2625–2735','陰天','https://pokemongohub.net/post/guide/zamazenta-crowned-shield-raid-guide/'),
 zekrom:addCP('捷克羅姆','2217–2307','2771–2884','下雨／強風','https://leekduck.com/pokemon-go-wild-area/raids/'),
 reshiram:addCP('萊希拉姆','2217–2307','2771–2884','晴天／強風','https://leekduck.com/pokemon-go-wild-area/raids/'),
 kyurem:addCP('酋雷姆（焰白／闇黑團體戰）','1957–2042','2446–2553','下雪／強風','https://leekduck.com/pokemon-go-wild-area/raids/'),
 tornadus:{...addCP('暗影龍捲雲（化身）','1762–1911','2203–2389','強風',hub+'641-Incarnate_Shadow/iv-chart'),purifyCP:{lv20:1878,lv25:2347}},
 landorus:{...addCP('暗影土地雲（化身）','1897–2050','2372–2563','晴天／強風',hub+'645-Incarnate_Shadow/iv-chart'),purifyCP:{lv20:2016,lv25:2520}}
};
const deoxys=[
 ['普通','1717–1806','2146–2257','Normal'],['攻擊','1372–1474','1716–1842','Attack'],
 ['防禦','1228–1299','1535–1624','Defense'],['速度','1568–1645','1960–2056','Speed']
].map(([form,lv20,lv25,id])=>addCP('代歐奇希斯（'+form+'）',lv20,lv25,'強風',hub+'386-'+id));
const lowTier=[
 ['嘎啦嘎啦（阿羅拉）','988–1048','1235–1311','晴天／霧'],['酷豹','993–1055','1241–1318','霧'],
 ['泥偶巨人','1554–1630','1943–2038','晴天／霧'],['喵喵（阿羅拉）','416–455','520–569','霧'],
 ['夢妖','1039–1100','1298–1376','霧'],['哭哭面具（伽勒爾）','516–561','646–701','晴天／霧'],
 ['沙丘娃','655–705','819–881','晴天／霧']
].map(row=>addCP(...row,currentRaids));
const maxCP=(name,cp,id)=>addCP('極巨化'+name,cp,null,null,hub+id+'-Dynamax');
const machop=maxCP('腕力','678–730',66);
const shadowLowCP=[
 ['暗影大岩蛇','541–629','677–787','局部多雲／晴天',609,762],
 ['暗影拉普拉斯','1377–1509','1721–1886','下雨／下雪',1479,1849],
 ['暗影驚角鹿','1118–1236','1398–1546','局部多雲',1210,1512],
 ['暗影迷你龍','495–574','618–717','強風',556,695],
 ['暗影刺球仙人掌','618–709','773–887','晴天',689,861],
 ['暗影好啦魷','453–529','567–662','霧／強風',512,640]
].map(([name,lv20,lv25,weather,cp20,cp25])=>({
 ...addCP(name,lv20,lv25,weather,currentRaids),purifyCP:{lv20:cp20,lv25:cp25}
}));
const tourCP={
 25:addCP('阿羅拉帽飾的皮卡丘','493–536','616–670','下雨',hub+'25/iv-chart'),
 771:addCP('拳海參','729–784','912–980','下雨',hub+'771/iv-chart'),
 772:addCP('屬性：空','1449–1522','1812–1903','局部多雲',hub+'772/iv-chart'),
 785:addCP('卡璞・鳴鳴','1730–1810','2162–2263','下雨／陰天',hub+'785/iv-chart'),
 786:addCP('卡璞・蝶蝶','1912–1996','2390–2496','強風／陰天',hub+'786/iv-chart'),
 787:addCP('卡璞・哞哞','1870–1953','2338–2442','晴天／陰天',hub+'787/iv-chart'),
 788:addCP('卡璞・鰭鰭','1556–1632','1946–2041','下雨／陰天',hub+'788/iv-chart'),
 791:addCP('索爾迦雷歐','2219–2310','2774–2887','強風／下雪',hub+'791/iv-chart'),
 792:addCP('露奈雅拉','2219–2310','2774–2887','強風／霧',hub+'792/iv-chart'),
 793:addCP('虛吾伊德','2167–2256','2709–2821','局部多雲／陰天',hub+'793/iv-chart'),
 794:addCP('爆肌蚊','1894–1977','2368–2472','下雨／陰天',hub+'794/iv-chart'),
 795:addCP('費洛美螂','1538–1624','1922–2030','下雨／陰天',hub+'795/iv-chart'),
 796:addCP('電束木','2155–2249','2695–2812','下雨',hub+'796/iv-chart'),
 797:addCP('鐵火輝夜','1694–1772','2117–2216','下雪／強風',hub+'797/iv-chart'),
 798:addCP('紙御劍','2010–2101','2512–2626','晴天／下雪',hub+'798/iv-chart'),
 799:addCP('惡食大王','1565–1650','1956–2062','霧／強風',hub+'799/iv-chart'),
 805:addCP('壘磊石','1799–1882','2249–2353','局部多雲／下雪',hub+'805/iv-chart'),
 806:addCP('砰頭小丑','1797–1884','2246–2355','晴天／霧',hub+'806/iv-chart'),
};
const tables={
 ...Object.fromEntries(tourDays.map(item=>[item.title,item.bossIds.map(id=>tourCP[id])])),
 '雪妖女極致超級團體戰日':[addCP('雪妖女','1102–1166','1377–1457','下雪／霧',hub+'478/iv-chart')],
 '出門釣魚中':[
  addCP('米立龍（平挺姿勢）','1494–1569','1868–1962','下雨／強風',hub+'978-Stretchy_Form/iv-chart'),
  addCP('拳海參','729–784','912–980','下雨',hub+'771/iv-chart'),
  addCP('吃吼霸','1633–1712','2041–2140','下雨',hub+'977/iv-chart')
 ],
 '冬日假期':[
  addCP('假日服飾咚咚鼠','991–1051','1239–1315','下雨／陰天',hub+'702/iv-chart'),
  addCP('假日服飾毛辮羊','366–403','457–504','局部多雲',hub+'831/iv-chart'),
  addCP('小炭仔','315–349','393–437','局部多雲',hub+'837/iv-chart'),
  addCP('節慶裝飾樹才怪','1162–1227','1452–1534','局部多雲',hub+'185/iv-chart'),
  addCP('假日服飾巨蔓藤','1653–1731','2067–2164','晴天',hub+'465/iv-chart'),
  addCP('節慶裝飾蟲電寶','912–970','1140–1212','下雨',hub+'737/iv-chart'),
  addCP('假日服飾土王','1051–1115','1313–1394','陰天／晴天',hub+'980/iv-chart')
 ],
 '複製特別團體戰日':[
  addCP('裝甲超夢','1740–1821','2175–2276','強風',leekEvents+'clone-special-raid-day-2026/'),
  addCP('複製皮卡丘','493–536','616–670','下雨',leekEvents+'clone-special-raid-day-2026/'),
  addCP('複製妙蛙花','1480–1554','1851–1943','晴天／陰天',leekEvents+'clone-special-raid-day-2026/'),
  addCP('複製噴火龍','1574–1651','1968–2064','晴天／強風',leekEvents+'clone-special-raid-day-2026/'),
  addCP('複製水箭龜','1338–1409','1673–1761','下雨',leekEvents+'clone-special-raid-day-2026/')
 ],
 '熱帶樂園':[
  addCP('地鼠（阿羅拉的樣子）','352–389','440–486','晴天／下雪',hub+'50-Alola/iv-chart'),
  addCP('輕飄飄（雌性／雄性）','668–718','835–898','下雨／霧',leekEvents+'tropical-paradise-2026/'),
  addCP('沙丘娃','655–705','819–881','晴天／霧',hub+'769/iv-chart'),
  addCP('拳海參','729–784','912–980','下雨',hub+'771/iv-chart')
 ],
 '超極巨化千面避役極巨對戰日':[
  addCP('超極巨化千面避役','1614–1693',null,null,hub+'818-Gigantamax/iv-chart')
 ],
 '2027 新年活動':[
  addCP('戴著派對禮帽的皮卡丘','493–536','616–670','下雨','https://leekduck.com/raids/new-years-2027'),
  addCP('戴著蝴蝶結的胖丁','370–413','463–517','局部多雲／陰天','https://leekduck.com/raids/new-years-2027'),
  addCP('戴著新年裝飾品的咕咕','349–387','436–484','局部多雲／強風','https://leekduck.com/raids/new-years-2027'),
  addCP('伽勒爾魔牆人偶','1117–1181','1396–1477','下雪／強風','https://leekduck.com/raids/new-years-2027-therian-formes.html'),
  addCP('波士可多拉','1636–1714','2045–2143','下雪／局部多雲','https://leekduck.com/raids/new-years-2027-therian-formes.html'),
  addCP('洗翠冰岩怪','1892–1975','2365–2469','下雪／局部多雲','https://leekduck.com/raids/new-years-2027-therian-formes.html')
 ],
 [championsRotation]:[
  addCP('拉帝亞斯','1921–2006','2402–2507','強風',hub+'380/iv-chart'),
  addCP('拉帝歐斯','2090–2178','2613–2723','強風',hub+'381/iv-chart'),
  addCP('席多藍恩','2058–2145','2573–2681','晴天／下雪',hub+'485/iv-chart'),
  addCP('勾帕路翁','1649–1727','2061–2159','下雪／陰天',hub+'638/iv-chart'),
  addCP('代拉基翁','2026–2113','2533–2641','局部多雲／陰天',hub+'639/iv-chart'),
  addCP('畢力吉翁','1649–1727','2061–2159','晴天／陰天',hub+'640/iv-chart'),
  addCP('雷吉艾勒奇','1524–1602','1905–2002','下雨',hub+'894/iv-chart'),
  addCP('雷吉鐸拉戈','1614–1699','2017–2124','強風',hub+'895/iv-chart')
 ],
 '雷吉鐸拉戈':[addCP('雷吉鐸拉戈','1614–1699','2017–2124','強風',hub+'895/iv-chart')],
 '超級呆殼獸':[addCP('呆殼獸','1382–1454','1728–1817','下雨／強風',hub+'80/iv-chart')],
 '超級耿鬼':[addCP('耿鬼','1566–1644','1958–2055','霧／陰天',hub+'94/iv-chart')],
 '鳳王':[addCP('鳳王','2119–2207','2649–2759','晴天／強風',hub+'250/iv-chart')],
 '超級盔甲鳥':[addCP('盔甲鳥','1139–1204','1424–1506','下雪／強風',hub+'227/iv-chart')],
 '洛奇亞':[addCP('洛奇亞','2028–2115','2535–2645','強風',hub+'249/iv-chart')],
 '超級冰鬼護':[addCP('冰鬼護','1138–1203','1423–1504','下雪',hub+'362/iv-chart')],
 '超級列陣兵':[addCP('列陣兵','1278–1347','1598–1683','陰天',hub+'870/iv-chart')],
 '極巨化單首龍':[maxCP('單首龍','560–606',633)],
 '極巨化伊布':[maxCP('伊布','565–612',133)],
 '極巨化穿山鼠（阿羅拉）':[maxCP('穿山鼠（阿羅拉）','688–739','27-Alola')],
 '極巨化鯉魚王':[maxCP('鯉魚王','132–157',129)],
 '極巨化石丸子':[maxCP('石丸子','639–688',524)],
 '極巨化呆呆獸':[maxCP('呆呆獸','650–700',79)],
 '極巨化好壞星':[maxCP('好壞星','511–555',747)],
 '極巨化大顎蟻':[maxCP('大顎蟻','676–728',328)],
 [therianRaidBosses]:[
  addCP('龍捲雲（靈獸形態）','1756–1837','2196–2296','強風',hub+'641-Therian/iv-chart'),
  addCP('雷電雲（靈獸形態）','2002–2091','2503–2614','下雨／強風',hub+'642-Therian/iv-chart'),
  addCP('土地雲（靈獸形態）','2151–2241','2688–2801','晴天／強風',hub+'645-Therian/iv-chart')
 ],
 '暗影帝牙盧卡':[{
  ...addCP('暗影帝牙盧卡','2145–2307','2682–2884','下雪／強風',hub+'483-Shadow/iv-chart'),
  purifyCP:{lv20:2271,lv25:2839}
 }],
 [lowShadow.title]:shadowLowCP,
 '騎拉帝納（起源形態）':[cpData.origin],
 '騎拉帝納（別種形態）':[cpData.altered],
 '騎拉帝納（別種）團體戰時刻':[cpData.altered],
 '克雷色利亞、達克萊伊':[cpData.cresselia,cpData.darkrai],
 '克雷色利亞／達克萊伊團體戰時刻':[cpData.cresselia,cpData.darkrai],
 '代歐奇希斯（普通、攻擊、防禦、速度）':deoxys,
 '代歐奇希斯團體戰時刻':deoxys,
 '超級勾魂眼':[cpData.sableye],'超級詛咒娃娃':[cpData.banette],'超級巨金怪':[cpData.metagross],
 '皮可西極致超級團體戰日':[cpData.clefable],
 '暗影土地雲（化身）':[cpData.landorus],'暗影龍捲雲（化身）':[cpData.tornadus],
 '三星／一星團體戰':lowTier,
 '極巨化勾魂眼':[maxCP('勾魂眼','789–843',302)],'極巨化腕力':[machop],
 '極巨化妙喵':[maxCP('妙喵','669–719',677)],'極巨化幾何雪花':[maxCP('幾何雪花','1524–1598',615)],
 '蒼響（劍之王）團體戰時刻':[cpData.zacian],'藏瑪然特（盾之王）團體戰時刻':[cpData.zamazenta],
 '曠野地帶：全球':[cpData.zekrom,cpData.reshiram,cpData.kyurem],
 '曠野週':[cpData.zacian,cpData.zamazenta,maxCP('拉魯拉絲','275–308',280),machop,
  maxCP('雷吉斯奇魯','1326–1398',379),maxCP('雷吉鐸拉戈','1614–1699',895),
  maxCP('拉帝亞斯','1921–2006',380),maxCP('拉帝歐斯','2090–2178',381)]
};
tables[championsTitle]=[
 addCP('寶貝龍','612–660','765–826','強風',hub+'371/iv-chart'),
 addCP('火斑喵','545–591','682–739','晴天',hub+'725/iv-chart'),
 addCP('涼脊龍','662–712','827–891','強風／下雪',hub+'996/iv-chart'),
 addCP('雷丘','1180–1247','1476–1558','下雨',hub+'26/iv-chart'),
 addCP('烈咬陸鯊','2174–2264','2718–2830','強風／晴天',hub+'445/iv-chart'),
 addCP('轟擂金剛猩','1817–1899','2272–2374','晴天',hub+'812/iv-chart'),
 ...tables[championsRotation]
];
tables['超級拉帝歐斯']=[tables[championsRotation][1]];
tables['超級拉帝亞斯']=[tables[championsRotation][0]];
tables[johtoRaidBosses]=[
 addCP('雷公','1889–1972','2361–2466','下雨',hub+'243/iv-chart'),
 addCP('炎帝','1900–1984','2375–2480','晴天',hub+'244/iv-chart'),
 addCP('水君','1627–1704','2033–2130','下雨',hub+'245/iv-chart')
];
tables['超級大嘴娃']=[addCP('大嘴娃','877–934','1096–1167','下雪／陰天',hub+'303/iv-chart')];
tables['超級大鋼蛇']=[addCP('大鋼蛇','1308–1379','1635–1724','下雪／晴天',hub+'208/iv-chart')];
tables['萊希拉姆']=[addCP('萊希拉姆','2217–2307','2771–2884','晴天／強風',hub+'643/iv-chart')];
tables['超極巨化千面避役極巨對戰補償場']=tables['超極巨化千面避役極巨對戰日'];
tables['超極巨化顫弦蠑螈極巨對戰日']=[
 addCP('超極巨化顫弦蠑螈（高調的樣子）','1413–1486',null,null,hub+'849-Amped'),
 addCP('超極巨化顫弦蠑螈（低調的樣子）','1413–1486',null,null,hub+'849-Low_Key')
];
tables['暗影帕路奇亞']=[{...addCP('暗影帕路奇亞','2118–2280','2648–2850','下雨／強風',hub+'484-Shadow/iv-chart'),purifyCP:{lv20:2244,lv25:2805}}];
for(const name of ['雷吉鐸拉戈',championsRotation,'鳳王','洛奇亞',therianRaidBosses,'超級拉帝歐斯','超級拉帝亞斯',johtoRaidBosses,'萊希拉姆']){
 tables[name+'團體戰時刻']=tables[name];
}
const lowTierByStart={
 '2026-11-16':lowTier,
 '2026-12-01':[
  ['皮可西','1322–1392','1653–1741','陰天'],
  ['老翁龍','1588–1665','1985–2081','局部多雲／強風'],
  ['詭角鹿','1486–1561','1858–1952','局部多雲／強風'],
  ['海星星','613–661','766–826','下雨'],
  ['食夢夢','605–654','757–818','強風'],
  ['哥德寶寶','500–543','625–679','強風'],
  ['樹枕尾熊','1403–1475','1754–1844','局部多雲']
 ].map((row,i)=>addCP(...row,hub+[36,780,899,120,517,574,775][i]+'/iv-chart')),
 '2026-12-08':[
  ['椰蛋樹（阿羅拉）','1643–1722','2055–2153','晴天／強風'],
  ['鑽角犀獸','1736–1816','2170–2270','晴天／局部多雲'],
  ['河馬獸','1684–1763','2105–2204','晴天'],
  ['地鼠（阿羅拉）','352–389','440–486','晴天／下雪'],
  ['大舌貝','571–617','713–771','下雨'],
  ['蔓藤怪','1212–1278','1515–1598','晴天'],
  ['小貓怪','458–500','572–625','下雨']
 ].map((row,i)=>addCP(...row,hub+['103-Alola',112,450,'50-Alola',90,114,403][i]+'/iv-chart')),
 '2026-12-15':[
  ['果然翁','532–586','665–733','強風'],
  ['風鈴鈴','1224–1291','1530–1614','強風'],
  ['勇士雄鷹（洗翠）','1531–1608','1914–2010','強風'],
  ['勾魂眼','789–843','986–1054','霧'],
  ['瑪沙那','359–396','449–495','陰天／強風'],
  ['搬運小匠','699–751','874–939','陰天'],
  ['哭哭面具','516–561','646–701','霧']
 ].map((row,i)=>addCP(...row,hub+[202,358,'628-Hisuian',302,307,532,562][i]+'/iv-chart')),
 '2026-12-16':[
  ['隆隆岩（阿羅拉）','1608–1685','2010–2106','局部多雲／下雨'],
  ['三合一磁怪','1348–1420','1686–1775','下雨／下雪'],
  ['嘎啦嘎啦（阿羅拉）','988–1048','1235–1311','晴天／霧'],
  ['卡蒂狗（洗翠）','703–755','879–944','晴天／局部多雲'],
  ['銅鏡怪','305–344','381–430','下雪／強風'],
  ['傘電蜥','489–533','612–666','下雨／局部多雲'],
  ['咚咚鼠','991–1051','1239–1315','下雨／陰天']
 ].map(row=>addCP(...row,currentRaids)),
 '2026-12-29':[
  ['雷丘（阿羅拉）','1238–1306','1548–1633','下雨／強風'],
  ['火爆猴','1239–1307','1549–1634','陰天'],
  ['阿勃梭魯','1370–1443','1712–1805','霧'],
  ['腕力','678–730','848–913','陰天'],
  ['妙喵','669–719','837–899','強風'],
  ['冰寶','645–694','806–868','下雪'],
  ['鹽石寶','508–552','635–690','局部多雲']
 ].map(row=>addCP(...row,december29Lineup))
};
function catchCP(item){
 const rows=item.tier==='low'?lowTierByStart[item.start]:tables[item.title];
 if(!rows)return '';
 const weather=rows.some(row=>row.lv25);
 const body=rows.map(({name,lv20,lv25,weather:boost,source,purifyCP})=>'<tr><th scope="row"><a href="'+source+'" target="_blank" rel="noopener">'+name+'</a></th><td>'+lv20+'</td>'+
  (weather?'<td>'+(lv25||'—')+'</td><td>'+(boost||'—')+'</td>':'')+'</tr>'+
  (purifyCP?'<tr><th scope="row">13/13/13</th><td>'+purifyCP.lv20+'</td><td>'+purifyCP.lv25+'</td><td>'+(boost||'—')+'</td></tr>':'')).join('');
 return '<h3>捕獲 CP</h3>'+(!weather?'<p class="muted">極巨對戰固定 Lv.20。</p>':'')+
  '<div class="cp-scroll"><table><thead><tr><th scope="col">捕獲寶可夢</th><th scope="col">Lv.20</th>'+
  (weather?'<th scope="col">Lv.25</th><th scope="col">加成天氣</th>':'')+'</tr></thead><tbody>'+body+'</tbody></table></div>';
}


const octoberCP=[
 ['哲爾尼亞斯','2073–2160','2591–2701','陰天',716],
 ['伊裴爾塔爾','2073–2160','2591–2701','強風／霧',717],
 ['帝牙盧卡','2217–2307','2771–2884','強風／下雪',483],
 ['帕路奇亞','2190–2280','2737–2850','下雨／強風',484]
];
for(const [name,lv20,lv25,weather,id] of octoberCP){
 const rows=[addCP(name,lv20,lv25,weather,hub+id+'/iv-chart')];
 tables[name]=rows;
 tables[name+'團體戰時刻']=rows;
}
tables['騎拉帝納（起源形態）團體戰時刻']=[cpData.origin];
for(const [title,name,lv20,lv25,weather,source] of [
 ['超級大食花','大食花','1332–1389','1666–1736','晴天／陰天','https://pokemongohub.net/post/guide/mega-victreebel-raid-guide/'],
 ['超級水箭龜','水箭龜','1338–1409','1673–1761','下雨',hub+'9-Mega/iv-chart'],
 ['超級快龍','快龍','2079–2167','2599–2709','強風',hub+'149-Mega/iv-chart'],
 ['超級噴火龍 X／Y','噴火龍','1574–1651','1968–2064','晴天／強風',hub+'6/iv-chart'],
 ['水晶燈火靈極致超級團體戰日','水晶燈火靈','1784–1867','2231–2335','晴天／霧','https://pokemongohub.net/post/guide/super-mega-chandelure-raid-guide/']
])tables[title]=[addCP(name,lv20,lv25,weather,source)];
for(const [name,range,id] of [['淚眼蜥','579–627',816],['燒火蚣','553–599',850],['稚山雀','344–380',821],['狃拉','1107–1172',215]])tables['極巨化'+name]=[maxCP(name,range,id)];
tables['超極巨閃焰王牌極巨對戰日']=[addCP('超極巨化閃焰王牌','1646–1724',null,null,hub+'815-Gigantamax')];
tables['暗影雷電雲（化身）']=[{...addCP('暗影雷電雲（化身）','1762–1911','2203–2389','下雨／強風',hub+'642-Incarnate_Shadow/iv-chart'),purifyCP:{lv20:1878,lv25:2347}}];

function eventSections(item){
 const sectionNames={debut:'首度登場的寶可夢',shiny:'首度開放的異色寶可夢',bonuses:'活動獎勵加碼內容',wild:'地圖上遇見的寶可夢',raids:'團體戰',other:'其餘'};
 const sections={...item.sections};
 for(const [type,detail] of item.highlights||[]){
  const key=type==='寶可夢首次登場'?'debut':type==='異色首次開放'?'shiny':'other';
  if(type==='特殊造型'&&['萬聖節 2026 Part I','萬聖節 2026 Part II'].includes(item.title))continue;
  if(item.title==='Twilight Wishes'&&(type==='異色機率提高'||detail.includes('冠飾')))continue;
  (sections[key]??=[]).push(key==='other'?type+'｜'+detail:detail);
 }
 return Object.entries(sectionNames).map(([key,title])=>{
  const entries=sections[key];
  return entries?.length?'<section class="event-highlights"><h3>'+title+'</h3><ul>'+entries.map(detail=>'<li>'+detail+'</li>').join('')+'</ul></section>':'';
 }).join('');
}

function showDetail(item){
 $('body').innerHTML='<h2 id="event-title">'+item.title+'</h2><p>'+(item.start?range(item)+' · 台灣時間':'換檔日期待確認')+'</p>'+(item.summary?'<p>'+item.summary+'</p>':'')+
 (item.bosses?'<dl class="raid-list">'+Object.entries(categories).filter(([key])=>(item.shownBosses||item.bosses)[key]).map(([key,name])=>'<dt>'+name+'</dt><dd>'+(item.shownBosses||item.bosses)[key]+'</dd>').join('')+'</dl>':'')+
 (item.community?'<h3>玩家整理</h3><p>'+item.community+'</p>':'')+
 eventSections(item)+catchCP(item)+
 '<h3>來源</h3><ul>'+item.links.map(([name,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener">'+name+'</a></li>').join('')+'</ul>';
 window.eventRankings?.attach(item);
 $('detail').showModal();
 $('detail').scrollTop=0;
};
$('detail').setAttribute('aria-labelledby','event-title');
const dataUpdated = $('data-updated');
if (dataUpdated) {
 dataUpdated.dateTime = dataUpdatedAt;
 dataUpdated.textContent = new Intl.DateTimeFormat('sv-SE', {
  timeZone:'Asia/Taipei', dateStyle:'short', timeStyle:'short'
 }).format(new Date(dataUpdatedAt));
 dataUpdated.parentElement.hidden = false;
}
render();
scrollToToday();
