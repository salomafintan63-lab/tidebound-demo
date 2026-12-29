'use strict';
const $=id=>document.getElementById(id);
const viewer=document.querySelector('dialog'),choice=$('choice');
const sea=!!$('chart'),scenes=regions.flatMap(r=>r.spots);
const path=s=>'shots/scene-'+s.id+'.webp';
const regionHash=i=>'#region-'+regions[i].code;
const hashRegion=()=>Math.max(0,regions.findIndex(r=>'#region-'+r.code===location.hash));
const hashScene=()=>scenes.findIndex(s=>'#scene-'+s.id===location.hash);
const changeHash=h=>{if(location.hash!==h)history.replaceState(null,'',h)};
regions.forEach((r,i)=>choice.add(new Option(r.code+'　'+r.name,i)));
let area=hashRegion(),current=0,start=null;

function display(index) {
 current=(index+scenes.length)%scenes.length;
 const s=scenes[current];
 $('still').src=path(s);
 $('still').alt=s.name;
 viewer.querySelector('output').textContent=(current+1)+' / '+scenes.length+'　'+s.name;
 if(!viewer.open)viewer.showModal();
 if(!sea)changeHash('#scene-'+s.id);
}
$('before').onclick=()=>display(current-1);
$('after').onclick=()=>display(current+1);
$('close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('keydown',e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault(); display(current+(e.key==='ArrowRight'?1:-1));
 }
});
$('still').addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
$('still').addEventListener('touchend',e=>{
 if(!start)return;
 const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
 if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.4))display(current+(dx<0?1:-1));
 start=null;
},{passive:true});

if(sea){
 const sheet=$('window'),chart=$('chart');
 const points=[[131,249],[154,155],[581,109],[308,197],[492,201],[530,258],[344,289],[234,267],[82,126],[188,83],[309,105],[425,86],[450,145],[596,194],[591,301],[437,316],[186,318],[63,201],[240,42],[348,45],[493,47]];
 const pins=regions.map((r,i)=>{
  const b=document.createElement('button');
  b.className='pin';
  b.style.left=points[i][0]/6.62+'%';
  b.style.top=points[i][1]/3.72+'%';
  b.title=r.name;b.setAttribute('aria-label',r.code+' '+r.name);
  b.innerHTML='<b>'+r.code+'</b><span>'+r.name.split(' · ')[0]+'</span>';
  b.onclick=()=>choose(i);
  chart.append(b);return b;
 });
 const photos=['外街','室内','目的地'].map((label,i)=>{
  const b=document.createElement('button');
  b.innerHTML='<small>'+label+'</small><span></span>';
  b.onclick=()=>preview(i);
  $('spots').append(b);return b;
 });
 function preview(i){
  current=area*3+i;
  const s=scenes[current],img=$('preview').querySelector('img');
  img.src=path(s);img.alt=s.name;
  photos.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 }
 function center(){
  sheet.scrollLeft=points[area][0]*chart.clientWidth/662-sheet.clientWidth/2;
  sheet.scrollTop=points[area][1]*chart.clientHeight/372-sheet.clientHeight/2;
 }
 function labels(plain){
  chart.classList.toggle('plain',plain);
  $('labels').setAttribute('aria-pressed',plain);
  $('labels').textContent=plain?'显示地标':'隐藏地标';
 }
 function choose(i,write=true,photo=0){
  area=(i+regions.length)%regions.length;
  const r=regions[area];
  choice.value=area;
  $('name').textContent=r.name;
  $('traveler').textContent=r.traveler;
  $('book').href='roads.html'+regionHash(area);
  $('book').textContent='查看「'+r.name+'」图册';
  pins.forEach((b,n)=>b.setAttribute('aria-pressed',n===area));
  photos.forEach((b,n)=>b.lastElementChild.textContent=r.spots[n].name);
  labels(false);preview(photo);center();
  if(write)changeHash(regionHash(area));
 }
 $('preview').onclick=()=>display(current);
 $('back').onclick=()=>choose(area-1);
 $('forward').onclick=()=>choose(area+1);
 choice.onchange=()=>choose(+choice.value);
 $('labels').onclick=()=>labels(!chart.classList.contains('plain'));
 $('zoom').onclick=()=>{
  const zoomed=sheet.classList.toggle('big');
  $('zoom').textContent=zoomed?'收起海图':'放大海图';
  $('zoom').setAttribute('aria-pressed',zoomed);
  center();
 };
 window.addEventListener('resize',center);
 window.addEventListener('hashchange',()=>choose(hashRegion(),false));
 viewer.onclose=()=>choose(Math.floor(current/3),true,current%3);
 choose(area,false);
}else{
 const sections=[...document.querySelectorAll('#album section')];
 function locate(i){
  area=i;choice.value=i;$('locate').href='sea.html'+regionHash(i);
 }
 choice.onchange=()=>{
  locate(+choice.value);changeHash(regionHash(area));
  sections[area].scrollIntoView();
 };
 const links=[...document.querySelectorAll('.triptych a')];
 links.forEach((a,i)=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();display(i);
 });
 viewer.onclose=()=>{
  if(hashScene()<0)return;
  const i=Math.floor(current/3);locate(i);changeHash(regionHash(i));
  links[current].focus({preventScroll:true});
  links[current].scrollIntoView({block:'nearest'});
 };
 window.addEventListener('scroll',()=>{
  if(viewer.open)return;
  let active=0;
  for(const [i,section] of sections.entries()){
   if(section.getBoundingClientRect().top>90)break;
   active=i;
  }
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2){
   const requested=hashRegion();
   active=sections[requested].getBoundingClientRect().top>=55?requested:regions.length-1;
  }
  if(active!==area)locate(active);
 },{passive:true});
 function sync(){
  const scene=hashScene();
  if(scene>=0){display(scene);return}
  if(viewer.open)viewer.close();
  locate(hashRegion());
  if(location.hash===regionHash(area))sections[area].scrollIntoView();
 }
 window.addEventListener('hashchange',sync);sync();
}
