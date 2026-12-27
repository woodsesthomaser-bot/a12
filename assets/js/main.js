(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function pad(n){return ('0'+n).slice(-2);}
var SH=0;
function se(){var g=+$('se-g').value,host=$('se-h').checked;$('se-gv').textContent=g;var s='',seats=[],W=400,H=300,cx=200,cy=150;
 if(SH===0){var ends=host&&g>=4?2:0,side=g-ends,top=Math.ceil(side/2),bot=side-top,len=Math.max(top,1)*56+40;var x0=cx-len/2;s+='<rect x="'+x0+'" y="110" width="'+len+'" height="80" rx="8" fill="#8A5A36" stroke="#4A3020" stroke-width="4"/>';
  for(var i=0;i<top;i++)seats.push([x0+40+i*56+(len-40-top*56)/2+8,86]);for(var j=0;j<bot;j++)seats.push([x0+40+j*56+(len-40-bot*56)/2+8,214]);if(ends){seats.unshift([x0-26,150]);seats.push([x0+len+26,150]);}
  var sc=Math.min(1,360/(len+80));s='<g transform="translate('+(cx*(1-sc))+' '+(cy*(1-sc))+') scale('+sc+')">'+s;}
 else if(SH===1){var r=40+g*7;s+='<circle cx="200" cy="150" r="'+r+'" fill="#8A5A36" stroke="#4A3020" stroke-width="4"/>';for(var k=0;k<g;k++){var a=-Math.PI/2+k*2*Math.PI/g;seats.push([200+(r+24)*Math.cos(a),150+(r+24)*Math.sin(a)]);}var sc2=Math.min(1,130/(r+40));s='<g transform="translate('+(200*(1-sc2))+' '+(150*(1-sc2))+') scale('+sc2+')">'+s;}
 else{var per=Math.ceil(g/4),side2=Math.max(2,per)*52+30,h2=side2/2;s+='<rect x="'+(200-h2)+'" y="'+(150-h2)+'" width="'+side2+'" height="'+side2+'" rx="8" fill="#8A5A36" stroke="#4A3020" stroke-width="4"/>';var n=0;for(var sd=0;sd<4;sd++){var cnt=Math.min(per,g-n);for(var q=0;q<cnt;q++){var off=-((cnt-1)*52)/2+q*52;seats.push(sd===0?[200+off,150-h2-24]:sd===1?[200+h2+24,150+off]:sd===2?[200-off,150+h2+24]:[200-h2-24,150-off]);n++;}}var sc3=Math.min(1,130/(h2+40));s='<g transform="translate('+(200*(1-sc3))+' '+(150*(1-sc3))+') scale('+sc3+')">'+s;}
 s+=seats.map(function(p,i){var hs=host&&SH===0&&g>=4&&(i===0||i===seats.length-1);return '<g class="ch" style="animation-delay:'+(i*40)+'ms;transform-origin:'+p[0]+'px '+p[1]+'px"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="18" fill="'+(hs?'#E8B04A':'#F5EDDC')+'" stroke="#4A3020" stroke-width="3"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#4A3020">'+(hs?'H':i+1)+'</text></g>';}).join('')+'</g>';
 $('se-svg').innerHTML=s;var size=SH===0?'About '+Math.ceil(g/2)*60+' by 90 cm':SH===1?'About '+Math.round(g*60/Math.PI/10)*10+' cm across':'About '+Math.ceil(g/4)*60+' cm square';
 $('se-l').innerHTML=[['Table',size],['Chairs',g],['Place settings',g+' plates, '+g+' napkins, '+g+' water glasses'],['Tip',g>10?'Use two boards per end so food is within reach':SH===1?'Round tables let everyone join one conversation':'Mix up couples and friends to spark conversation']].map(function(r){return '<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('se-g')){$('se-g').addEventListener('input',se);$('se-h').addEventListener('change',se);grp('se-s',function(v){SH=+v;},se);se();}
var D=0;var BR=[['Rustic white loaf',[['Mix and knead',20,0],['First rise',75,1],['Shape',10,0],['Second rise',50,1],['Bake at 230 °C',35,0],['Cool',30,0]]],['Sourdough',[['Mix and rest',60,0],['Stretch and fold rise',240,1],['Shape',15,0],['Final rise',120,1],['Bake at 240 °C',45,0],['Cool',45,0]]],['Focaccia',[['Mix',15,0],['First rise',90,1],['Pan and dimple',10,0],['Second rise',40,1],['Bake at 220 °C',25,0],['Cool slightly',10,0]]],['Soft dinner rolls',[['Mix and knead',20,0],['First rise',60,1],['Shape rolls',20,0],['Second rise',45,1],['Bake at 190 °C',18,0],['Cool',15,0]]]];
function br(){var t=+$('br-t').value;$('br-tv').textContent=t;var f=Math.pow(2,(24-t)/8),st=BR[D][1].map(function(x){return [x[0],Math.round(x[1]*(x[2]?f:1))];}),tot=st.reduce(function(a,x){return a+x[1];},0),v=($('br-s').value||'19:30').split(':'),end=(+v[0])*60+(+v[1]),cur=end-tot;
 $('br-l').innerHTML=st.map(function(x,i){var tm=((cur%1440)+1440)%1440;cur+=x[1];return '<li style="animation-delay:'+(i*60)+'ms"><time>'+pad(Math.floor(tm/60))+':'+pad(tm%60)+'</time><span>'+x[0]+'</span><em>'+(x[1]>=60?Math.floor(x[1]/60)+' h '+(x[1]%60?x[1]%60+' min':''):x[1]+' min')+'</em></li>';}).join('')+'<li><time>'+pad(Math.floor(end/60))+':'+pad(end%60)+'</time><span><b>On the table</b></span><em>warm and ready</em></li>';
 $('br-rise').style.height=Math.max(28,Math.min(80,80/f))+'px';$('br-n').textContent=t<19?'A cool kitchen slows the rise and deepens flavour. Start early or find a warmer spot.':t>26?'A warm kitchen speeds things up, so check the dough early with the poke test.':'A comfortable kitchen temperature for a steady, even rise.';}
if($('br-t')){$('br-t').addEventListener('input',br);$('br-s').addEventListener('input',br);$('br-s').addEventListener('change',br);grp('br-d',function(v){D=+v;},br);br();}
})();
