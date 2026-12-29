'use strict';
const $=id=>document.getElementById(id);
const samples=[[["序幕", "十年前那场大潮吞没回声港低街的夜晚，卢西恩的恩师独自前往白塔，从此杳无音讯。"], ["序幕", "十年过去，卢西恩守着红枫井坡的小圣堂，照料双目失明的师母。每个清晨，他都会提着熄灯杆沿石阶而下，将一夜未熄的街灯逐一合上。"], ["序幕", "师母习惯在晨雾里挽着他的手臂。只要空气中飘来红枫花油的暖香，她便知道石井就在前方。"], ["序幕", "然而今天清晨，迎面吹来的却是刺骨的海腥气。卢西恩刚收起熄灯杆，身后却响起一声极轻的火苗跳动声。"], ["师母", "卢西恩……你刚才不是已经把井边那盏灯熄掉了吗？"], ["卢西恩", "是，就在一息之前。奇怪，灯芯竟自己重新燃起来了……师母，石阶上有积水，您挽紧些。"]], [["序幕", "海鸥群岛远离主陆，越冬的粮食全赖海运。每逢入冬，瓦伦丁公爵的商行便抬高航价，令无数渔户苦不堪言。"], ["序幕", "唯有群岛传承已久的冬航竞标能打破垄断——谁夺下头名，来年全群岛的冬粮运约便归谁，连公爵也不得违抗。"], ["序幕", "船长玛琳押上了半生积蓄修整新船，誓要赢下这一仗。只是每当海风转冷，她仍会想起十年前沉在鲸骨湾的那艘旧船。"], ["序幕", "清晨的试航号角即将吹响。玛琳俯身轻敲刚补好的船舷，听着清脆的木声露出笑意。"], ["玛琳", "听听这回声，结实得很！这一回，总算不必一边抢风一边往外舀水了。"], ["玛琳", "诸位，等我们拿下冬粮航约，第一船新麦先靠哪座码头的岸？"]], [["序幕", "从前每逢深夜有人叩门求医，卡琳总会抢先披衣去开木门。母亲背起药箱，她便提着风灯一路相送至栈桥尽头。"], ["序幕", "半年前，母亲因连日救治染上潮寒的船民积劳病逝。卡琳默默接过了那只沉甸甸的药箱，如今深夜提灯的人，换成了年幼的妹妹安妮。"], ["序幕", "薄晨水汽漫过棕榈水村。刚看完夜诊的卡琳疲惫地走回桥头，却骤然停下脚步——往日喧闹的早市，今天静得令人心悸。"], ["序幕", "静悄悄的河面上，一张无人牵引的渔网顺着薄雾缓缓漂到了她的鞋边。"], ["卡琳", "老人家，渔网漂走了……您怎么坐在船头睡着了？早上寒气重，当心着凉。"], ["渔妇", "卡琳，你快来看看！我喊了他半个时辰，怎么推都推不醒，可他脸上还在一直笑……"]], [["序幕", "十年前那个瓢泼雨夜，一列失控的矿车冲下赭岩矿镇的陡坡。老车长布鲁诺折了一条腿，许多矿工再没能活着走出矿道。"], ["序幕", "自那日起，全镇手艺最精湛的铸匠加雷斯熄灭了赤铁大炉。学徒尼克日日擦拭着那柄长柄方锤，却再没见过师父将它举起。"], ["序幕", "黄昏时分，沉寂多年的深矿汽笛骤然长鸣。瓦伦丁公爵的商会强征人手重开废矿，成箱封蜡的重石堆得比车帮还要高。"], ["序幕", "加雷斯沉默地立在铁铺檐下，望着坡顶——拄着铁拐的布鲁诺，正一瘸一拐地挡在满载矿车的车头之前。"], ["布鲁诺", "停下！至少卸掉一半货箱！这条荒废了十年的老铁轨，根本扛不住这么沉的列车！"], ["商会监工", "这是瓦伦丁公爵限期催要的急货，延误一天你拿什么赔？滚开，老瘸子！"]], [["序幕", "每到一处落脚献唱，总有仰慕者劝维丝去静席大剧场碰碰运气。每逢此时，她只会拨一记轻巧的尾音，笑着问对方要不要再听一曲。"], ["序幕", "无人知晓，她的琴声最初正是响起在那座金碧辉煌的剧场里——当年若非乐师恩师费里克斯拼死相护，她根本无从脱身。"], ["序幕", "这些年来，维丝带着琴童托比四海巡演，再荒僻的渔村与峡谷都肯登台，唯独远远绕开静席剧院街。"], ["序幕", "暮色沉入回音弦峡。最后一位听众散去，维丝正要合上琴箱，石桥阶下却传来一阵急促而湿漉漉的脚步声。"], ["托比", "维丝！桥下刚划过一条红篷小艇，船上有人往浅滩扔了这个防水琴盒！"], ["维丝", "浑身都湿透了，你竟敢直接跳下急流去捞？过来，把披肩先裹上。"]], [["序幕", "灰雪山口的牧人每年入冬都在等一头老白鹿。只要白鹿领着鹿群南迁，牧民便知大雪将至，该赶羊下谷避寒。"], ["序幕", "孤猎人罗南守在山口多年，对整片雪岭的地形了如指掌——唯独有一条规矩从不破例：但凡穿着硬底军靴来问路的，他连门也不会开。"], ["序幕", "昨夜暴雪封死了北坡。清晨，罗南循着火盆沿雪线巡视，年轻的牧童却连帽子都没戴好，跌跌撞撞地朝他狂奔而来。"], ["牧童", "罗南！快跟我去羊圈——领头的那头老白鹿撞进木栏了，它肩上插着一支箭！"], ["罗南", "把你的围巾解下来。轻轻蒙住它的眼睛，别让它看见刀光。"]], [["序幕", "十年前的大潮冲毁了回声港的户籍库。无数流离失所的船民漂泊至北海荒礁，却拿不出半纸文书证明自己的来历。"], ["序幕", "时任墨池修院抄经官的奥托于心不忍，私下替他们补造了落籍文书。而亲手将这桩伪造罪呈上法庭的，正是他教导成才的儿子——赛伦。"], ["序幕", "奥托被革职流放。此后整整十年，父子二人再未同桌吃过一顿饭。如今已是巡回审理官的赛伦，再度接手了一桩棘手的领海地契案。"], ["序幕", "墨池修院的石拱庭院细雨绵绵。卫兵押着被告步入木栏，赛伦自卷宗上抬起冷峻的青瞳，正好迎上了父亲平静的目光。"], ["公爵代理人", "审理官阁下，人证物证俱在！这批北海渔民非法侵占瓦伦丁公爵的领礁，更暗中盗采岛下海矿，而教唆他们伪造地契的主谋，正是这位曾有前科的奥托！"], ["老奥托", "抬头看着我，赛伦。十年前你举发我的时候，脊背可是挺得笔直。"]], [["序幕", "麦风集市的风铃台幕布，正面绣着翻涌的金黄麦穗，背面却刻满了一道道歪斜的横线——记着戏班收留的孤儿们每年长高了多少。"], ["序幕", "露娜也是在这块幕布后长大的。从前每次量身高，她总爱悄悄踮起脚尖，好让老团长埃琳娜夸她快能独当一面了。"], ["序幕", "秋祭开演清晨，老团长旧疾复发卧床不起，连向来压阵的师姐薇拉也不辞而别。露娜强作镇定，正蹲在后台替最小的孩子缝好拖地的裙摆。"], ["序幕", "最后一针刚落，台前骤然传来沉闷的铁锤敲击声。掀开幕布一角，镇长正领着公爵商行的人往台柱上钉封条。"], ["镇长", "封条钉牢！风铃台年久失修，即日拆除，这块高坡地已划给公爵商行建越冬粮仓！"], ["戏班孩童", "露娜姐姐，团长起不来床，薇拉姐姐也走了……台子要是拆了，我们晚上睡在哪里呀？"]]];
const areas=[["回声港 · 拱桥", [[19, "苍柏古道", "外街"], [73, "双灯旅店", "室内"], [20, "回声港 · 拱桥", "目的地"]]], ["旧渠", [[74, "断渠林道", "外街"], [75, "守林人小屋", "室内"], [21, "旧渠", "目的地"]]], ["白塔圣堂", [[80, "长明圣阶", "外街"], [24, "守夜礼堂", "室内"], [25, "白塔圣堂", "目的地"]]], ["潮汐圣庭", [[76, "分潮海湾", "外街"], [77, "领航所", "室内"], [22, "潮汐圣庭", "目的地"]]], ["圣油坊", [[4, "红枫井坡", "外街"], [30, "红叶油坊", "室内"], [31, "圣油坊", "目的地"]]], ["断帆港", [[7, "海鸥群岛", "外街"], [35, "候潮旅店", "室内"], [36, "断帆港", "目的地"]]], ["白芦沼", [[39, "棕榈水村", "外街"], [40, "草药工坊", "室内"], [41, "白芦沼", "目的地"]]], ["赤铁炉", [[44, "赭岩矿镇", "外街"], [45, "风车铁铺", "室内"], [46, "赤铁炉", "目的地"]]], ["悬琴厅", [[49, "回音弦峡", "外街"], [50, "试音酒馆", "室内"], [51, "悬琴厅", "目的地"]]], ["雾杉岭", [[54, "灰雪山口", "外街"], [55, "猎人暖屋", "室内"], [56, "雾杉岭", "目的地"]]], ["沉卷库", [[59, "墨池修院", "外街"], [60, "彩窗抄经室", "室内"], [61, "沉卷库", "目的地"]]], ["风铃台", [[64, "麦风集市", "外街"], [65, "百铃酒坊", "室内"], [66, "风铃台", "目的地"]]], ["沉钟海窟", [[78, "铁链暗滩", "外街"], [79, "司秤房", "室内"], [23, "沉钟海窟", "目的地"]]], ["星璃花房", [[32, "双光苗圃", "外街"], [33, "花匠小屋", "室内"], [34, "星璃花房", "目的地"]]], ["鲸骨湾", [[37, "流沙商港", "外街"], [38, "补帆铺", "室内"], [8, "鲸骨湾", "目的地"]]], ["夜萤洞", [[42, "伏泉幽林", "外街"], [43, "守泉药房", "室内"], [9, "夜萤洞", "目的地"]]], ["机车坞", [[47, "风车铁道", "外街"], [48, "扳道房", "室内"], [10, "机车坞", "目的地"]]], ["回音剧场", [[52, "静席剧院街", "外街"], [53, "后台更衣室", "室内"], [11, "回音剧场", "目的地"]]], ["云盐梯田", [[57, "霜盐水道", "外街"], [58, "盐工火塘", "室内"], [12, "云盐梯田", "目的地"]]], ["观星台", [[62, "星仪长街", "外街"], [63, "星历师书房", "室内"], [13, "观星台", "目的地"]]], ["风鸢原", [[67, "逐风长坡", "外街"], [68, "系线工坊", "室内"], [14, "风鸢原", "目的地"]]]];
const travelers=[["卢西恩", "司祭", "红枫井坡", 4, "不灭之灯", "卢西恩亲手熄了井边的灯。转身不过几步，师母却问他，怎么又有人把灯点着了？蓝色的火苗里，映出一个早已葬身海底的人。"], ["玛琳", "船长", "海鸥群岛", 7, "归航之旗", "为了让岛民买得起冬粮，玛琳押上半副身家参加航赛。试航的号角还没响，一艘沉了十年的船先驶进了航道。"], ["卡琳", "药师", "棕榈水村", 39, "不肯醒来的村子", "村里的老渔夫靠着桥栏睡着了，嘴角还挂着笑。卡琳摸了摸他的脉，又发现身后的船上，竟没有一个人醒着。"], ["加雷斯", "铸匠", "赭岩矿镇", 44, "迟到的铸锤", "加雷斯已经十年没点过那座炉子。傍晚，矿坡上又响起了急促的笛声。扳道房里的老人，正是他最不敢见的那个人。"], ["维丝", "伶人", "回音弦峡", 49, "落幕前的终章", "每次有人请维丝去大剧场，她都笑着岔开话题。直到一艘红篷小艇送来一只黑漆琴盒，里面躺着一根沾血的金弦。"], ["罗南", "猎人", "灰雪山口", 54, "雪岭旧债", "每年冬天，牧人都跟着老白鹿的足迹下山。今年，牧童却光着脑袋跑来找罗南。老白鹿倒在雪地里，身上插着一支军箭。"], ["赛伦", "审理官", "墨池修院", 59, "无名者的户籍", "赛伦在巡回法庭上见到了阔别十年的父亲。一个坐在主审席，一个站在铁栏后。开庭才几分钟，他便要摘下自己的披带。"], ["露娜", "舞娘", "麦风集市", 64, "给风留一条路", "风铃台的幕布背后，刻满了孩子们量身高的划痕。秋祭那天，露娜刚替最小的孩子缝好裙摆，台柱上就被人钉了一张封条。"]];
const vistas=[[20,'石拱桥下','夜色里，蓝色旧影向桥上的旅人招手'],[7,'海鸥群岛','清晨，试航赛艇前出现一艘幽灵船'],[54,'灰雪山口','雪山的木桥边，牧童拦住了猎人'],[4,'红枫井坡','红叶笼罩石屋，蓝色的街灯亮了起来']];
const featured=[[0,'井边蓝火'],[8,'油坊抉择'],[16,'风车铁铺'],[32,'鲸骨湾迎战'],[44,'雾中归客'],[52,'第二座回声港']];
const art=n=>'shots/scene-'+String(n).padStart(2,'0')+'.webp';
const mark=(box,active)=>[...box.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
function buttons(parent,items,create,onSelect){
  $(parent).replaceChildren();
  items.forEach((data,i)=>{
    const button=document.createElement('button');button.type='button';create(button,data,i);
    button.addEventListener('click',()=>onSelect(i));$(parent).append(button)
  });
}
buttons('frames',vistas,(b,[n,name])=>{b.innerHTML='<img src="shots/mini-'+n+'.webp" alt="">';b.setAttribute('aria-label','切换至'+name)},i=>{
 const [n,label,desc]=vistas[i];$('panorama').src=art(n);$('panorama').alt=desc;$('vista').textContent=label;mark($('frames'),i);
});
mark($('frames'),0);
const dialog=$('viewer'),screenBox=$('screen'),chapters=$('chapters');
function reset(){const v=screenBox.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}screenBox.replaceChildren();chapters.replaceChildren()}
function viewer(title,content){
  reset();$('viewtitle').textContent=title;screenBox.append(content);dialog.showModal();
}
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('close',reset);
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left||e.target===dialog&&e.clientX>dialog.getBoundingClientRect().right)dialog.close()});
function enlarge(src,title){const pic=new Image();pic.alt=title;pic.src=src;viewer(title,pic);const a=document.createElement('a');a.href=src;a.textContent='查看原图 ↗';a.target='_blank';a.rel='noopener';chapters.append(a)}
function watch(opening,at=0){
 const movie=document.createElement('video'),file=opening?'openings':'harbor',times=opening?travelers.map((h,i)=>[i*26,h[0]]):featured;
 movie.controls=true;movie.playsInline=true;movie.preload='metadata';movie.poster=art(opening?travelers[at][3]:4);
 movie.src='media/'+file+'.mp4';
 {const tr=document.createElement('track');tr.kind='captions';tr.srclang='zh';tr.label='中文';tr.src='media/'+file+'.vtt';tr.default=!opening;movie.append(tr)}
 viewer(opening?'八人序幕':'井边的蓝火',movie);
 const play=()=>movie.play().catch(()=>{});
 const jump=i=>{movie.currentTime=times[i][0];mark(chapters,i);play()};
 buttons('chapters',times,(b,p)=>{b.textContent=p[1];b.title=Math.floor(p[0]/60)+':'+String(p[0]%60).padStart(2,'0')},jump);
 const link=document.createElement('a');link.href=movie.src;link.download=file+'.mp4';link.textContent='下载视频 ↓';chapters.append(link);
 movie.ontimeupdate=()=>{let k=0;times.forEach(([t],i)=>{if(t<=movie.currentTime)k=i});mark(chapters,k)};
 if(opening){const btn=document.createElement('button');btn.textContent='试读本章';btn.onclick=()=>{const who=Math.min(7,Math.floor(movie.currentTime/26));dialog.close();dialog.addEventListener('close',()=>readScene(who),{once:true})};chapters.append(btn)}
 movie.onerror=()=>{if(movie.getAttribute('src'))$('viewtitle').textContent='视频暂时无法播放，可使用下方链接下载'};
 if(at)movie.addEventListener('loadedmetadata',()=>{movie.currentTime=times[at][0]},{once:true});mark(chapters,at);play()
}
document.querySelectorAll('[data-movie]').forEach(b=>b.onclick=()=>watch(b.dataset.movie==='opening'));
function selectHero(i){
 const [who,job,where,shot,chapter,summary]=travelers[i];
 $('heroName').textContent=who+' · '+chapter;$('role').textContent=job+'　/　'+where;
 $('home').src=art(shot);$('home').alt=who+'的故乡，'+where;
 $('synopsis').textContent=summary;$('read').onclick=()=>readScene(i);$('individual').onclick=()=>watch(true,i);
 document.querySelector('#cast .heading a').href='cast.html#hero-'+i;
 mark($('heroes'),i);
}
buttons('heroes',travelers,(b,[name],i)=>{b.innerHTML='<img src="portraits/'+i+'.png" alt="" loading="lazy">'+name},selectHero);selectHero(0);
const stills=[['forge','风车铁铺','加雷斯看出了制动铁的问题。可尼克说，铁不是他打的。'],['bridge','苍柏古道','桥面越来越挤，先让病床通过，还是追回走散的孩子？'],['bay','分潮海湾','有人听见了女儿的呼唤。卢西恩能让他停下脚步吗？']];
for(const [key,name,description] of stills){
 const story=document.createElement('article'),src='shots/'+key+'.webp';
 story.innerHTML='<button class="zoom" aria-label="放大'+name+'"><img loading="lazy" src="'+src+'" alt="'+name+'实机画面"><span><svg><use href="#plus"/></svg></span></button><h3>'+name+'</h3><p>'+description+'</p>';
 story.querySelector('button').onclick=()=>enlarge(src,name);$('dialogues').append(story)
}
areas.forEach(([name],i)=>$('area').add(new Option(name,i)));
function mapSelect(){
 const i=Number($('area').value),[,locations]=areas[i];
 function show(j){
  const [n,name]=locations[j],src=art(n);$('land').src=src;$('land').alt=name;$('region').onclick=()=>enlarge(src,name);
  $('region').setAttribute('aria-label','放大'+name);mark($('places'),j);
 }
 buttons('places',locations,(b,[n,name,kind])=>{b.innerHTML='<small>'+kind+'</small>'+name},show);show(0);
 const anchor='#region-'+String(i+1).padStart(2,'0');
 document.querySelector('#atlas .heading a').href='sea.html'+anchor;document.querySelector('.maplinks a').href='roads.html'+anchor
}
$('area').onchange=mapSelect;mapSelect();
function readScene(index){
 const page=document.createElement('div');page.className='page';
 page.innerHTML='<img alt=""><article><small></small><p aria-live="polite"></p><button class="prev">← 上一页</button><button class="next">下一页 →</button></article>';
 viewer(travelers[index][4],page);
 const prev=page.querySelector('.prev'),next=page.querySelector('.next');
 let now=0;
 function render(){
  const [name,txt]=samples[index][now];
  $('viewtitle').textContent=travelers[index][0]+' · '+travelers[index][4];
  page.querySelector('img').src=art(travelers[index][3]);
  page.querySelector('small').textContent=name+'　'+(now+1)+' / '+samples[index].length;
  page.querySelector('p').textContent=txt;
  prev.disabled=!now;
  next.textContent=now<samples[index].length-1?'下一页 →':'结束试读';
  mark(chapters,index);
 }
 prev.onclick=()=>{if(now>0){now--;render()}};
 next.onclick=()=>{if(now+1<samples[index].length){now++;render()}else dialog.close()};
 page.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();(e.key==='ArrowLeft'?prev:next).click()}};
 buttons('chapters',travelers,(b,p)=>b.textContent=p[0],k=>{index=k;now=0;render();next.focus()});
 render();next.focus()
}
