/* Plainwork Christmas mode — no dependencies or changes to product UI. */
(function () {
  'use strict';
  if (!window.PLAINWORK_SEASONAL || window.PLAINWORK_SEASONAL.christmas !== true || document.getElementById('pw-christmas-style')) return;
  var style=document.createElement('style'); style.id='pw-christmas-style';
  style.textContent='.pw-santa-tag{overflow:visible!important}.pw-snow-layer{position:fixed;inset:0;pointer-events:none;z-index:1000;overflow:hidden;user-select:none}.pw-snowflake{position:absolute;top:-18px;color:#fff;text-shadow:0 0 2px #89877e,0 1px 3px #aaa49a;line-height:1;opacity:var(--opacity);animation:pw-snowfall var(--duration) linear infinite;animation-delay:var(--delay);will-change:transform}@keyframes pw-snowfall{0%{transform:translate3d(0,-20px,0) rotate(0deg)}50%{transform:translate3d(var(--drift),50vh,0) rotate(90deg)}100%{transform:translate3d(0,calc(100vh + 40px),0) rotate(180deg)}}@media(prefers-reduced-motion:reduce){.pw-snow-layer{display:none}}';
  style.textContent += ".logo.pw-header-santa{position:relative}.logo.pw-header-santa::after{content:\"\";position:absolute;left:0;top:calc(50% - 60px);width:62.72px;height:96.88px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%20-43%20112%20173%22%3E%3Cpath%20d%3D%22M28%205%20Q35%20-24%2057%20-35%20Q75%20-43%2088%20-18%20L102%20-5%20Q87%201%2077%20-9%20L70%205%20Z%22%20fill%3D%22%23b7463e%22%20stroke%3D%22%2394362f%22%20stroke-width%3D%221.4%22%2F%3E%3Cpath%20d%3D%22M57%20-35%20Q76%20-24%2077%20-9%20L70%205%20L58%204%20Q67%20-17%2057%20-35%22%20fill%3D%22%23a33732%22%20opacity%3D%22.55%22%2F%3E%3Crect%20x%3D%2224%22%20y%3D%22-3%22%20width%3D%2252%22%20height%3D%2214%22%20rx%3D%226%22%20fill%3D%22%23fffdf7%22%20stroke%3D%22%23ded5ca%22%20stroke-width%3D%221.2%22%2F%3E%3Ccircle%20cx%3D%22101%22%20cy%3D%22-5%22%20r%3D%228%22%20fill%3D%22%23fffdf7%22%20stroke%3D%22%23ded5ca%22%20stroke-width%3D%221.2%22%2F%3E%3C%2Fsvg%3E\") center/100% 100% no-repeat;pointer-events:none;z-index:2;transform-origin:28px 60px;transition:transform .3s ease}.logo.pw-header-santa:hover::after{transform:rotate(-6deg)}@media(prefers-reduced-motion:reduce){.logo.pw-header-santa::after{transition:none}}";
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
  document.querySelectorAll('.logo svg').forEach(function(svg){
    if(getComputedStyle(svg).display==='none'){svg.closest('.logo').classList.add('pw-header-santa');}
    else {decorate(svg);}
  });
  document.querySelectorAll('.pw-original-tag svg').forEach(decorate);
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
