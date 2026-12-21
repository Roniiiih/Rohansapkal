/* Image loader: put profile / estate-vision images next to index.html in any common format
   (jpg, jpeg, png, webp, avif). If the default file is missing, other formats and the
   assets/ and images/ folders are tried automatically. */
(function(){
  var dirs=['','assets/','images/'],exts=['jpg','jpeg','png','webp','avif','JPG','JPEG','PNG'];
  function load(img){
    var name=img.getAttribute('data-asset'),first=img.getAttribute('src'),c=[],i=0;
    dirs.forEach(function(d){exts.forEach(function(e){c.push(d+name+'.'+e)})});
    (function next(){
      if(i>=c.length){img.classList.add('missing');return}
      var u=c[i++];if(u===first)return next();
      var p=new Image();p.onload=function(){img.src=u;img.classList.remove('missing')};p.onerror=next;p.src=u;
    })();
  }
  document.querySelectorAll('img[data-asset]').forEach(function(img){
    if(img.complete&&img.naturalWidth===0)load(img);
    else img.addEventListener('error',function(){load(img)},{once:true});
  });
})();

document.documentElement.classList.add('js');
var bar=document.getElementById('bar'),links=[].slice.call(document.querySelectorAll('nav a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
function tick(){
  var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
  var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  links.forEach(function(a,i){a.classList.toggle('on',i===cur)});
}
addEventListener('scroll',tick,{passive:true});tick();
var els=document.querySelectorAll('.r');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  els.forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
}else{els.forEach(function(el){el.classList.add('in')})}
