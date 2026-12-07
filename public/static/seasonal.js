/* Plainwork Christmas mode — no dependencies or changes to product UI. */
(function () {
  'use strict';
  if (!window.PLAINWORK_SEASONAL || window.PLAINWORK_SEASONAL.christmas !== true || document.getElementById('pw-christmas-style')) return;
  var style=document.createElement('style'); style.id='pw-christmas-style';
  style.textContent='.pw-santa-tag{overflow:visible!important}.pw-snow-layer{position:fixed;inset:0;pointer-events:none;z-index:1000;overflow:hidden;user-select:none}.pw-snowflake{position:absolute;top:-18px;color:#fff;text-shadow:0 0 2px #89877e,0 1px 3px #aaa49a;line-height:1;opacity:var(--opacity);animation:pw-snowfall var(--duration) linear infinite;animation-delay:var(--delay);will-change:transform}@keyframes pw-snowfall{0%{transform:translate3d(0,-20px,0) rotate(0deg)}50%{transform:translate3d(var(--drift),50vh,0) rotate(90deg)}100%{transform:translate3d(0,calc(100vh + 40px),0) rotate(180deg)}}@media(prefers-reduced-motion:reduce){.pw-snow-layer{display:none}}';
  document.head.appendChild(style);
  var ns='http://www.w3.org/2000/svg';
  function decorate(svg){
    if(svg.querySelector('.pw-santa-hat'))return;
    var vb=svg.viewBox.baseVal;if(!vb||vb.width!==100||vb.height!==130)return;
    svg.classList.add('pw-santa-tag');
    var g=document.createElementNS(ns,'g');g.setAttribute('class','pw-santa-hat');g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');
    g.innerHTML='<path d="M28 5 Q35 -24 57 -35 Q75 -43 88 -18 L102 -5 Q87 1 77 -9 L70 5 Z" fill="#b7463e" stroke="#94362f" stroke-width="1.4"/><path d="M57 -35 Q76 -24 77 -9 L70 5 L58 4 Q67 -17 57 -35" fill="#a33732" opacity=".55"/><rect x="24" y="-3" width="52" height="14" rx="6" fill="#fffdf7" stroke="#ded5ca" stroke-width="1.2"/><circle cx="101" cy="-5" r="8" fill="#fffdf7" stroke="#ded5ca" stroke-width="1.2"/>';
    svg.appendChild(g);
  }
  document.querySelectorAll('.logo svg, .pw-original-tag svg').forEach(decorate);
  var reduce=matchMedia('(prefers-reduced-motion: reduce)'), layer=null;
  function sync(){
    if(layer){layer.remove();layer=null;}
    if(reduce.matches||document.hidden)return;
    layer=document.createElement('div');layer.className='pw-snow-layer';layer.setAttribute('aria-hidden','true');
    var count=innerWidth<600?22:42;
    for(var i=0;i<count;i++){
      var f=document.createElement('span');f.className='pw-snowflake';f.textContent=i%4===0?'❄':'•';
      var duration=11+Math.random()*15;
      f.style.left=(Math.random()*100)+'%';f.style.fontSize=(7+Math.random()*9)+'px';f.style.setProperty('--duration',duration+'s');f.style.setProperty('--delay',(-Math.random()*duration)+'s');f.style.setProperty('--drift',(Math.random()*70-35)+'px');f.style.setProperty('--opacity',(.35+Math.random()*.4).toFixed(2));layer.appendChild(f);
    }
    document.body.appendChild(layer);
  }
  sync();document.addEventListener('visibilitychange',sync);if(reduce.addEventListener)reduce.addEventListener('change',sync);else if(reduce.addListener)reduce.addListener(sync);
})();
