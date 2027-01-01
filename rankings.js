window.eventRankings=(()=>{
 const badges=[
   ['大師聯盟','#60219a','#ff9fdf',3],
   ['高級聯盟','#252d42','#ffda44',2],
   ['超級聯盟','#1564af','#ff544b',1],
   ['PvE 團體戰攻擊手'],['極巨對戰攻擊手']
 ];
 // Only the five badge designs are shared. Each button gets its own SVG and action.
 const badgeTemplates=[];
 function mark([label,base,accent,count]){
   const icon=document.createElement('span');
   icon.className='rankMark';
   icon.setAttribute('role','img');
   icon.setAttribute('aria-label',label);
   icon.setAttribute('aria-hidden','true');
   if(label==='極巨對戰攻擊手'){
     icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#ad2769"/><path d="M5 17V7l7 7 7-7v10" fill="none" stroke="white" stroke-linejoin="round" stroke-width="2.5"/></svg>';
     return icon;
   }
   const sword='<path d="M4 3L8 4L18 15L15 18L4 7Z" fill="white"/><path d="M13 19L19 13M17 17L21 21" stroke="#ffcf69" stroke-width="2.5" stroke-linecap="round"/>';
   const shield='<path d="M2 3H22V10Q22 17 12 23Q2 17 2 10Z" fill="'+base+'" stroke="#bac7d5" stroke-width="1.3"/>';
   const stripes=Array.from({length:count},(_,i)=>{
     const x=12+(i-(count-1)/2)*4;
     return '<path d="M'+(x+2)+' 6l-4 9" stroke="'+accent+'" stroke-width="2.6"/>';
   }).join('');
   icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(count?shield+stripes:
     '<circle cx="12" cy="12" r="12" fill="#116257"/><g transform="translate(2.4 2.4) scale(.8)">'+sword+'<g transform="translate(24 0) scale(-1 1)">'+sword+'</g></g>')+'</svg>';
   return icon;
 }

 const evolutions={
   '小拉達（阿羅拉）':'拉達（阿羅拉）',
   '臭泥（阿羅拉）':'臭臭泥（阿羅拉）',
   '小拳石（阿羅拉）':'隆隆石（阿羅拉） 隆隆岩（阿羅拉）',
   '六尾（阿羅拉）':'九尾（阿羅拉）',
   '喵喵（阿羅拉）':'貓老大（阿羅拉）',
   '地鼠（阿羅拉）':'三地鼠（阿羅拉）',
   '木木梟':'投羽梟 狙射樹梟',
   '火斑喵':'炎熱喵 熾焰咆哮虎',
   '小篤兒':'喇叭啄鳥 銃嘴大鳥',
   '貓鼬少':'貓鼬探長',
   '好勝蟹':'好勝毛蟹',
   '童偶熊':'穿著熊',
   '岩狗狗':'鬃岩狼人（白晝） 鬃岩狼人（黑夜） 鬃岩狼人（黃昏）',
   '偽螳草':'蘭螳花',
   '膽小蟲':'具甲武者',
   '強顎雞母蟲':'蟲電寶 鍬農炮蟲',
   '沙丘娃':'噬沙堡爺',
   '萌虻':'蝶結萌虻',
   '泥驢仔':'重泥挽馬',
   '睡睡菇':'燈罩夜菇',
   '甜竹竹':'甜舞妮 甜冷美后',
   '心鱗寶':'鱗甲龍 杖尾鱗甲龍',
   '皮皮':'皮可西',
   '走路草':'臭臭花 霸王花 美麗花',
   '圓絲蛛':'阿利多斯',
   '夢妖':'夢妖魔',
   '熊寶寶':'圈圈熊 月月熊',
   '溜溜糖球':'雨翅蛾',
   '小灰怪':'大宇怪',
   '禿鷹丫頭':'禿鷹娜',
   '墓仔狗':'墓揚犬',
   '屬性：空':'銀伴戰獸',
   '卡蒂狗（洗翠）':'風速狗（洗翠）',銅鏡怪:'青銅鐘',傘電蜥:'光電傘蜥',三合一磁怪:'自爆磁怪',
   暗影大岩蛇:'暗影大鋼蛇',暗影迷你龍:'暗影哈克龍 暗影快龍',
   暗影刺球仙人掌:'暗影夢歌仙人掌',暗影好啦魷:'暗影烏賊王',
   伊布:'水伊布 雷伊布 火伊布 太陽伊布 月亮伊布 葉伊布 冰伊布 仙子伊布',
   '穿山鼠（阿羅拉）':'穿山王（阿羅拉）',鯉魚王:'暴鯉龍',石丸子:'地幔岩 龐岩怪',
   呆呆獸:'呆殼獸 呆呆王',好壞星:'超壞星',大顎蟻:'超音波幼蟲 沙漠蜻蜓',
   大舌貝:'刺甲貝',海星星:'寶石海星',吼吼鯨:'吼鯨王',滴蛛:'滴蛛霸',刺梭魚:'戽斗尖梭',輕飄飄:'胖嘟嘟',
   腕力:'豪力 怪力',妙喵:'超能妙喵（雄性） 超能妙喵（雌性）',冰寶:'冰岩怪',鹽石寶:'鹽石壘 鹽石巨靈',火爆猴:'棄世猴',
   蘑蘑菇:'斗笠菇',角金魚:'金魚王',鐵炮魚:'章魚桶',螢光魚:'霓虹魚',
   臭鼬噗:'坦克臭鼬',迷你冰:'多多冰 雙倍多多冰',小炭仔:'大炭車 巨炭山',
   毛辮羊:'毛毛角羊',蟲電寶:'鍬農炮蟲',鈴鐺響:'風鈴鈴',皮卡丘:'雷丘',喵喵:'貓老大',
   胖丁:'胖可丁',咕咕:'貓頭夜鷹',凱西:'勇基拉 胡地',伽勒爾魔牆人偶:'踏冰人偶',
   長尾怪手:'雙尾怪手',球球海獅:'花漾海獅 西獅海壬',利歐路:'路卡利歐',
   毒電嬰:'顫弦蠑螈（高調的樣子）',小卡比獸:'卡比獸',木守宮:'森林蜥蜴 蜥蜴王',
   炭小侍:'紅蓮鎧騎 蒼炎刃鬼',猴怪:'火爆猴 棄世猴',幕下力士:'鐵掌力士',
   滑滑小子:'頭巾混混',伽勒爾大蔥鴨:'蔥遊兵',無畏小子:'飛腿郎 快拳郎 戰舞郎',拳拳蛸:'八爪武師'
 };
 // Additional encounters outside the raid CP table. Never infer from bonus text.
 const extra={
   'Pokémon GO × Duolingo 限時調查':'皮卡丘 喵喵 聒噪鳥 路卡利歐',
   'GO Pass：12 月':'酋雷姆',
   'GO Pass：1 月':'萊希拉姆',
   '冬日假期':'信使鳥 迷你冰 幾何雪花 蔓藤怪 帕底亞烏波',
   '冬日禮物限時調查':'信使鳥 樹才怪 小炭仔',
   '鈴鐺響孵化日':'鈴鐺響',
   '2027 新年活動':'凱西 長尾怪手 球球海獅 伽勒爾魔牆人偶 沙奈朵 象牙豬 利歐路 毒電嬰 小卡比獸',
   '1 月木守宮經典社群日':'木守宮','1 月炭小侍社群日':'炭小侍',
   '冬季遠足：暖身':'猴怪 腕力 幕下力士 滑滑小子 伽勒爾大蔥鴨 無畏小子 利歐路 拳拳蛸 戴馬拉松遮陽帽的皮卡丘',
   '雪妖女極致超級團體戰日':'黑魯加',
   '出門釣魚中':'弱丁魚（單獨的樣子） 弱丁魚（魚群的樣子） 角金魚 鯉魚王 鐵炮魚 螢光魚 呆呆獸 大舌貝 海星星 拉普拉斯 大力鱷 巨牙鯊 吼吼鯨 滴蛛 刺梭魚 巨翅飛魚 輕飄飄 好壞星'
 };
 const dialog=document.getElementById('detail'), body=document.getElementById('body');
 const heads=['大師','高級','超級','PvE 攻擊手','極巨對戰'];
 // GO Hub Max Attack damage by move type, checked 2026-12-18.
 const maxRanks={
   千面避役:[['水',1]],'顫弦蠑螈（高調的樣子）':[['電',1]],'顫弦蠑螈（低調的樣子）':[['電',1]],
   伊布:[['一般',29]],水伊布:[['水',10]],雷伊布:[['電',5]],火伊布:[['火',5]],
   太陽伊布:[['超能力',4]],月亮伊布:[['惡',16]],葉伊布:[['草',5],['一般',9]],
   冰伊布:[['冰',2]],仙子伊布:[['妖精',3],['一般',10]],
   '穿山鼠（阿羅拉）':[['冰',13],['鋼',17]],
   '穿山王（阿羅拉）':[['幽靈',6],['冰',9],['鋼',12]],
   鯉魚王:[['水',26]],暴鯉龍:[['水',6],['惡',6],['龍',12]],
   石丸子:[['岩石',8],['一般',31]],地幔岩:[['岩石',5],['地面',12]],
   龐岩怪:[['岩石',2],['地面',6],['一般',7]],
   大顎蟻:[['蟲',7],['地面',9]],超音波幼蟲:[['地面',14],['龍',17]],
   沙漠蜻蜓:[['地面',4],['龍',10]]
 };
 const limits={3:20,4:10};
 const ranked=(v,i)=>i in limits?v.some(([,n])=>n<=limits[i]):!!v;
 const megaForms={噴火龍:['超級噴火龍Ｘ','超級噴火龍Ｙ']};
 const cpNames=name=>name.replace(/^(超極巨化|極巨化|複製|假日服飾|節慶裝飾|戴著派對禮帽的|戴著蝴蝶結的|戴著新年裝飾品的|戴馬拉松遮陽帽的)/,'');
 function targets(name,columns){
   const base=cpNames(name);
   const forms=[base];
   if(!name.startsWith('複製')&&!name.endsWith('的皮卡丘')&&evolutions[base])forms.push(...evolutions[base].split(' '));
   const rows=forms.map(f=>({
     name:f===base&&name.startsWith('複製')?name:f,
     from:f!==base?base:'',values:[...(rankData[f]||[null,null,null,[]]),maxRanks[f]||[]]
   }));
   if(!name.startsWith('複製')){
     for(const form of forms){
       for(const mega of megaForms[form]||['超級'+form]){
         if(rankData[mega])rows.push({name:mega,from:'',megaFrom:form,values:[null,null,null,rankData[mega][3],[]]});
       }
     }
   }
   return rows.filter(row=>columns.some(i=>ranked(row.values[i],i)));
 }
 function cell(value,i){
   const outside='<span>排名外</span>', unknown='<span>未列榜</span>';
   if(i>=3){
     const hits=value.filter(([,n])=>n<=limits[i]);
     return hits.length?hits.map(([type,n])=>type+' <b>#'+n+'</b>').join(' · '):value.length?outside:unknown;
   }
   if(!value)return value===false?outside:unknown;
   return '<b>#'+value[0]+'</b>'+(value[1]?'<small>'+value[1]+'</small>':'');
 }
 let restore=null;
 dialog.addEventListener('cancel',e=>{if(restore){e.preventDefault();restore()}});
 dialog.addEventListener('close',()=>restore?.());
 function show(trigger,title,rows,columns){
   const pos=dialog.scrollTop;
   const panel=document.createElement('section');
   panel.id='rankPanel';
   panel.className='ranking-panel';
   const results=rows.length?
     '<table aria-label="對戰排名"><thead><tr><th>寶可夢</th>'+columns.map(i=>'<th>'+heads[i]+'</th>').join('')+'</tr></thead><tbody>'+
     rows.map(r=>'<tr><th scope="row">'+r.name+(r.megaFrom?'<small>由'+r.megaFrom+'超級進化</small>':r.from?'<small>由'+r.from+'進化</small>':'')+'</th>'+
       columns.map(i=>'<td data-label="'+heads[i]+'">'+cell(r.values[i],i)+'</td>').join('')+'</tr>').join('')+
     '</tbody></table>':'<p>這場活動的寶可夢及可進化型態，目前查無符合門檻的排名。</p>';
   panel.innerHTML='<button id="backDetail">← 返回活動詳情</button><h2 id="rankTitle">對戰排名</h2><p></p>'+
     results+'<p>排名外表示超過門檻（PvP 前 200、PvE 屬性前 20'+(columns.includes(4)?'、極巨屬性前 10':'')+'）。未列榜表示查無對應資料。</p>'+
     '<p>'+rankDate+' · <a href="https://pvpoke.com/rankings/" target="_blank" rel="noopener">PvPoke</a> · <a href="https://db.pokemongohub.net/" target="_blank" rel="noopener">GO Hub</a></p>';
   if(columns.includes(4)){
     panel.classList.add('maxRanks');
     panel.querySelector('p:last-child').insertAdjacentHTML('beforeend',' · <a href="https://db.pokemongohub.net/best/dynamax-attackers-per-type" target="_blank" rel="noopener">極巨對戰屬性榜</a>');
   }
   panel.querySelector('p').textContent=title;
   body.hidden=true;
   dialog.append(panel);
   dialog.setAttribute('aria-labelledby','rankTitle');
   dialog.scrollTop=0;
   const back=panel.querySelector('button');
   back.focus({preventScroll:true});
   restore=()=>{
     panel.remove();
     body.hidden=false;
     dialog.setAttribute('aria-labelledby','event-title');
     if(dialog.open)trigger.focus({preventScroll:true});
     dialog.scrollTop=pos;
     restore=null;
   };
   back.onclick=restore;
 }
 function attach(item){
   const shadowRoster=item.kind==='lowShadow';
   if(typeof rankData==='undefined'||(!shadowRoster&&(!item.end||item.end<'2026-12-18')))return;
   const rows=new Map();
   const columns=[0,1,2,3];
   if(item.kind==='max'||/^(超極巨化|極巨化|極巨對戰日)/.test(item.title))columns.push(4);
   function collect(name){
     const found=targets(name,columns);
     for(const r of found)if(!rows.has(r.name)||!r.from)rows.set(r.name,r);
     return found;
   }
   function decorate(link,name){
     const found=collect(name);
     const group=document.createElement('span');
     group.className='rankIcons';
     group.append(...rankingTriggers(name,columns,found));
     if(group.childElementCount)link.after(group);
   }
   const links=body.querySelectorAll('.cp-scroll th a');
   for(const link of links)decorate(link,link.textContent);
   const dateLine=body.querySelector('h2 + p');
   if(item.featured&&!links.length){
     const list=document.createElement('ul');
     list.className='rankFeatured';
     for(const name of item.featured){
       const line=document.createElement('li'),label=document.createElement('strong');
       label.textContent=name;
       line.append(label);
       decorate(label,name.replace(/^超級/,''));
       if(!line.querySelector('button'))line.append('目前查無符合門檻的排名');
       list.append(line);
     }
     dateLine.after(list);
   }
   if(item.wildNames)item.wildNames.forEach(collect);
   if(extra[item.title])extra[item.title].split(' ').forEach(collect);
   if(!rows.size&&!['spotlight','raidHour'].includes(item.kind))return;
   const trigger=document.createElement('button');
   trigger.id='viewRanks';
   trigger.innerHTML='查看對戰排名 <span aria-hidden="true">'+(rows.size?rows.size+' 隻寶可夢　':'')+'→</span>';
   dateLine.after(trigger);
   trigger.onclick=()=>show(trigger,item.title,[...rows.values()],columns);
 }
 let captureRankDialog;
 function showCaptureRanking(name,columns,matches){
   if(!captureRankDialog){
     captureRankDialog=document.createElement('dialog');
     captureRankDialog.className='capture-rank-dialog ranking-panel';
     captureRankDialog.setAttribute('aria-labelledby','capture-rank-title');
     captureRankDialog.innerHTML='<form method="dialog"><button autofocus>關閉</button></form>'+
       '<h2 id="capture-rank-title"></h2><div class="capture-rank-scroll"><table>'+
       '<thead><tr></tr></thead><tbody></tbody></table></div>';
     document.body.append(captureRankDialog);
   }
   captureRankDialog.querySelector('h2').textContent=name+'的對戰排名';
   captureRankDialog.classList.toggle('maxRanks',columns.includes(4));
   const headings=captureRankDialog.querySelector('thead tr');
   headings.replaceChildren();
   for(const label of ['寶可夢',...columns.map(i=>heads[i])]){
     const heading=document.createElement('th');
     heading.scope='col';
     heading.textContent=label;
     headings.append(heading);
   }
   const tableBody=captureRankDialog.querySelector('tbody');
   tableBody.replaceChildren();
   for(const match of matches){
     const row=tableBody.insertRow();
     const species=document.createElement('th');
     species.scope='row';
     species.textContent=match.name;
     row.append(species);
     for(const column of columns){
       const result=row.insertCell();
       result.dataset.label=heads[column];
       result.innerHTML=cell(match.values[column],column);
     }
   }
   captureRankDialog.showModal();
 }
 function rankingTriggers(name,columns,rows){
   return columns.flatMap(i=>{
     if(!rows.some(row=>ranked(row.values[i],i)))return [];
     const icon = badgeTemplates[i] ??= mark(badges[i]);
     const trigger=document.createElement('button');
     trigger.type='button';
     trigger.className='capture-rank-trigger';
     trigger.title=name+' · '+badges[i][0];
     trigger.setAttribute('aria-label',trigger.title);
     trigger.setAttribute('aria-haspopup','dialog');
     trigger.append(icon.cloneNode(true));
     trigger.onclick=()=>showCaptureRanking(name,columns,rows);
     return [trigger];
   });
 }
 function captureIcons(name,items){
   if(typeof rankData==='undefined')return [];
   const columns=[0,1,2,3];
   if(items.some(item=>item.kind==='max'||/^(超極巨化|極巨化|極巨對戰日)/.test(item.title)))columns.push(4);
   return rankingTriggers(name,columns,targets(name,columns));
 }
 return {attach,captureIcons};
})();
