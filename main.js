'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const mast=$('#mast'),nav=$('#nav'),menu=$('#menu'),viewer=$('#viewer'),screenArea=$('#screen');
function menuOpen(open){mast.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>menuOpen(!mast.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false)});
function current(){
 mast.classList.toggle('dark',scrollY>40);
 let id='home';
 for(const section of all('main section'))if(section.getBoundingClientRect().top<=innerHeight*.38)id=section.id;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)id='start';
 for(const link of nav.querySelectorAll('a'))if(link.hash==='#'+id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
}
window.addEventListener('scroll',current,{passive:true});current();
function choose(controls,item){controls.forEach(el=>el.setAttribute('aria-pressed',String(el===item)))}
const scenes=all('[data-scene]');
for(const btn of scenes)btn.onclick=()=>{
 choose(scenes,btn);$('#view').src='shots/'+btn.dataset.scene+'.webp';$('#view').alt=$('#where').textContent=btn.getAttribute('aria-label');
};
function present(title,el,fileURL){
 $('#caption').textContent=title;screenArea.replaceChildren(el);
 $('#file').hidden=!fileURL;
 if(fileURL)$('#file').href=fileURL;
 viewer.showModal();
}
const movies={voyage:'从柏影岔道出发 · 实机演示',letters:'八封来信 · 截图导览'};
let movieRequest,localMovie;
for(const trigger of all('[data-movie]'))trigger.onclick=()=>{
 const key=trigger.dataset.movie,title=movies[key];
 const vid=document.createElement('video'),track=document.createElement('track');
 vid.controls=true;vid.playsInline=true;vid.preload='auto';
 vid.setAttribute('aria-label',title);
 track.kind='captions';track.srclang='zh';track.label='简体中文';track.default=true;
 track.src='media/'+key+'.vtt';vid.append(track);
 const src='media/'+key+'.mp4',time=Number(trigger.dataset.time)||0;
 const request=movieRequest=new AbortController(),signal=request.signal;
 const caption=$('#caption');
 const start=()=>vid.play().catch(()=>{if(!signal.aborted&&!vid.error)caption.textContent=title+' · 点击播放'});
 const failed=()=>{if(!signal.aborted)caption.textContent='视频加载失败，请重试或下载视频。'};
 vid.onerror=failed;
 present(title,vid,src);
 $('#file').download='Tidebound-'+key+'.mp4';
 if(!time){vid.src=src;start();return}
 caption.textContent=title+' · 正在定位…';
 vid.addEventListener('loadedmetadata',async()=>{
   if(signal.aborted)return;
   // A host that ignores range requests may clamp every seek to zero.
   if(vid.seekable.length&&vid.seekable.end(vid.seekable.length-1)>=time){
     vid.currentTime=time;
     if(Math.abs(vid.currentTime-time)<.2){caption.textContent=title;start();return}
   }
   if(location.protocol==='file:'){vid.currentTime=time;caption.textContent=title;start();return}
   try{
     vid.removeAttribute('src');vid.load();
     const response=await fetch(src,{signal});
     if(!response.ok)throw new Error('video');
     const data=await response.blob();
     if(signal.aborted)return;
     vid.addEventListener('loadedmetadata',()=>{
       if(signal.aborted)return;
       vid.currentTime=time;caption.textContent=title;start();
     },{once:true});
     vid.src=localMovie=URL.createObjectURL(data);
   }catch(e){failed()}
 },{once:true});
 vid.src=src;
};
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>{
 if(movieRequest){movieRequest.abort();movieRequest=null}
 const vid=viewer.querySelector('video');
 if(vid){vid.onerror=null;vid.pause();vid.removeAttribute('src');vid.load()}
 if(localMovie){URL.revokeObjectURL(localMovie);localMovie=null}
 screenArea.replaceChildren()
});
const district=$('#district'),island=$('#island'),switches=all('[data-timeof]'),pad=i=>String(i).padStart(2,'0');
ports.forEach(([name],i)=>district.add(new Option(pad(i)+'　'+name,i)));
let mode='dawn';
function draw(){
 const i=Number(district.value),[name,clue,dist,hint]=ports[i],id=pad(i),selected=switches.find(el=>el.dataset.timeof===mode);
 choose(switches,selected);island.alt=name+' · '+selected.textContent;island.src='shots/'+id+'_'+mode+'.webp';
 $('#clue').textContent='密档《'+clue+'》';
 $('#hint').textContent='从街头出发约 '+dist+'。'+hint;
 $('#sea').href='sea.html#'+id+'-0'+(mode==='dusk'?'-n':'');
 $('#roads').href='roads.html#'+i+'-0-0-1'+(mode==='dusk'?'-n':'');
}
district.onchange=draw;switches.forEach(btn=>btn.onclick=()=>{mode=btn.dataset.timeof;draw()});
function goPort(){
 const target=location.hash.match(/^#port-(\d+)-([01])$/);
 if(target&&ports[+target[1]]){district.value=String(+target[1]);mode=target[2]==='1'?'dusk':'dawn';$('#atlas').scrollIntoView()}
 draw();
}
window.addEventListener('hashchange',goPort);goPort();
$('#expand').onclick=()=>{const img=new Image();img.src=island.src;img.alt=island.alt;present(img.alt,img)};
