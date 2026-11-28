
(function(){
var REV={};try{REV=JSON.parse(localStorage.getItem('fm05rev')||'{}')}catch(e){}
function save(){try{localStorage.setItem('fm05rev',JSON.stringify(REV))}catch(e){}}
var IO='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.classList.contains('plan'))e.target.classList.add('go');IO.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -40px 0px'}):null;
function reveal(sel){document.querySelectorAll(sel).forEach(function(n,i){if(IO){n.style.transitionDelay=Math.min(i,8)*40+'ms';IO.observe(n)}else n.classList.add('in')})}
reveal('.q');reveal('.card');reveal('svg.plan');
document.querySelectorAll('.q').forEach(function(q){var id=q.dataset.qid,cb=q.querySelector('.rev input');if(REV[id]){cb.checked=true;q.classList.add('done')}});
function ring(){var f=document.getElementById('rfg');if(!f)return;var n=(window.IDX||[]).length||40,d=0;for(var k in REV)if(REV[k])d++;f.style.strokeDashoffset=113-113*Math.min(d,n)/n;document.getElementById('rpct').textContent=Math.round(100*d/n)+'%'}
ring();
document.addEventListener('change',function(e){var q=e.target.dataset&&e.target.dataset.q;if(q){REV[q]=e.target.checked;save();e.target.closest('.q').classList.toggle('done',e.target.checked)}});
document.addEventListener('click',function(e){
 if(e.target.closest('.rev'))return;var h=e.target.closest('.qh');if(h)h.parentElement.classList.toggle('shut');
 var p=e.target.closest('svg.plan');if(p){p.classList.remove('go');void p.getBoundingClientRect();p.classList.add('go')}
 var mb=e.target.closest('#mode button');if(mb){document.body.className=document.body.className.replace(/m-\w+/,'m-'+mb.dataset.m);document.querySelectorAll('#mode button').forEach(function(b){b.classList.toggle('on',b===mb)});try{localStorage.setItem('fm05mode',mb.dataset.m)}catch(x){}}});
try{var m=localStorage.getItem('fm05mode');if(m&&document.getElementById('mode')){document.body.className=document.body.className.replace(/m-\w+/,'m-'+m);document.querySelectorAll('#mode button').forEach(function(b){b.classList.toggle('on',b.dataset.m===m)})}}catch(x){}
document.querySelectorAll('.stat b[data-n]').forEach(function(b){var n=+b.dataset.n,t0=null;function f(ts){t0=t0||ts;var k=Math.min(1,(ts-t0)/900);b.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)});
var jump=document.getElementById('jump');if(jump&&window.PAGES){var cur=location.pathname.split('/').pop()||'index.html';jump.innerHTML=window.PAGES.map(function(p){return '<option value="'+p[0]+'"'+(p[0]===cur?' selected':'')+'>'+p[1]+'</option>'}).join('');jump.onchange=function(){location.href=jump.value}}
var find=document.getElementById('find');if(find)find.oninput=function(){var t=find.value.trim().toLowerCase();document.querySelectorAll('.q').forEach(function(q){q.style.display=(!t||q.textContent.toLowerCase().indexOf(t)>-1)?'':'none'})};
var gs=document.getElementById('gsearch');if(gs)gs.oninput=function(){var t=gs.value.trim().toLowerCase(),o=document.getElementById('gres');if(t.length<3){o.innerHTML='';return}var r=window.IDX.concat(window.PIDX||[]).filter(function(q){return q.t.toLowerCase().indexOf(t)>-1}).slice(0,12);o.innerHTML=r.length?r.map(function(q){var a=q.id.replace(' ','_');return '<a href="'+q.pp+'#'+a+'"><b>'+q.id+'</b> · '+q.topic+'<br><small>Paper page · or <span style="text-decoration:underline" onclick="event.preventDefault();location.href=\''+q.tp+'#'+a+'\'">topic page</span></small></a>'}).join(''):'<p style="color:var(--mute)">No matches.</p>'};
var th=document.getElementById('theme');if(th)th.onclick=function(){var r=document.documentElement,cur=r.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),n=cur==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('fm05theme',n)}catch(x){}var m=document.querySelector('meta[name=theme-color]');if(m)m.content=n==='dark'?'#0d1216':'#0f6b63'};
var du=document.getElementById('dua');if(du){document.getElementById('duab').onclick=function(e){e.stopPropagation();var o=du.classList.toggle('open');this.setAttribute('aria-expanded',o)};document.addEventListener('click',function(e){if(!du.contains(e.target)){du.classList.remove('open')}});addEventListener('keydown',function(e){if(e.key==='Escape')du.classList.remove('open')})}
var aa=document.getElementById('allans');if(aa){var PR={};try{PR=JSON.parse(localStorage.getItem('fm05prac')||'{}')}catch(e){}
 document.querySelectorAll('.q').forEach(function(q){var c=q.querySelector('input[data-pq]');if(c&&PR[c.dataset.pq]){c.checked=true;q.classList.add('done')}});
 document.addEventListener('change',function(e){var k=e.target.dataset&&e.target.dataset.pq;if(k){PR[k]=e.target.checked;try{localStorage.setItem('fm05prac',JSON.stringify(PR))}catch(x){}e.target.closest('.q').classList.toggle('done',e.target.checked)}});
 var open=false;aa.onclick=function(){open=!open;document.querySelectorAll('details.pans').forEach(function(d){d.open=open});aa.textContent=open?'Hide all answers':'Show all answers'}}
var pr=document.getElementById('prog'),hd=document.getElementById('hd'),tp=document.getElementById('top');
addEventListener('scroll',function(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;pr.style.width=(h>0?100*y/h:0)+'%';if(hd)hd.classList.toggle('stuck',y>140);tp.classList.toggle('on',y>600)},{passive:true});
tp.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t){t.classList.add('in');t.scrollIntoView()}}
})();
