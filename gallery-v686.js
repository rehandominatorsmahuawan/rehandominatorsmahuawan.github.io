/* RDM V8.0.0 — Gallery albums & live sync */
(function () {
  const ALBUMS = ['ALL', 'TEAM PHOTOS', 'MEMORIES', 'UPDATES'];
  const DEST = ALBUMS.filter(x => x !== 'ALL');
  window.galleryFilter = (typeof window.galleryFilter === 'string' && ALBUMS.includes(window.galleryFilter)) ? window.galleryFilter : 'ALL';

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }
  function when(x) {
    return typeof rdmWhen === 'function' ? rdmWhen(x) : '';
  }

  window.moveGalleryPhoto = async function (id, current) {
    if (!(typeof rdmAdmin === 'function' && rdmAdmin())) return;
    const m = document.createElement('div');
    m.id = 'galleryMoveModal';
    m.className = 'modal show';
    m.innerHTML = `<form class="dialog rdmUnifiedDialog galleryMoveDialog">
      <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      <h2>Move Photo</h2>
      <p class="authModalSub">Select destination album for this gallery item</p>
      <label>Album<select id="moveAlbum">${DEST.map(a => `<option value="${esc(a)}" ${a === current ? 'selected' : ''}>${mini(a)}</option>`).join('')}</select></label>
      <button class="primary wide" type="submit">Move to Album</button>
    </form>`;
    document.body.appendChild(m);
    m.querySelector('.close').onclick = () => m.remove();
    m.addEventListener('click', e => { if (e.target === m) m.remove(); });
    m.querySelector('form').onsubmit = async e => {
      e.preventDefault();
      const album = m.querySelector('#moveAlbum').value;
      const g = (D.gallery || []).find(x => x._docId === id);
      if (g) g.album = album;
      let synced = true;
      try {
        const clean = window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload('Gallery', { album }) : { album, updatedAt: rdmStamp() };
        await rdmDB.collection('Gallery').doc(id).set(clean, { merge: true });
        window.rdmClearCollectionOverride?.('gallery', true);
      } catch (err) {
        synced = false;
        window.rdmSaveCollectionOverride?.('gallery', D.gallery);
        window.rdmReportWriteError?.(err, 'Move gallery photo');
      }
      m.remove();
      window.renderGalleryAlbums?.();
      window.refreshAdminSectionManager?.();
      if (synced) toast('Photo moved');
    };
  };

  const CAROUSEL_MAX = 10;
  const AUTOPLAY_MS = 5500;
  const reducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const carouselState = {
    index: 0,
    count: 0,
    timer: null,
    paused: false,
    lastFilter: 'ALL',
    lastSig: ''
  };

  function stopCarouselTimer() {
    if (carouselState.timer) {
      clearInterval(carouselState.timer);
      carouselState.timer = null;
    }
  }

  function isGalleryVisible() {
    const page = document.getElementById('gallery');
    return !!(page && page.classList.contains('active') && !document.hidden);
  }

  function applyCarouselIndex(root, idx, animate = true) {
    if (!root) return;
    const total = carouselState.count;
    if (!total) return;
    const next = ((idx % total) + total) % total;
    carouselState.index = next;
    const track = root.querySelector('.rdmCarouselTrack');
    if (track) {
      track.style.transition = animate ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
      track.style.transform = `translate3d(${-next * 100}%, 0, 0)`;
    }
    const counter = root.querySelector('.rdmCarouselCounter');
    if (counter) counter.textContent = `${next + 1} / ${total}`;
    root.querySelectorAll('.rdmCarouselDot').forEach((dot, i) => {
      const active = i === next;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    root.querySelectorAll('.rdmCarouselSlide').forEach((slide, i) => {
      slide.classList.toggle('is-active', i === next);
      slide.setAttribute('aria-hidden', i === next ? 'false' : 'true');
    });
  }

  function startCarouselTimer(root) {
    stopCarouselTimer();
    if (!root || carouselState.count <= 1 || carouselState.paused || reducedMotion()) return;
    carouselState.timer = setInterval(() => {
      if (!document.body.contains(root) || !isGalleryVisible() || carouselState.paused) return;
      applyCarouselIndex(root, carouselState.index + 1, true);
    }, AUTOPLAY_MS);
  }

  function renderGalleryCarousel(items, albumFilter) {
    const g = document.getElementById('galleryList');
    if (!g) return;
    let root = document.getElementById('galleryHighlightsCarousel');
    if (!root) {
      root = document.createElement('section');
      root.id = 'galleryHighlightsCarousel';
      root.className = 'rdmGalleryCarousel';
      root.setAttribute('aria-label', 'Album Highlights Carousel');
      g.before(root);
    }

    const slides = (items || []).slice(0, CAROUSEL_MAX);
    if (!slides.length) {
      stopCarouselTimer();
      carouselState.count = 0;
      carouselState.lastSig = '';
      root.hidden = true;
      root.innerHTML = '';
      return;
    }

    const sig = `${albumFilter}::${slides.map(s => `${s._docId || ''}|${s.image || ''}|${s.caption || ''}|${s.album || ''}`).join('~')}`;
    if (sig === carouselState.lastSig && root.querySelector('.rdmCarouselTrack')) {
      root.hidden = false;
      startCarouselTimer(root);
      return;
    }

    if (carouselState.lastFilter !== albumFilter) {
      carouselState.index = 0;
      carouselState.lastFilter = albumFilter;
    }
    carouselState.count = slides.length;
    if (carouselState.index >= slides.length) carouselState.index = 0;
    carouselState.lastSig = sig;
    root.hidden = false;
    root.tabIndex = 0;

    const albumLabel = albumFilter === 'ALL' ? 'Featured Highlights' : mini(albumFilter);
    const hasMany = slides.length > 1;

    root.innerHTML = `
      <div class="rdmCarouselHead">
        <div class="rdmCarouselTitleWrap">
          <span class="rdmCarouselKicker">Album Highlights</span>
          <h3 class="rdmCarouselHeading">${esc(albumLabel)}</h3>
        </div>
        <div class="rdmCarouselMeta">
          <span class="rdmCarouselCounter" aria-live="polite">${carouselState.index + 1} / ${slides.length}</span>
          ${hasMany ? `
            <div class="rdmCarouselNavGroup">
              <button type="button" class="rdmCarouselNavBtn" data-dir="-1" aria-label="Previous highlight">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button type="button" class="rdmCarouselNavBtn" data-dir="1" aria-label="Next highlight">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          ` : ''}
        </div>
      </div>
      <div class="rdmCarouselViewport" role="region" aria-roledescription="carousel" aria-label="${esc(albumLabel)} slides">
        <div class="rdmCarouselTrack">
          ${slides.map((x, idx) => {
            const album = (x.album || 'MEMORIES').toUpperCase();
            const note = x.caption || 'RDM Memory';
            const dateStr = when(x.createdMs) || 'Team Archive';
            return `<figure class="rdmCarouselSlide ${idx === carouselState.index ? 'is-active' : ''}" data-idx="${idx}" aria-hidden="${idx === carouselState.index ? 'false' : 'true'}">
              <img src="${esc(x.image)}" alt="${esc(mini(note))}" draggable="false" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='assets/rdm-logo.png'">
              <figcaption class="rdmCarouselCaption">
                <div class="rdmCarouselCaptionMeta">
                  <span class="rdmCarouselAlbumPill">${esc(mini(album))}</span>
                  <span class="rdmCarouselDate">${esc(dateStr)}</span>
                </div>
                <p class="rdmCarouselNote">${esc(mini(note))}</p>
              </figcaption>
            </figure>`;
          }).join('')}
        </div>
        ${hasMany ? `
          <button type="button" class="rdmCarouselEdgeBtn is-prev" data-dir="-1" aria-label="Previous slide">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button type="button" class="rdmCarouselEdgeBtn is-next" data-dir="1" aria-label="Next slide">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        ` : ''}
      </div>
      ${hasMany ? `
        <div class="rdmCarouselDots" role="tablist" aria-label="Select highlight slide">
          ${slides.map((_, idx) => `<button type="button" class="rdmCarouselDot ${idx === carouselState.index ? 'is-active' : ''}" role="tab" data-go="${idx}" aria-label="Go to slide ${idx + 1}" aria-selected="${idx === carouselState.index ? 'true' : 'false'}"></button>`).join('')}
        </div>
      ` : ''}
    `;

    applyCarouselIndex(root, carouselState.index, false);

    // Nav & dot clicks
    root.querySelectorAll('[data-dir]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const dir = Number(btn.dataset.dir) || 1;
        applyCarouselIndex(root, carouselState.index + dir, true);
        startCarouselTimer(root);
      });
    });
    root.querySelectorAll('[data-go]').forEach(dot => {
      dot.addEventListener('click', e => {
        e.stopPropagation();
        applyCarouselIndex(root, Number(dot.dataset.go) || 0, true);
        startCarouselTimer(root);
      });
    });

    // Swipe / pointer drag physics
    const viewport = root.querySelector('.rdmCarouselViewport');
    const track = root.querySelector('.rdmCarouselTrack');
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let dragging = false;
    let axisLocked = null;
    let moved = false;

    const resetDrag = () => {
      pointerId = null;
      dragging = false;
      axisLocked = null;
      deltaX = 0;
      carouselState.paused = false;
      viewport?.classList.remove('is-dragging');
      startCarouselTimer(root);
    };

    if (viewport && track) {
      viewport.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        deltaX = 0;
        dragging = true;
        axisLocked = null;
        moved = false;
        carouselState.paused = true;
        stopCarouselTimer();
        track.style.transition = 'none';
      });

      viewport.addEventListener('pointermove', e => {
        if (!dragging || e.pointerId !== pointerId) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!axisLocked) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
          if (axisLocked === 'x') {
            try { viewport.setPointerCapture(pointerId); } catch {}
            viewport.classList.add('is-dragging');
          }
        }
        if (axisLocked !== 'x') return;
        moved = true;
        deltaX = dx;
        const width = viewport.clientWidth || 1;
        const atStart = carouselState.index === 0 && dx > 0;
        const atEnd = carouselState.index === slides.length - 1 && dx < 0;
        const resisted = (atStart || atEnd || slides.length === 1) ? dx * 0.28 : dx;
        const pct = (-carouselState.index * 100) + (resisted / width) * 100;
        track.style.transform = `translate3d(${pct}%, 0, 0)`;
      });

      const finishDrag = e => {
        if (!dragging || e.pointerId !== pointerId) return;
        const width = viewport.clientWidth || 1;
        const threshold = Math.min(80, width * 0.18);
        const wasHorizontal = axisLocked === 'x';
        const finalDx = deltaX;
        const didMove = moved;

        if (wasHorizontal && slides.length > 1) {
          if (finalDx <= -threshold && carouselState.index < slides.length - 1) {
            applyCarouselIndex(root, carouselState.index + 1, true);
          } else if (finalDx >= threshold && carouselState.index > 0) {
            applyCarouselIndex(root, carouselState.index - 1, true);
          } else if (finalDx <= -threshold && carouselState.index === slides.length - 1) {
            applyCarouselIndex(root, 0, true);
          } else if (finalDx >= threshold && carouselState.index === 0) {
            applyCarouselIndex(root, slides.length - 1, true);
          } else {
            applyCarouselIndex(root, carouselState.index, true);
          }
        } else {
          applyCarouselIndex(root, carouselState.index, true);
          if (!didMove) {
            const img = e.target.closest('.rdmCarouselSlide')?.querySelector('img');
            if (img && typeof window.zoom === 'function') window.zoom(img.src);
          }
        }
        resetDrag();
      };

      viewport.addEventListener('pointerup', finishDrag);
      viewport.addEventListener('pointercancel', finishDrag);
    }

    // Pause autoplay on hover/focus & keyboard navigation
    if (!root.dataset.carouselBound) {
      root.dataset.carouselBound = '1';
      root.addEventListener('mouseenter', () => {
        carouselState.paused = true;
        stopCarouselTimer();
      });
      root.addEventListener('mouseleave', () => {
        carouselState.paused = false;
        startCarouselTimer(root);
      });
      root.addEventListener('focusin', () => {
        carouselState.paused = true;
        stopCarouselTimer();
      });
      root.addEventListener('focusout', () => {
        carouselState.paused = false;
        startCarouselTimer(root);
      });
      root.addEventListener('keydown', e => {
        if (carouselState.count <= 1) return;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          applyCarouselIndex(root, carouselState.index - 1, true);
          startCarouselTimer(root);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          applyCarouselIndex(root, carouselState.index + 1, true);
          startCarouselTimer(root);
        }
      });
    }

    startCarouselTimer(root);
  }

  window.renderGalleryAlbums = function () {
    const g = document.getElementById('galleryList');
    if (!g || typeof D === 'undefined') return;
    let bar = document.getElementById('albumFilters');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'albumFilters';
      bar.className = 'albumFilters';
      g.before(bar);
    }
    if (!ALBUMS.includes(window.galleryFilter)) window.galleryFilter = 'ALL';
    bar.classList.add('galleryAlbumSelectWrap');
    let albSel = bar.querySelector('#galleryAlbumSelect');
    const existingVals = albSel ? Array.from(albSel.options).map(o => o.value) : [];
    const sameAlb = albSel && existingVals.length === ALBUMS.length && existingVals.every((v, i) => v === ALBUMS[i]);
    if (!sameAlb) {
      bar.innerHTML = `<select id="galleryAlbumSelect" class="galleryAlbumSelect" aria-label="Filter gallery album">${ALBUMS.map(c => `<option value="${esc(c)}"${window.galleryFilter === c ? ' selected' : ''}>${c === 'ALL' ? 'All Photos' : mini(c)}</option>`).join('')}</select>`;
      albSel = bar.querySelector('#galleryAlbumSelect');
    }
    if (albSel) {
      const targetVal = window.galleryFilter || 'ALL';
      Array.from(albSel.options).forEach(opt => { opt.selected = opt.value === targetVal; });
      if (albSel.value !== targetVal) albSel.value = targetVal;
      if (!albSel.dataset.rdmAlbBound) {
        albSel.dataset.rdmAlbBound = '1';
        albSel.addEventListener('change', (e) => {
          window.galleryFilter = e.target.value || 'ALL';
          window.renderGalleryAlbums();
        });
      }
    }
    window.rdmEnhanceSelects?.(bar);

    const all = (D.gallery || []).filter(x => !['MATCHES', 'TROPHIES'].includes((x.album || 'MEMORIES').toUpperCase()));
    const arr = window.galleryFilter === 'ALL'
      ? all
      : all.filter(x => (x.album || 'MEMORIES').toUpperCase() === window.galleryFilter);

    renderGalleryCarousel(arr, window.galleryFilter);

    g.innerHTML = arr.length
      ? arr.map(x => {
          const album = (x.album || 'MEMORIES').toUpperCase();
          const note = x.caption || 'RDM Memory';
          return `<figure class="galleryCard">
            <img src="${esc(x.image)}" alt="${esc(mini(note))}" loading="lazy" decoding="async" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='assets/rdm-logo.png'" onclick="zoom(this.src)">
            <figcaption>
              <div class="galleryAlbumName">${mini(album)}</div>
              <div class="galleryDateTime">${when(x.createdMs) || 'Team Archive'}</div>
              <div class="galleryNote">${mini(note)}</div>
            </figcaption>
            ${rdmAdmin() ? `<div class="galleryAdminActions">
              <button class="tinyBtn" onclick="moveGalleryPhoto('${esc(x._docId)}','${esc(album)}')">Move Album</button>
              <button class="tinyBtn deleteBtn" onclick="xdelete('Gallery','${esc(x._docId)}')">Delete</button>
            </div>` : ''}
          </figure>`;
        }).join('')
      : '<div class="empty">No photos in this album yet</div>';
  };

  document.addEventListener('visibilitychange', () => {
    const root = document.getElementById('galleryHighlightsCarousel');
    if (document.hidden) stopCarouselTimer();
    else startCarouselTimer(root);
  });

  const oldOpen = window.openEdit;
  window.openEdit = function (mode, obj = null) {
    if (oldOpen) oldOpen(mode, obj);
    if (mode === 'gallery') {
      const sel = document.getElementById('e2');
      if (sel) sel.innerHTML = DEST.map(a => `<option value="${esc(a)}" ${a === 'MEMORIES' ? 'selected' : ''}>${mini(a)}</option>`).join('');
    }
  };

  const oldRender = window.render;
  if (typeof oldRender === 'function') {
    window.render = function () {
      oldRender.apply(this, arguments);
      setTimeout(() => { try { window.renderGalleryAlbums?.(); } catch {} }, 0);
    };
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-page="gallery"]');
    if (b) setTimeout(() => { try { window.renderGalleryAlbums?.(); } catch (err) { console.error(err); } }, 80);
  });
  const galleryPage = document.getElementById('gallery');
  if (galleryPage) {
    new MutationObserver(() => {
      if (galleryPage.classList.contains('active')) setTimeout(() => { try { window.renderGalleryAlbums?.(); } catch {} }, 20);
      else stopCarouselTimer();
    }).observe(galleryPage, { attributes: true, attributeFilter: ['class'] });
  }
  setTimeout(() => { try { window.renderGalleryAlbums?.(); } catch (e) { console.error(e); } }, 500);
})();
