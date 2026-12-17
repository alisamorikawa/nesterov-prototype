// Представление раздела и автономная карта. Все координаты берутся из district.js.
'use strict';
window.createDistrictView = function ({route, escape, link, phoneBlock, magnifier, normalize}) {
  const d = window.DISTRICT || {};
  const places = [...(d.places || [])].sort((a,b) => a.name.localeCompare(b.name,'ru'));
  const sights = d.sights || [];
  const byId = new Map(places.map(p => [p.id, p]));
  const coordinates = p => [Number(p.lat), Number(p.lon)].map(n => n.toFixed(5)).join(', ');
  const path = id => route('district',{id});
  const sightPath = i => route('district',{tab:'sights',sight:String(i+1)});
  const detail = p => {
    const sameName = places.filter(item => normalize(item.name) === normalize(p.name));
    if (sameName.length < 2) return '';
    return p.area && sameName.filter(item => item.area === p.area).length === 1 ? p.area : coordinates(p);
  };
  const names = new Map(places.map(p => [p.id,[p.name,detail(p)].filter(Boolean).join(' · ')]));
  const placeQuery = value => normalize(value).replace(/^(?:город|г|поселок|пос|п|село|с|деревня|д)\s+/, '');
  const tabs = [
    ['', 'Карта', mapHtml],
    ['history','История',historyHtml],
    ['symbols','Символика',symbolsHtml],
    ['sights','Что посмотреть',sightsHtml]
  ];
  const currentTab = params => tabs.find(([key]) => key === params.get('tab')) || tabs[0];
  const search = [
    ...places.map(p => ({title:names.get(p.id), path:path(p.id), keywords:p.name, place:true})),
    {title:'Карта округа',path:'#district',keywords:'об округе населённые пункты посёлки карта Нестеровского округа'},
    {title:'История округа',path:'#district?tab=history',keywords:'история района'},
    {title:'Символика округа',path:'#district?tab=symbols',keywords:'герб символика ' + (d.symbols || []).map(s => s.title).join(' ')},
    {title:'Что посмотреть',path:'#district?tab=sights',keywords:'достопримечательности туризм места'},
    ...sights.map((s,i) => ({title:s.title,path:sightPath(i),keywords:s.location}))
  ];
  function find(query) {
    const q = normalize(query);
    if (!q) return [];
    const result = search.filter(item => {
      if (item.place) return normalize(item.keywords).includes(placeQuery(q));
      const text = normalize(item.title + ' ' + item.keywords);
      return q.split(' ').every(word => text.includes(word));
    });
    const direct = result.filter(item => item.place);
    return direct.length ? direct : result;
  }
  function html(params) {
    const active = currentTab(params);
    return `<nav class="tabs district-tabs" aria-label="Об округе">
      ${tabs.map(([key,title]) => `<a class="soft" href="${route('district',{tab:key})}" ${key === active[0] ? 'aria-current="page"' : ''}>${title}</a>`).join('')}
    </nav>${active[2]()}`;
  }
  function historyHtml() {
    return `<article class="card panel district-history">
      <h2>История округа</h2>
      ${d.intro ? `<p>${escape(d.intro)}</p>` : ''}
      <ol>${(d.history || []).map(event => `<li><strong>${escape(event.year)}</strong><p>${escape(event.text)}</p></li>`).join('')}</ol>
      ${d.historyUrl ? link(d.historyUrl,'Источник по истории округа') : ''}
    </article>`;
  }
  function symbolsHtml() {
    const symbols = d.symbols?.length ? d.symbols : [{image:'assets/crest.png',title:'Герб округа'}];
    return `<div class="stack">${symbols.map((s,i) => `<article class="card panel district-symbol">
      ${s.image || !i ? `<img class="district-image" src="${escape(s.image || 'assets/crest.png')}" alt="${escape(s.title)}">` : ''}
      <div><h2>${escape(s.title)}</h2><p>${escape(s.text)}</p>
      ${s.url ? link(s.url,'Источник описания') : ''}</div>
    </article>`).join('')}</div>`;
  }
  function sightsHtml() {
    return `<div class="sight-grid">${sights.map((s,i) => {
      const p = s.placeId && byId.get(s.placeId);
      return `<article class="card sight" tabindex="-1" id="sight-${i+1}">
        ${s.image ? `<img class="district-image" src="${escape(s.image)}" alt="${escape(s.title)}">` : ''}
        <div class="sight-body">
          ${s.location ? `<span>${escape(s.location)}</span>` : ''}
          <h2>${escape(s.title)}</h2><p>${escape(s.text)}</p>
          <div class="row">
            ${p ? `<a class="soft" href="${path(p.id)}">${escape(p.name)} на карте</a>` : ''}
            ${s.url ? link(s.url,'Подробнее') : ''}
          </div>
          ${s.credit ? `<small>${s.creditUrl ? link(s.creditUrl,s.credit) : escape(s.credit)}</small>` : ''}
        </div>
      </article>`;
    }).join('')}</div>`;
  }
  function mapHtml() {
    if (!places.length) return '<p>Список населённых пунктов пока недоступен.</p>';
    return `<section class="district-map" aria-label="Карта населённых пунктов">
      <div class="map-find">
        <div class="search">${magnifier}
          <input type="search" autocomplete="off" aria-controls="place-list" placeholder="Населённый пункт" aria-label="Найти населённый пункт">
          <button type="button" class="clear-search" hidden aria-label="Очистить поиск">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6L18 18M6 18L18 6"/></svg>
          </button>
        </div>
        <p role="status"></p>
      </div>
      <div class="card place-list" id="place-list" role="navigation" aria-label="Населённые пункты">
        ${places.map(p => `<a href="${path(p.id)}" data-id="${escape(p.id)}">${escape(p.name)}
          ${detail(p) ? `<small>${escape(detail(p))}</small>` : ''}</a>`).join('')}
      </div>
      <div class="map-panel">
        <div class="map-frame">
          <div class="map-canvas" tabindex="0" role="group" aria-label="Карта-схема. Стрелки перемещают карту, плюс и минус меняют масштаб. Выбрать пункт можно в списке.">
            <svg class="map-outline" aria-hidden="true" width="100%" height="100%"><path vector-effect="non-scaling-stroke"/></svg>
            <div class="map-pins"></div>
          </div>
          <div class="map-tools">
            <button type="button" aria-label="Приблизить" title="Приблизить" data-zoom="in">+</button>
            <button type="button" aria-label="Отдалить" title="Отдалить" data-zoom="out">−</button>
          </div>
          <button type="button" class="map-reset">Весь округ</button>
          <span class="map-north" aria-hidden="true">С</span>
          <span class="map-scale" aria-hidden="true"></span>
        </div>
        <button type="button" class="soft map-gestures">Двигать карту</button>
      </div>
      <div class="card place-info" aria-live="polite" aria-atomic="true"></div>
      <div class="map-note">Карта-схема населённых пунктов
        ${d.sourceUrl ? link(d.sourceUrl,'Источник данных') : ''}
        ${link('https://www.openstreetmap.org/copyright','© Участники OpenStreetMap · ODbL')}
      </div>
    </section>`;
  }
  function info(p) {
    const yandex = `https://yandex.ru/maps/?ll=${p.lon},${p.lat}&z=14&pt=${p.lon},${p.lat},pm2blm`;
    const attractions = sights.map((s,i) => s.placeId === p.id ? `<a href="${sightPath(i)}">${escape(s.title)}</a>` : '').join('');
    return `<div class="place-text">
        <h2>${escape(p.name)}</h2>
        ${p.info ? `<p>${escape(p.info)}</p>` : ''}
        ${p.phone ? phoneBlock(p.phone,p.area || 'Территориальный отдел') : p.area ? `<p>${escape(p.area)}</p>` : ''}
        ${attractions ? `<div class="place-sights"><strong>Что посмотреть</strong>${attractions}</div>` : ''}
      </div>
      <div class="place-external">${link(yandex,'Яндекс Карты','soft')}<small>${coordinates(p)}</small></div>`;
  }
  let map;
  function mount(params) {
    const tab = currentTab(params)[0];
    if (!tab && places.length) {
      map = buildMap(document.querySelector('.district-map'));
      map.select(params.get('id'));
    } else if (tab === 'sights' && params.has('sight')) {
      const card = document.getElementById('sight-' + params.get('sight'));
      if (card) {
        card.focus({preventScroll:true});
        card.scrollIntoView({block:'start'});
      }
    }
  }
  function updateMap(params) {
    if (currentTab(params)[0] || !map) return false;
    map.select(params.get('id'));
    return true;
  }
  function unmount() { map?.destroy(); map = null; }

  function buildMap(root) {
    const get = selector => root.querySelector(selector);
    const canvas = get('.map-canvas');
    const gestures = get('.map-gestures');
    const outline = get('.map-outline path');
    const list = get('.place-list');
    const entries = Array.from(list.querySelectorAll('a'));
    const input = get('input');
    const clear = get('.clear-search');
    const scale = get('.map-scale');
    const selectedInfo = get('.place-info');
    const home = byId.get('nesterov') || places[0];
    const important = new Set([home.id,...sights.map(s => s.placeId)]);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Локальная равнопромежуточная проекция в километрах, север сверху.
    const latitude = places.reduce((sum,p) => sum + Number(p.lat),0) / places.length;
    const longitude = places.reduce((sum,p) => sum + Number(p.lon),0) / places.length;
    const project = (lat,lon) => [(lon - longitude) * 111.195 * Math.cos(latitude * Math.PI / 180), (latitude - lat) * 111.195];
    const border = (d.boundary || []).map(([lat,lon]) => project(lat,lon));
    const points = places.map(p => {
      const [x,y] = project(p.lat,p.lon);
      const marker = document.createElement('button');
      marker.className = 'map-pin';
      marker.type = 'button';
      marker.dataset.id = p.id;
      marker.title = names.get(p.id);
      marker.setAttribute('aria-label',names.get(p.id));
      marker.tabIndex = -1; // Все точки доступны с клавиатуры в соседнем списке.
      const label = document.createElement('span');
      label.textContent = p.name;
      marker.append(label);
      get('.map-pins').append(marker);
      const priority = home.id === p.id ? 4 : important.has(p.id) ? 3 :
        /чернышевск|чистые пруды|илюшино|краснолесье|ясная поляна|пригородное/iu.test(p.name) ? 2 : 1;
      if (p.id === home.id) marker.classList.add('map-town');
      return {p,x,y,priority,marker,label};
    });
    const all = [...border,...points.map(pt => [pt.x,pt.y])];
    const xs = all.map(a => a[0]), ys = all.map(a => a[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const midX = (minX + maxX) / 2, midY = (minY + maxY) / 2;
    if (border.length > 2) {
      outline.setAttribute('d','M' + border.map(xy => xy.join(' ')).join('L') + 'Z');
    }
    const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));
    let width, height, base, current, frame, selected, matches;
    let camera = {x:midX,y:midY,z:1};
    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      base = Math.min(Math.max(100,width-78)/Math.max(1,maxX-minX),Math.max(100,height-104)/Math.max(1,maxY-minY));
      for (const pt of points) {
        pt.w = pt.label.offsetWidth;
        pt.h = pt.label.offsetHeight;
      }
      draw();
    }
    function draw() {
      const k = base * camera.z;
      const dx = width/2 - camera.x*k, dy = height/2 - camera.y*k;
      outline.setAttribute('transform',`translate(${dx} ${dy}) scale(${k})`);
      const km = [0.1,0.2,0.5,1,2,5,10,20,50].filter(n => n*k <= 84).pop() || .1;
      scale.textContent = km < 1 ? Math.round(km*1000) + ' м' : km + ' км';
      scale.style.width = km*k + 'px';
      const reserved = [[0,0,124,62],[width-64,0,width,122],[0,height-50,110,height],[width-47,height-58,width,height]];
      const shown = [];
      for (const pt of points) {
        const {marker,p} = pt;
        const x = pt.sx = pt.x*k + dx, y = pt.sy = pt.y*k + dy;
        const active = selected === p.id && (!matches || matches.has(p.id));
        marker.style.transform = `translate3d(${x}px,${y}px,0)`;
        marker.classList.toggle('is-chosen',active);
        marker.classList.toggle('is-muted',!!matches && !matches.has(p.id));
        marker.setAttribute('aria-pressed',String(active));
        pt.label.style.visibility = 'hidden';
        if (x<0 || y<0 || x>width || y>height || (matches && !matches.has(p.id))) continue;
        reserved.push([x-8,y-8,x+8,y+8]);
        shown.push(pt);
      }
      // Подписи расставляются без перекрытий точек и элементов управления.
      const rank = pt => pt.p.id === selected ? 10 : pt.priority;
      shown.sort((a,b) => rank(b) - rank(a));
      const limit = matches || camera.z>2.2 ? Infinity : Math.round(width/95 * camera.z);
      let count = 0;
      for (const pt of shown) {
        if (count >= limit) break;
        const {sx:x,sy:y,w,h,label} = pt;
        const positions = [[x-w/2,y-h-13],[x+13,y-h/2],[x-w-13,y-h/2],[x-w/2,y+13]];
        const allowed = ([l,t]) => l>=4 && t>=4 && l+w<width-4 && t+h<height-4;
        const pos = positions.find(([l,t]) => allowed([l,t]) && !reserved.some(([x1,y1,x2,y2]) =>
          l < x2 && l+w > x1 && t < y2 && t+h > y1)) ||
          (pt.p.id === selected ? positions.find(allowed) : null);
        if (!pos) continue;
        const [l,t] = pos;
        reserved.push([l-3,t-3,l+w+3,t+h+3]);
        label.style.transform = `translate(${l-x}px,${t-y}px)`;
        label.style.visibility = 'visible';
        count++;
      }
    }
    function move(x,y,z,animate = true) {
      cancelAnimationFrame(frame);
      z = clamp(z,1,12);
      const next = {x:clamp(x,minX,maxX),y:clamp(y,minY,maxY),z};
      const start = performance.now(), before = camera;
      function step(now) {
        const t = !animate || reduced.matches ? 1 : 1 - (1 - clamp((now-start)/245,0,1))**3;
        camera = {x:before.x+(next.x-before.x)*t,y:before.y+(next.y-before.y)*t,z:before.z+(next.z-before.z)*t};
        draw();
        if (t<1) frame = requestAnimationFrame(step);
      }
      step(start);
    }
    function zoom(factor,px=width/2,py=height/2) {
      const z = clamp(camera.z*factor,1,12);
      const delta = (1/camera.z-1/z)/base;
      move(camera.x+(px-width/2)*delta,camera.y+(py-height/2)*delta,z);
    }
    function filter() {
      const q = placeQuery(input.value);
      clear.hidden = !input.value;
      matches = q ? new Set(places.filter(p => normalize(names.get(p.id)).includes(q)).map(p=>p.id)) : null;
      root.classList.toggle('is-filtered',!!matches);
      for (const el of entries) el.hidden = !!matches && !matches.has(el.dataset.id);
      const n = matches?.size ?? places.length;
      get('.map-find p').textContent = n ? 'Населённых пунктов — ' + n : 'Ничего не найдено. Проверьте название.';
      list.hidden = !n;
      list.scrollTop = 0;
    }
    function select(id) {
      setGestures(false);
      const p = byId.get(id) || home;
      const point = points.find(pt => pt.p.id === p.id);
      selected = p.id;
      input.value = '';
      filter();
      for (const el of entries) {
        if (el.dataset.id === p.id) {
          el.setAttribute('aria-current','location');
          list.scrollTop += el.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight/2 + el.clientHeight/2;
        } else el.removeAttribute('aria-current');
      }
      selectedInfo.hidden = false;
      selectedInfo.innerHTML = info(p);
      document.title = names.get(p.id) + ' — Карта округа';
      if (id && byId.has(id)) move(point.x,point.y,Math.max(1.75,camera.z),!!current);
      else move(midX,midY,1,!!current);
      current = p.id;
    }
    function choose(id,fromList = false) {
      if (!id) return;
      if (location.hash === path(id)) select(id);
      else location.hash = path(id);
      if (fromList && window.matchMedia('(max-width: 800px)').matches) {
        input.blur();
        requestAnimationFrame(() => canvas.scrollIntoView({block:'start'}));
      }
    }
    input.oninput = () => {
      setGestures(false);
      filter();
      const match = matches?.size === 1 ? places.find(p => matches.has(p.id)) : null;
      selected = match?.id || current;
      selectedInfo.hidden = !!matches && !matches.has(selected);
      selectedInfo.innerHTML = info(match || byId.get(current));
      if (matches?.size === 1) {
        const pt = points.find(pt => matches.has(pt.p.id));
        move(pt.x,pt.y,2);
      } else move(midX,midY,1);
    };
    input.onkeydown = e => {
      const first = entries.find(a => !a.hidden);
      if (e.key === 'Enter' && first) choose(first.dataset.id,true);
      if (e.key === 'ArrowDown' && first) { e.preventDefault(); first.focus(); }
      if (e.key === 'Escape') { e.preventDefault(); clear.click(); }
    };
    clear.onclick = () => { input.value = ''; input.oninput(); input.focus(); };
    list.onclick = e => {
      const a = e.target.closest('a');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      e.stopPropagation();
      choose(a.dataset.id,true);
    };
    get('[data-zoom="in"]').onclick = () => zoom(1.55);
    get('[data-zoom="out"]').onclick = () => zoom(1/1.55);
    get('.map-reset').onclick = () => {
      if (location.hash === '#district') select(null);
      else location.hash = '#district';
    };
    canvas.onkeydown = e => {
      const dir = {ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];
      const step = 65 / (base*camera.z);
      if (dir) move(camera.x+dir[0]*step,camera.y+dir[1]*step,camera.z);
      else if (['+','='].includes(e.key)) zoom(1.55);
      else if (e.key === '-') zoom(1/1.55);
      else if (e.key === 'Home') move(midX,midY,1);
      else return;
      e.preventDefault();
    };
    canvas.addEventListener('wheel',e => {
      if (!canvas.contains(document.activeElement) && !e.ctrlKey) return;
      e.preventDefault();
      const bounds = canvas.getBoundingClientRect();
      zoom(e.deltaY < 0 ? 1.28 : 1/1.28,e.clientX-bounds.left,e.clientY-bounds.top);
    },{passive:false});
    // Пока режим выключен, касания прокручивают и масштабируют страницу.
    function setGestures(enabled) {
      canvas.classList.toggle('is-interactive',enabled);
      gestures.textContent = enabled ? 'Готово' : 'Двигать карту';
    }
    gestures.onclick = () => setGestures(!canvas.classList.contains('is-interactive'));
    // Перетаскивание и масштабирование двумя пальцами с сохранением центра жеста.
    const pointers = new Map();
    let drag;
    let nativeTouch = false;
    function gesture() {
      const [a,b=a] = [...pointers.values()];
      return { x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.hypot(a.x-b.x,a.y-b.y) };
    }
    function startDrag(id) {
      drag = {...gesture(),camera,id};
    }
    canvas.onpointerdown = e => {
      nativeTouch = e.pointerType === 'touch' && !canvas.classList.contains('is-interactive');
      if (nativeTouch) return;
      if (e.button !== 0 || pointers.size >= 2) return;
      cancelAnimationFrame(frame);
      canvas.focus({preventScroll:true});
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      startDrag(pointers.size === 1 ? e.target.closest('.map-pin')?.dataset.id : null);
    };
    canvas.onpointermove = e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const g = gesture(), dx = g.x-drag.x, dy = g.y-drag.y;
      if (drag.id && Math.hypot(dx,dy)<5) return;
      drag.id = null;
      const from = drag.camera;
      const z = drag.distance ? clamp(from.z*g.distance/drag.distance,1,12) : from.z;
      const rect = canvas.getBoundingClientRect();
      const delta = (1/from.z-1/z)/base;
      move(from.x-dx/(base*z)+(drag.x-rect.left-width/2)*delta,
        from.y-dy/(base*z)+(drag.y-rect.top-height/2)*delta,z,false);
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = e => {
      if (!pointers.delete(e.pointerId)) return;
      if (e.type === 'pointerup' && drag.id) choose(drag.id);
      if (pointers.size) startDrag(null);
    };
    canvas.onclick = e => {
      if (nativeTouch || e.detail === 0) choose(e.target.closest('.map-pin')?.dataset.id);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.fonts?.ready.then(() => { if (root.isConnected) resize(); });
    return { select, destroy() { cancelAnimationFrame(frame); observer.disconnect(); } };
  }
  return {html, search, find, mount, updateMap, unmount};
};
