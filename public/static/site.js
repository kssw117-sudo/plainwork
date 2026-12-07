(function () {
  // Показать почту по клику на иконку (адрес берётся из атрибута data-email)
  document.querySelectorAll('[data-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mail = btn.getAttribute('data-email');
      var a = document.createElement('a');
      a.href = 'mailto:' + mail;
      a.className = 'reveal-email';
      a.textContent = mail;
      btn.replaceWith(a);
    });
  });

  // Кнопка помощи со звуком
  var helpBtn = document.getElementById('help-btn');
  var helpPop = document.getElementById('help-pop');
  function pop(opening) {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(opening ? 520 : 380, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(opening ? 780 : 260, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  }
  if (helpBtn && helpPop) {
    helpBtn.addEventListener('click', function () {
      var open = !helpPop.classList.contains('open');
      pop(open);
      helpPop.classList.toggle('open', open);
      helpBtn.textContent = open ? '✕' : '?';
    });
  }

  // Карта (только если на странице есть #map), грузится, когда до неё доскроллили
  var mapEl = document.getElementById('map');
  if (mapEl) {
    var started = false;
    function startMap() {
      if (started) return; started = true;
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/maplibre-gl@5/dist/maplibre-gl.css';
      document.head.appendChild(link);
      var s = document.createElement('script');
      s.src = 'https://unpkg.com/maplibre-gl@5/dist/maplibre-gl.js';
      s.onload = function () {
        var map = new window.maplibregl.Map({
          container: mapEl,
          style: 'https://tiles.openfreemap.org/styles/liberty',
          center: [-35, 15], zoom: 3.3, attributionControl: false,
        });
        map.addControl(new window.maplibregl.NavigationControl({ showCompass: false }), 'top-right');
        map.addControl(new window.maplibregl.AttributionControl({ compact: true }));
      };
      document.body.appendChild(s);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { startMap(); io.disconnect(); } }, { rootMargin: '400px' });
      io.observe(mapEl);
    } else { startMap(); }
  }
})();

/* Plainwork collections: additive enhancement, existing product nodes are reused. */
(function () {
  'use strict';
  var source = document.currentScript && document.currentScript.src;
  var base = source ? new URL('.', source) : new URL('/static/', location.href);
  var portfolio = document.querySelector('#work .work-grid');
  var shop = /^\/shop(?:\/|$)/.test(location.pathname) || document.body.hasAttribute('data-category-shop-preview') ? document.querySelector('main .ledger') : null;
  if (!portfolio && !shop) return;
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = new URL('categories.css', base).href;
  document.head.appendChild(css);
  var groups = [
    {id:'content-marketing', title:'Content & Marketing', tagline:'Create. Connect. Grow.', description:'AI tools for content creation, reputation, local visibility and editorial planning.', image:new URL('categories/content-marketing.jpg',base).href, alt:'Woman using a smartphone in a contemporary urban setting', keys:['taggenerator-ai','reviewreply-ai','local-signal','content-strategist-ai']},
    {id:'work-learning', title:'Work & Learning', tagline:'Learn. Communicate. Evolve.', description:'AI tools for clearer writing, confident conversations and everyday professional growth.', image:new URL('categories/work-learning.jpg',base).href, alt:'Man working on a laptop in a bright modern interior', keys:['sayitright-ai','speak-with-confidence-ai']},
    {id:'development-technology', title:'Development & Technology', tagline:'Investigate. Understand. Resolve.', description:'Tools for technical investigation, software diagnostics and evidence-led problem solving.', image:new URL('categories/xplain-hardware.jpg',base).href, alt:'Computer hardware on a pale stone work surface', keys:[]}
  ];
  function element(tag, className, text) { var node=document.createElement(tag); if(className)node.className=className; if(text!==undefined)node.textContent=text; return node; }
  function photo(url,alt){var frame=element('div','pw-category-photo');var img=element('img');img.src=url;img.alt=alt;img.loading='lazy';img.decoding='async';img.addEventListener('error',function(){frame.classList.add('pw-photo-unavailable');img.hidden=true;},{once:true});frame.append(img);return frame;}
  function productKey(node) { var a=node.matches('a[href]')?node:node.querySelector('.row-name a[href]');if(!a)return '';try{return new URL(a.href,location.href).pathname.split('/').pop().replace(/\.html$/,'');}catch{return '';} }
  function teaser(){var card=element('article','card pw-xplain-teaser');var image=photo(new URL('categories/xplain-preview.jpg',base).href,'XPlain interface showing the results of a technical investigation');var body=element('div','pw-xplain-copy');body.append(element('span','pw-coming','Coming Soon'),element('h4','pw-xplain-title','XPlain'),element('p','pw-xplain-slogan','The truth is in the files.'),element('p','pw-xplain-description','AI-powered technical investigations, diagnostics and root cause analysis.'));card.append(image,body);return card;}
  function organize(original, mode) {
    if(!original || original.dataset.pwCategorized)return;
    var children=Array.from(original.children), selector=mode==='work'?'.work-card':'.row';
    var cards=children.filter(function(node){return node.matches(selector);});
    var known=cards.filter(function(node){return groups.some(function(g){return g.keys.indexOf(productKey(node))>=0;});});
    if(!known.length)return;
    var root=element('div','pw-collections');root.dataset.pwCategorized='true';
    var nav=element('nav','pw-category-nav');nav.setAttribute('aria-label','Product categories');
    groups.forEach(function(group,index){var id=mode+'-'+group.id;var anchor=element('a','',group.title);anchor.href='#'+id;nav.append(anchor);});root.append(nav);
    groups.forEach(function(group,index){var section=element('div','pw-category');section.id=mode+'-'+group.id;section.setAttribute('role','region');var headingId=section.id+'-title';section.setAttribute('aria-labelledby',headingId);
      var banner=element('div','pw-category-banner');var copy=element('div','pw-category-copy');copy.append(element('span','pw-category-index','0'+(index+1)+' / COLLECTION'),element('h3','pw-category-heading',group.title),element('p','pw-category-tagline',group.tagline),element('p','pw-category-description',group.description));copy.children[1].id=headingId;banner.append(copy,photo(group.image,group.alt));section.append(banner);
      if(index===2){section.append(teaser());}else{var grid=element('div',original.className);cards.filter(function(node){return group.keys.indexOf(productKey(node))>=0;}).forEach(function(node){grid.append(node);});if(grid.children.length)section.append(grid);}
      root.append(section);
    });
    // Leave unknown future products and any non-product children intact.
    original.dataset.pwCategorized='true';original.before(root);
    if(!original.children.length)original.remove();
    if(mode==='shop'){var sub=root.parentElement.querySelector('.sub');if(sub && sub.textContent.trim()==='Everything currently live, in order of release.')sub.textContent='Explore our tools by collection.';}
  }
  organize(portfolio,'work');organize(shop,'shop');
})();

/* Seasonal configuration is loaded independently; failure leaves the normal site intact. */
(function () {
  var src=document.currentScript && document.currentScript.src;
  if(!src)return;
  var base=new URL('.',src), config=document.createElement('script');
  config.src=new URL('seasonal-config.js',base).href;
  config.onload=function(){if(!window.PLAINWORK_SEASONAL||window.PLAINWORK_SEASONAL.christmas!==true)return;var script=document.createElement('script');script.src=new URL('seasonal.js',base).href;document.head.appendChild(script);};
  document.head.appendChild(config);
})();
