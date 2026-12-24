/* ============================================================
   Frames & Memories — Interactive HD Archive Engine
   - Sequential Chapter Filtering, Search & Favorites
   - Editorial Masonry, Uniform Grid & Story Timeline Views
   - Fullscreen HD Lightbox with Slideshow, Zoom & Download
   - IndexedDB Photo Upload Studio with Client-Side HD Enhance
   - Dark / Light Theme Toggle & Backup Export
   ============================================================ */

(function () {
  'use strict';

  const DB_NAME = 'FramesMemoriesDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'userPhotos';
  const FAV_KEY = 'fm_favorites_v1';
  const THEME_KEY = 'fm_theme_v1';

  // ---- App State ----
  const state = {
    basePhotos: window.ARCHIVE_PHOTOS || [],
    userPhotos: [],
    chapters: window.ARCHIVE_CHAPTERS || [],
    activeChapter: 'all',
    searchQuery: '',
    showFavoritesOnly: false,
    viewMode: 'masonry',
    favorites: new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')),
    filtered: [],
    lightboxIndex: -1,
    slideshowTimer: null,
    isZoomed: false,
    pendingFiles: [],
    isOwner: false
  };

  // ---- DOM References ----
  const $ = (id) => document.getElementById(id);
  const el = {
    header: $('siteHeader'),
    themeToggle: $('themeToggle'),
    heroCount: $('heroCount'),
    heroSlides: Array.from(document.querySelectorAll('.hero-slide')),
    heroIndicators: Array.from(document.querySelectorAll('.hero-indicators .indicator')),
    startSlideshowBtn: $('startSlideshowBtn'),
    chaptersStrip: $('chaptersStrip'),
    filterPills: $('filterPills'),
    searchInput: $('searchInput'),
    favoritesToggleBtn: $('favoritesToggleBtn'),
    favCount: $('favCount'),
    viewBtns: Array.from(document.querySelectorAll('.view-btn')),
    resultsCount: $('resultsCount'),
    galleryContainer: $('galleryContainer'),
    emptyState: $('emptyState'),
    resetFiltersBtn: $('resetFiltersBtn'),
    // Lightbox
    lightbox: $('lightbox'),
    lightboxBackdrop: $('lightboxBackdrop'),
    lightboxCounter: $('lightboxCounter'),
    lightboxImg: $('lightboxImg'),
    lightboxStage: $('lightboxStage'),
    lbChapter: $('lbChapter'),
    lbTitle: $('lbTitle'),
    lbDesc: $('lbDesc'),
    lbHdMeta: $('lbHdMeta'),
    lbCloseBtn: $('lbCloseBtn'),
    lbPrevBtn: $('lbPrevBtn'),
    lbNextBtn: $('lbNextBtn'),
    lbSlideshowBtn: $('lbSlideshowBtn'),
    lbZoomBtn: $('lbZoomBtn'),
    lbFavBtn: $('lbFavBtn'),
    lbDownloadBtn: $('lbDownloadBtn'),
    lbDeleteBtn: $('lbDeleteBtn'),
    // Upload Modal (Owner Only)
    uploadModal: $('uploadModal'),
    uploadModalBackdrop: $('uploadModalBackdrop'),
    closeUploadModal: $('closeUploadModal'),
    cancelUploadBtn: $('cancelUploadBtn'),
    openAddPhotosNav: $('openAddPhotosNav'),
    addPhotoHeaderBtn: $('addPhotoHeaderBtn'),
    addPhotoBannerBtn: $('addPhotoBannerBtn'),
    copyShareLinkBtn: $('copyShareLinkBtn'),
    ownerModeBtn: $('ownerModeBtn'),
    dropzone: $('dropzone'),
    photoFileInput: $('photoFileInput'),
    uploadPreviewList: $('uploadPreviewList'),
    uploadChapter: $('uploadChapter'),
    uploadTitle: $('uploadTitle'),
    uploadCaption: $('uploadCaption'),
    autoEnhanceCheck: $('autoEnhanceCheck'),
    saveUploadBtn: $('saveUploadBtn'),
    exportArchiveBtn: $('exportArchiveBtn'),
    toast: $('toast')
  };

  // ---- Helpers ----
  let toastTimeout;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove('is-visible'), 2800);
  }

  function getChapter(id) {
    return state.chapters.find((c) => c.id === id) || { id: 'new-memories', num: 'Chapter VII', name: 'New Memories' };
  }

  function allPhotos() {
    const merged = [...state.basePhotos, ...state.userPhotos];
    return merged.map((p, i) => ({ ...p, displaySeq: i + 1 }));
  }

  function padSeq(n) {
    return String(n).padStart(2, '0');
  }

  // ---- Theme ----
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    el.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      showToast(next === 'dark' ? 'Obsidian Gallery theme' : 'Museum Ivory theme');
    });
  }

  // ---- Sticky Header Scroll State ----
  function initHeaderScroll() {
    const onScroll = () => {
      el.header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Hero Auto-Carousel ----
  function initHeroCarousel() {
    let idx = 0;
    let timer;

    function go(i) {
      idx = i % el.heroSlides.length;
      el.heroSlides.forEach((s, n) => s.classList.toggle('is-active', n === idx));
      el.heroIndicators.forEach((d, n) => d.classList.toggle('is-active', n === idx));
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(() => go(idx + 1), 6500);
    }

    el.heroIndicators.forEach((btn) => {
      btn.addEventListener('click', () => {
        go(Number(btn.dataset.slide));
        restart();
      });
    });

    restart();
  }

  // ---- IndexedDB for Persistent User Uploads ----
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadUserPhotos() {
    try {
      const db = await openDB();
      if (!db) return;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const items = (req.result || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          state.userPhotos = items;
          resolve();
        };
        req.onerror = () => resolve();
      });
    } catch (_) {
      state.userPhotos = [];
    }
  }

  async function saveUserPhotoRecord(record) {
    const db = await openDB();
    if (!db) throw new Error('Browser storage unavailable');
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteUserPhotoRecord(id) {
    const db = await openDB();
    if (!db) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // ---- Client-Side HD Enhancement for Newly Uploaded Photos ----
  function processUploadedImage(file, autoEnhance) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxEdge = 1600;
          let w = img.naturalWidth;
          let h = img.naturalHeight;
          const longEdge = Math.max(w, h);
          if (longEdge > maxEdge) {
            const scale = maxEdge / longEdge;
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }

          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (autoEnhance) {
            ctx.filter = 'contrast(1.06) saturate(1.08) brightness(1.03)';
          }
          ctx.drawImage(img, 0, 0, w, h);
          const hdUrl = canvas.toDataURL('image/jpeg', 0.9);

          // Thumbnail
          const thMax = 680;
          const thScale = Math.min(1, thMax / Math.max(w, h));
          const thCanvas = document.createElement('canvas');
          thCanvas.width = Math.round(w * thScale);
          thCanvas.height = Math.round(h * thScale);
          const tctx = thCanvas.getContext('2d');
          tctx.drawImage(canvas, 0, 0, thCanvas.width, thCanvas.height);
          const thumbUrl = thCanvas.toDataURL('image/jpeg', 0.82);

          resolve({ src: hdUrl, thumb: thumbUrl, dims: `${w}×${h}` });
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // ---- Render Chapters Strip ----
  function renderChaptersStrip() {
    const photos = allPhotos();
    el.heroCount.textContent = photos.length;

    const visibleChapters = state.chapters.filter((ch) => {
      if (ch.id === 'new-memories') {
        return photos.some((p) => p.chapter === 'new-memories');
      }
      return true;
    });

    el.chaptersStrip.innerHTML = visibleChapters
      .map((ch) => {
        const count = photos.filter((p) => p.chapter === ch.id).length;
        const firstPhoto = photos.find((p) => p.chapter === ch.id);
        const cover = firstPhoto ? firstPhoto.thumb : ch.cover;
        return `
          <button type="button" class="chapter-card" data-chapter="${ch.id}">
            <img src="${cover}" alt="${ch.name}" loading="lazy" />
            <div class="chapter-card-overlay">
              <span class="chapter-num">${ch.num}</span>
              <span class="chapter-name">${ch.name}</span>
              <span class="chapter-count">${count} frame${count === 1 ? '' : 's'}</span>
            </div>
          </button>
        `;
      })
      .join('');

    el.chaptersStrip.querySelectorAll('.chapter-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.activeChapter = card.dataset.chapter;
        state.showFavoritesOnly = false;
        el.favoritesToggleBtn.classList.remove('is-active');
        el.favoritesToggleBtn.setAttribute('aria-pressed', 'false');
        renderFilterPills();
        renderGallery();
        $('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ---- Render Filter Pills ----
  function renderFilterPills() {
    const photos = allPhotos();
    const pills = [
      { id: 'all', label: `All Frames (${photos.length})` },
      ...state.chapters
        .filter((ch) => ch.id !== 'new-memories' || photos.some((p) => p.chapter === 'new-memories'))
        .map((ch) => {
          const count = photos.filter((p) => p.chapter === ch.id).length;
          return { id: ch.id, label: `${ch.name} (${count})` };
        })
    ];

    el.filterPills.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" role="tab" aria-selected="${state.activeChapter === p.id}" class="pill ${
            state.activeChapter === p.id ? 'is-active' : ''
          }" data-chapter="${p.id}">${p.label}</button>`
      )
      .join('');

    el.filterPills.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeChapter = btn.dataset.chapter;
        renderFilterPills();
        renderGallery();
      });
    });
  }

  // ---- Filter & Render Gallery ----
  function computeFiltered() {
    const q = state.searchQuery.trim().toLowerCase();
    return allPhotos().filter((p) => {
      if (state.activeChapter !== 'all' && p.chapter !== state.activeChapter) return false;
      if (state.showFavoritesOnly && !state.favorites.has(p.id)) return false;
      if (q) {
        const ch = getChapter(p.chapter);
        const hay = `${p.title} ${p.caption} ${p.bn || ''} ${ch.name} ${ch.bn || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px 80px 0px' }
  );

  function renderGallery() {
    state.filtered = computeFiltered();
    const total = allPhotos().length;
    el.favCount.textContent = state.favorites.size;
    el.resultsCount.textContent = `Showing ${state.filtered.length} of ${total} HD frames`;

    el.galleryContainer.className = `gallery-container view-${state.viewMode}`;

    if (state.filtered.length === 0) {
      el.galleryContainer.innerHTML = '';
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.galleryContainer.innerHTML = state.filtered
      .map((p, idx) => {
        const ch = getChapter(p.chapter);
        const isFav = state.favorites.has(p.id);
        return `
          <article class="photo-card" data-idx="${idx}" data-id="${p.id}">
            <div class="photo-frame" role="button" tabindex="0" aria-label="Open ${p.title}">
              <span class="photo-seq-badge">${padSeq(p.displaySeq)}</span>
              <button type="button" class="photo-fav-btn ${isFav ? 'is-fav' : ''}" data-fav="${p.id}" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}" title="Favorite">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
              <img src="${p.thumb}" alt="${p.title}" loading="lazy" decoding="async" />
              <div class="photo-overlay">
                <p class="photo-overlay-chapter">${ch.num} · ${ch.name}</p>
                <h3 class="photo-overlay-title">${p.title}</h3>
              </div>
            </div>
            <div class="story-details">
              <span class="story-seq">Frame ${padSeq(p.displaySeq)} · ${ch.name}</span>
              <h3 class="story-title">${p.title}</h3>
              <p class="story-caption">${p.caption || ''}</p>
              ${p.bn ? `<p class="story-bn">${p.bn}</p>` : ''}
              <div class="story-meta">
                <span class="meta-tag">HD ${p.dims || ''}</span>
                ${p.isUserAdded ? '<span class="meta-tag user-added-tag">Added by You</span>' : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    el.galleryContainer.querySelectorAll('.photo-card').forEach((card) => {
      revealObserver.observe(card);
      const idx = Number(card.dataset.idx);
      const frame = card.querySelector('.photo-frame');
      frame.addEventListener('click', (e) => {
        if (e.target.closest('.photo-fav-btn')) return;
        openLightbox(idx);
      });
      frame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    el.galleryContainer.querySelectorAll('.photo-fav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.fav);
      });
    });
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast('Removed from favorites');
    } else {
      state.favorites.add(id);
      showToast('Saved to favorites');
    }
    localStorage.setItem(FAV_KEY, JSON.stringify([...state.favorites]));
    el.favCount.textContent = state.favorites.size;

    // Update visible buttons without losing scroll position
    document.querySelectorAll(`.photo-fav-btn[data-fav="${id}"]`).forEach((b) => {
      b.classList.toggle('is-fav', state.favorites.has(id));
    });
    if (!el.lightbox.hidden && state.filtered[state.lightboxIndex]?.id === id) {
      el.lbFavBtn.classList.toggle('is-active', state.favorites.has(id));
    }
    if (state.showFavoritesOnly) renderGallery();
  }

  // ---- Lightbox ----
  function updateLightboxView() {
    const item = state.filtered[state.lightboxIndex];
    if (!item) return;
    const ch = getChapter(item.chapter);

    state.isZoomed = false;
    el.lightboxImg.classList.remove('is-zoomed');
    el.lightboxImg.src = item.src;
    el.lightboxImg.alt = item.title;
    el.lightboxCounter.textContent = `${padSeq(state.lightboxIndex + 1)} / ${padSeq(state.filtered.length)}`;
    el.lbChapter.textContent = `${ch.num} · ${ch.name}`;
    el.lbTitle.textContent = item.title;
    el.lbDesc.textContent = item.bn ? `${item.caption} — ${item.bn}` : item.caption || '';
    el.lbHdMeta.textContent = `HD ${item.dims || ''}`;
    el.lbFavBtn.classList.toggle('is-active', state.favorites.has(item.id));
    el.lbDownloadBtn.href = item.src;
    el.lbDownloadBtn.download = `${item.title.replace(/[^a-z0-9]+/gi, '_').toLowerCase()}_hd.jpg`;
    el.lbDeleteBtn.hidden = !(state.isOwner && item.isUserAdded);
  }

  function openLightbox(idx, autoPlay = false) {
    if (!state.filtered.length) return;
    state.lightboxIndex = (idx + state.filtered.length) % state.filtered.length;
    el.lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    updateLightboxView();
    if (autoPlay) startSlideshow();
  }

  function closeLightbox() {
    stopSlideshow();
    el.lightbox.hidden = true;
    document.body.style.overflow = '';
    state.isZoomed = false;
    el.lightboxImg.classList.remove('is-zoomed');
  }

  function stepLightbox(dir) {
    if (!state.filtered.length) return;
    state.lightboxIndex = (state.lightboxIndex + dir + state.filtered.length) % state.filtered.length;
    updateLightboxView();
  }

  function startSlideshow() {
    stopSlideshow();
    el.lbSlideshowBtn.querySelector('.icon-play').style.display = 'none';
    el.lbSlideshowBtn.querySelector('.icon-pause').style.display = 'block';
    el.lbSlideshowBtn.classList.add('is-active');
    state.slideshowTimer = setInterval(() => stepLightbox(1), 3800);
  }

  function stopSlideshow() {
    if (state.slideshowTimer) {
      clearInterval(state.slideshowTimer);
      state.slideshowTimer = null;
    }
    el.lbSlideshowBtn.querySelector('.icon-play').style.display = 'block';
    el.lbSlideshowBtn.querySelector('.icon-pause').style.display = 'none';
    el.lbSlideshowBtn.classList.remove('is-active');
  }

  function toggleSlideshow() {
    if (state.slideshowTimer) stopSlideshow();
    else startSlideshow();
  }

  function initLightbox() {
    el.lbCloseBtn.addEventListener('click', closeLightbox);
    el.lightboxBackdrop.addEventListener('click', closeLightbox);
    el.lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
    el.lbNextBtn.addEventListener('click', () => stepLightbox(1));
    el.lbSlideshowBtn.addEventListener('click', toggleSlideshow);

    el.lbZoomBtn.addEventListener('click', () => {
      state.isZoomed = !state.isZoomed;
      el.lightboxImg.classList.toggle('is-zoomed', state.isZoomed);
    });
    el.lightboxImg.addEventListener('click', () => {
      state.isZoomed = !state.isZoomed;
      el.lightboxImg.classList.toggle('is-zoomed', state.isZoomed);
    });

    el.lbFavBtn.addEventListener('click', () => {
      const item = state.filtered[state.lightboxIndex];
      if (item) toggleFavorite(item.id);
    });

    el.lbDeleteBtn.addEventListener('click', async () => {
      const item = state.filtered[state.lightboxIndex];
      if (!item || !item.isUserAdded) return;
      if (!confirm(`Remove "${item.title}" from your archive?`)) return;
      await deleteUserPhotoRecord(item.id);
      state.userPhotos = state.userPhotos.filter((p) => p.id !== item.id);
      state.favorites.delete(item.id);
      localStorage.setItem(FAV_KEY, JSON.stringify([...state.favorites]));
      renderChaptersStrip();
      renderFilterPills();
      renderGallery();
      if (state.filtered.length === 0) closeLightbox();
      else {
        state.lightboxIndex = Math.min(state.lightboxIndex, state.filtered.length - 1);
        updateLightboxView();
      }
      showToast('Photo removed');
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (el.lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === ' ') {
        e.preventDefault();
        toggleSlideshow();
      } else if (e.key.toLowerCase() === 'z') {
        state.isZoomed = !state.isZoomed;
        el.lightboxImg.classList.toggle('is-zoomed', state.isZoomed);
      } else if (e.key.toLowerCase() === 'f') {
        const item = state.filtered[state.lightboxIndex];
        if (item) toggleFavorite(item.id);
      }
    });

    // Swipe gestures for mobile
    let touchStartX = 0;
    el.lightboxStage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    el.lightboxStage.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50 && !state.isZoomed) {
        stepLightbox(diff > 0 ? -1 : 1);
      }
    }, { passive: true });
  }

  // ---- Upload Studio Modal ----
  function openUploadModal() {
    el.uploadModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeUploadModal() {
    el.uploadModal.hidden = true;
    document.body.style.overflow = '';
    state.pendingFiles = [];
    el.photoFileInput.value = '';
    el.uploadTitle.value = '';
    el.uploadCaption.value = '';
    renderUploadPreviews();
  }

  function renderUploadPreviews() {
    if (!state.pendingFiles.length) {
      el.uploadPreviewList.hidden = true;
      el.uploadPreviewList.innerHTML = '';
      el.saveUploadBtn.disabled = true;
      return;
    }

    el.uploadPreviewList.hidden = false;
    el.saveUploadBtn.disabled = false;
    el.saveUploadBtn.textContent = `Save ${state.pendingFiles.length} Photo${state.pendingFiles.length > 1 ? 's' : ''}`;

    el.uploadPreviewList.innerHTML = state.pendingFiles
      .map(
        (item, i) => `
          <div class="upload-preview-item">
            <img src="${item.previewUrl}" alt="Preview ${i + 1}" />
            <button type="button" class="upload-remove-btn" data-remove="${i}" aria-label="Remove">×</button>
          </div>
        `
      )
      .join('');

    el.uploadPreviewList.querySelectorAll('.upload-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.remove);
        URL.revokeObjectURL(state.pendingFiles[idx].previewUrl);
        state.pendingFiles.splice(idx, 1);
        renderUploadPreviews();
      });
    });
  }

  function addFilesToQueue(fileList) {
    const imgs = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    imgs.forEach((file) => {
      state.pendingFiles.push({ file, previewUrl: URL.createObjectURL(file) });
    });
    renderUploadPreviews();
  }

  function initUploadStudio() {
    [el.openAddPhotosNav, el.addPhotoHeaderBtn, el.addPhotoBannerBtn].forEach((btn) => {
      btn?.addEventListener('click', openUploadModal);
    });
    [el.closeUploadModal, el.cancelUploadBtn, el.uploadModalBackdrop].forEach((btn) => {
      btn?.addEventListener('click', closeUploadModal);
    });

    el.photoFileInput.addEventListener('change', (e) => {
      addFilesToQueue(e.target.files);
    });

    el.dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      el.dropzone.classList.add('is-dragover');
    });
    el.dropzone.addEventListener('dragleave', () => el.dropzone.classList.remove('is-dragover'));
    el.dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      el.dropzone.classList.remove('is-dragover');
      addFilesToQueue(e.dataTransfer.files);
    });

    el.saveUploadBtn.addEventListener('click', async () => {
      if (!state.pendingFiles.length) return;
      el.saveUploadBtn.disabled = true;
      el.saveUploadBtn.textContent = 'Enhancing & Saving...';

      const chapter = el.uploadChapter.value;
      const customTitle = el.uploadTitle.value.trim();
      const customCaption = el.uploadCaption.value.trim();
      const autoEnhance = el.autoEnhanceCheck.checked;
      let addedCount = 0;

      for (let i = 0; i < state.pendingFiles.length; i++) {
        const { file, previewUrl } = state.pendingFiles[i];
        try {
          const processed = await processUploadedImage(file, autoEnhance);
          const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
          const record = {
            id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            chapter,
            src: processed.src,
            thumb: processed.thumb,
            dims: processed.dims,
            title: customTitle ? (state.pendingFiles.length > 1 ? `${customTitle} (${i + 1})` : customTitle) : cleanName || 'New Moment',
            caption: customCaption || 'Added directly to the living archive.',
            bn: '',
            isUserAdded: true,
            createdAt: Date.now() + i
          };
          await saveUserPhotoRecord(record);
          state.userPhotos.push(record);
          URL.revokeObjectURL(previewUrl);
          addedCount++;
        } catch (err) {
          console.error('Upload error:', err);
        }
      }

      closeUploadModal();
      state.activeChapter = chapter;
      renderChaptersStrip();
      renderFilterPills();
      renderGallery();
      $('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`Added ${addedCount} HD photo${addedCount === 1 ? '' : 's'} to archive!`);
    });

    // Export Backup of user-added photos
    el.exportArchiveBtn.addEventListener('click', () => {
      if (!state.userPhotos.length) {
        showToast('No newly uploaded photos to export yet.');
        return;
      }
      const blob = new Blob([JSON.stringify(state.userPhotos, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `frames-memories-added-backup.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup exported!');
    });
  }

  // ---- Controls Wiring ----
  function initControls() {
    let searchTimer;
    el.searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.searchQuery = el.searchInput.value;
        renderGallery();
      }, 150);
    });

    el.favoritesToggleBtn.addEventListener('click', () => {
      state.showFavoritesOnly = !state.showFavoritesOnly;
      el.favoritesToggleBtn.classList.toggle('is-active', state.showFavoritesOnly);
      el.favoritesToggleBtn.setAttribute('aria-pressed', String(state.showFavoritesOnly));
      renderGallery();
    });

    el.viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.view;
        el.viewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGallery();
      });
    });

    el.resetFiltersBtn.addEventListener('click', () => {
      state.activeChapter = 'all';
      state.searchQuery = '';
      state.showFavoritesOnly = false;
      el.searchInput.value = '';
      el.favoritesToggleBtn.classList.remove('is-active');
      el.favoritesToggleBtn.setAttribute('aria-pressed', 'false');
      renderFilterPills();
      renderGallery();
    });

    el.startSlideshowBtn.addEventListener('click', () => {
      if (!state.filtered.length) return;
      openLightbox(0, true);
    });

    el.copyShareLinkBtn?.addEventListener('click', async () => {
      const shareUrl = `${window.location.origin}${window.location.pathname}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Gallery link copied! Share it with friends.');
      } catch (_) {
        prompt('Copy this gallery link:', shareUrl);
      }
    });
  }

  // ---- Owner Mode (keeps public view 100% clean & view-only) ----
  function setOwnerMode(enabled, notify = true) {
    state.isOwner = enabled;
    document.querySelectorAll('.owner-only').forEach((node) => {
      node.hidden = !enabled;
    });
    if (el.ownerModeBtn) {
      el.ownerModeBtn.classList.toggle('is-active', enabled);
      el.ownerModeBtn.title = enabled ? 'Owner mode active (click to hide)' : 'Owner mode';
    }
    if (notify) {
      showToast(enabled ? 'Owner mode enabled — upload controls visible' : 'Public view-only mode');
    }
  }

  function initOwnerMode() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('owner') === '1' || params.get('admin') === '1') {
      setOwnerMode(true, false);
    }
    el.ownerModeBtn?.addEventListener('click', () => {
      setOwnerMode(!state.isOwner, true);
    });
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        setOwnerMode(!state.isOwner, true);
      }
    });
  }

  // ---- Init ----
  async function init() {
    initTheme();
    initHeaderScroll();
    initHeroCarousel();
    initLightbox();
    initUploadStudio();
    initControls();
    initOwnerMode();
    await loadUserPhotos();
    renderChaptersStrip();
    renderFilterPills();
    renderGallery();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
