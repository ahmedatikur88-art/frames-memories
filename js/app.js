/* ============================================================
   Frames & Memories — Interactive HD Archive Engine
   - Strictly Owner-Only Publishing (GitHub API verified: @ahmedatikur88-art)
   - Zero public uploads (100% view-only for all visitors)
   - Romantic "S" Letter Highlight System & Heart Burst Tribute
   - Sequential Chapter Filtering, Search & Favorites
   - Editorial Masonry, Uniform Grid & Story Timeline Views
   - Fullscreen HD Lightbox with Slideshow, Zoom & Download
   - Dark / Light Theme Toggle
   ============================================================ */

(function () {
  'use strict';

  const OWNER_LOGIN = 'ahmedatikur88-art';
  const REPO_OWNER = 'ahmedatikur88-art';
  const REPO_NAME = 'frames-memories';
  const REPO_BRANCH = 'main';
  const API_BASE = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`;

  const FAV_KEY = 'fm_favorites_v1';
  const THEME_KEY = 'fm_theme_v1';
  const TOKEN_KEY = 'fm_owner_gh_token_v1';

  // ---- App State ----
  const state = {
    photos: Array.isArray(window.ARCHIVE_PHOTOS) ? [...window.ARCHIVE_PHOTOS] : [],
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
    isOwner: false,
    ownerToken: null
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
    heroSEmblem: $('heroSEmblem'),
    dedicationSEmblem: $('dedicationSEmblem'),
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
    // Owner Auth Modal
    ownerModeBtn: $('ownerModeBtn'),
    ownerSignOutBtn: $('ownerSignOutBtn'),
    ownerAuthModal: $('ownerAuthModal'),
    ownerAuthBackdrop: $('ownerAuthBackdrop'),
    closeOwnerAuthModal: $('closeOwnerAuthModal'),
    cancelOwnerAuthBtn: $('cancelOwnerAuthBtn'),
    ownerAuthForm: $('ownerAuthForm'),
    ownerTokenInput: $('ownerTokenInput'),
    rememberOwnerCheck: $('rememberOwnerCheck'),
    ownerAuthError: $('ownerAuthError'),
    verifyOwnerBtn: $('verifyOwnerBtn'),
    ownerStatusPill: $('ownerStatusPill'),
    // Upload Modal (Verified Owner Only)
    uploadModal: $('uploadModal'),
    uploadModalBackdrop: $('uploadModalBackdrop'),
    closeUploadModal: $('closeUploadModal'),
    cancelUploadBtn: $('cancelUploadBtn'),
    openAddPhotosNav: $('openAddPhotosNav'),
    addPhotoHeaderBtn: $('addPhotoHeaderBtn'),
    addPhotoBannerBtn: $('addPhotoBannerBtn'),
    copyShareLinkBtn: $('copyShareLinkBtn'),
    dropzone: $('dropzone'),
    photoFileInput: $('photoFileInput'),
    uploadPreviewList: $('uploadPreviewList'),
    uploadChapter: $('uploadChapter'),
    uploadTitle: $('uploadTitle'),
    uploadCaption: $('uploadCaption'),
    autoEnhanceCheck: $('autoEnhanceCheck'),
    uploadProgressText: $('uploadProgressText'),
    saveUploadBtn: $('saveUploadBtn'),
    toast: $('toast')
  };

  // ---- Helpers ----
  let toastTimeout;
  function showToast(msg) {
    el.toast.textContent = msg;
    highlightLetterS(el.toast);
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove('is-visible'), 3200);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getChapter(id) {
    return state.chapters.find((c) => c.id === id) || { id: 'new-memories', num: 'Chapter VII', name: 'New Memories' };
  }

  function allPhotos() {
    return state.photos.map((p, i) => ({ ...p, displaySeq: i + 1 }));
  }

  function padSeq(n) {
    return String(n).padStart(2, '0');
  }

  // ---- Romantic "S" Highlight Engine ----
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'CODE', 'SVG', 'PATH', 'CIRCLE', 'LINE', 'POLYLINE', 'RECT']);

  function shouldSkipNode(node) {
    let curr = node.parentNode;
    while (curr && curr.nodeType === Node.ELEMENT_NODE) {
      if (SKIP_TAGS.has(curr.tagName)) return true;
      if (curr.classList.contains('s-love') || curr.classList.contains('s-love-skip')) return true;
      curr = curr.parentNode;
    }
    return false;
  }

  function highlightLetterS(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/[sS]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (shouldSkipNode(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((textNode) => {
      const value = textNode.nodeValue;
      const frag = document.createDocumentFragment();
      // Split by whitespace so words containing S/s stay intact on one line
      const tokens = value.split(/(\s+)/);
      tokens.forEach((token) => {
        if (!token) return;
        if (!/[sS]/.test(token)) {
          frag.appendChild(document.createTextNode(token));
          return;
        }
        const wordSpan = document.createElement('span');
        wordSpan.className = 's-word';
        let lastIndex = 0;
        const regex = /[sS]/g;
        let match;
        while ((match = regex.exec(token)) !== null) {
          if (match.index > lastIndex) {
            wordSpan.appendChild(document.createTextNode(token.slice(lastIndex, match.index)));
          }
          const ch = match[0];
          const span = document.createElement('span');
          span.className = ch === 'S' ? 's-love s-love-cap' : 's-love';
          span.textContent = ch;
          wordSpan.appendChild(span);
          lastIndex = regex.lastIndex;
        }
        if (lastIndex < token.length) {
          wordSpan.appendChild(document.createTextNode(token.slice(lastIndex)));
        }
        frag.appendChild(wordSpan);
      });
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  // ---- Interactive Heart Burst for "S" ----
  const LOVE_MESSAGES = [
    'Forever in love with S ♥',
    'S — আমার সবচেয়ে প্রিয় অক্ষর ♥',
    'Every frame shines for S ♥',
    'Always & forever, only S ♥'
  ];
  let loveMsgIdx = 0;

  function burstHeartsFromElement(targetEl) {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const palette = ['#ff6b8b', '#f6a6b2', '#e6c57f', '#ffd3da', '#f2748b'];
    const count = 14;

    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'floating-heart s-love-skip';
      heart.textContent = i % 3 === 0 ? 'S♥' : '♥';
      heart.style.left = `${cx + (Math.random() - 0.5) * 40}px`;
      heart.style.top = `${cy + (Math.random() - 0.5) * 20}px`;
      heart.style.color = palette[i % palette.length];
      heart.style.fontSize = `${14 + Math.random() * 14}px`;
      heart.style.setProperty('--dx', `${(Math.random() - 0.5) * 190}px`);
      heart.style.setProperty('--dy', `${-110 - Math.random() * 130}px`);
      heart.style.setProperty('--sc', `${0.85 + Math.random() * 0.7}`);
      heart.style.setProperty('--rot', `${(Math.random() - 0.5) * 44}deg`);
      heart.style.setProperty('--dur', `${1.4 + Math.random() * 0.8}s`);
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 2400);
    }

    showToast(LOVE_MESSAGES[loveMsgIdx % LOVE_MESSAGES.length]);
    loveMsgIdx++;
  }

  function initLoveForS() {
    [el.heroSEmblem, el.dedicationSEmblem].forEach((btn) => {
      btn?.addEventListener('click', () => burstHeartsFromElement(btn));
    });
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

  // ---- GitHub API Helpers (Owner-Only Live Publishing) ----
  function loadStoredToken() {
    return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || null;
  }

  function storeToken(token, remember) {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
    if (remember) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      sessionStorage.setItem(TOKEN_KEY, token);
    }
  }

  function clearStoredToken() {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
  }

  function ghHeaders(token) {
    return {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json'
    };
  }

  async function verifyGitHubOwner(token) {
    const cleanToken = (token || '').trim();
    if (!cleanToken) throw new Error('Please enter your GitHub Personal Access Token.');

    const userRes = await fetch('https://api.github.com/user', {
      headers: ghHeaders(cleanToken)
    });
    if (!userRes.ok) {
      throw new Error('Invalid or expired GitHub token. Please check and try again.');
    }
    const user = await userRes.json();

    if (!user.login || user.login.toLowerCase() !== OWNER_LOGIN.toLowerCase()) {
      throw new Error(`Access denied. Signed in as @${user.login || 'unknown'}, but only @${OWNER_LOGIN} owns this website.`);
    }

    const repoRes = await fetch(API_BASE, {
      headers: ghHeaders(cleanToken)
    });
    if (!repoRes.ok) {
      throw new Error(`Token cannot access ${REPO_OWNER}/${REPO_NAME}. Make sure it includes this repository.`);
    }
    const repo = await repoRes.json();
    const canPush = Boolean(repo.permissions && (repo.permissions.push || repo.permissions.admin));
    if (!canPush) {
      throw new Error('Token needs Contents: Read and write permission on frames-memories.');
    }

    return user.login;
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function base64ToUtf8(b64) {
    const binary = atob(b64.replace(/\s/g, ''));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  async function ghGetFile(path, token) {
    const res = await fetch(`${API_BASE}/contents/${path}?ref=${REPO_BRANCH}`, {
      headers: ghHeaders(token),
      cache: 'no-store'
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Failed to read ${path} from GitHub`);
    }
    return res.json();
  }

  async function ghPutFile(path, base64Content, message, token, sha) {
    const body = {
      message,
      content: base64Content,
      branch: REPO_BRANCH
    };
    if (sha) body.sha = sha;
    const res = await fetch(`${API_BASE}/contents/${path}`, {
      method: 'PUT',
      headers: ghHeaders(token),
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Failed to save ${path} to GitHub`);
    }
    return res.json();
  }

  async function ghDeleteFile(path, message, token) {
    const existing = await ghGetFile(path, token);
    if (!existing || !existing.sha) return;
    const res = await fetch(`${API_BASE}/contents/${path}`, {
      method: 'DELETE',
      headers: ghHeaders(token),
      body: JSON.stringify({
        message,
        sha: existing.sha,
        branch: REPO_BRANCH
      })
    });
    if (!res.ok && res.status !== 404) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Failed to delete ${path}`);
    }
  }

  function formatPhotoEntry(p) {
    const esc = (s) => JSON.stringify(String(s ?? ''));
    return `  { id: ${esc(p.id)}, seq: ${Number(p.seq) || 1}, chapter: ${esc(p.chapter)}, src: ${esc(p.src)}, thumb: ${esc(p.thumb)}, title: ${esc(p.title)}, caption: ${esc(p.caption)}, bn: ${esc(p.bn || '')}, dims: ${esc(p.dims || '')} }`;
  }

  function appendPhotosToDataJs(sourceText, newRecords) {
    const closingIdx = sourceText.lastIndexOf('];');
    if (closingIdx === -1) {
      throw new Error('Could not locate end of ARCHIVE_PHOTOS in js/photos-data.js');
    }
    const before = sourceText.slice(0, closingIdx).trimEnd();
    const after = sourceText.slice(closingIdx);
    const needsComma = before.length > 0 && !before.endsWith(',') && !before.endsWith('[');
    const formatted = newRecords.map(formatPhotoEntry).join(',\n');
    return `${before}${needsComma ? ',' : ''}\n${formatted}\n${after}`;
  }

  function removePhotoFromDataJs(sourceText, photoId) {
    const lines = sourceText.split('\n');
    const idToken = JSON.stringify(photoId);
    const idTokenSingle = `'${photoId.replace(/'/g, "\\'")}'`;
    const filtered = lines.filter((line) => {
      return !(line.includes(`id: ${idToken}`) || line.includes(`id: ${idTokenSingle}`));
    });
    if (filtered.length === lines.length) {
      throw new Error(`Could not find photo ${photoId} in js/photos-data.js`);
    }
    // Ensure the last object line before closing "];" does not keep a trailing comma
    for (let i = filtered.length - 1; i >= 0; i--) {
      if (filtered[i].trim() === '];') {
        for (let j = i - 1; j >= 0; j--) {
          if (filtered[j].trim() && !filtered[j].trim().startsWith('//')) {
            filtered[j] = filtered[j].replace(/,\s*$/, '');
            break;
          }
        }
        break;
      }
    }
    return filtered.join('\n');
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

          const thMax = 680;
          const thScale = Math.min(1, thMax / Math.max(w, h));
          const thCanvas = document.createElement('canvas');
          thCanvas.width = Math.round(w * thScale);
          thCanvas.height = Math.round(h * thScale);
          const tctx = thCanvas.getContext('2d');
          tctx.drawImage(canvas, 0, 0, thCanvas.width, thCanvas.height);
          const thumbUrl = thCanvas.toDataURL('image/jpeg', 0.82);

          resolve({
            srcDataUrl: hdUrl,
            srcBase64: hdUrl.split(',')[1],
            thumbDataUrl: thumbUrl,
            thumbBase64: thumbUrl.split(',')[1],
            dims: `${w}×${h}`
          });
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
          <button type="button" class="chapter-card" data-chapter="${escapeHtml(ch.id)}">
            <img src="${escapeHtml(cover)}" alt="${escapeHtml(ch.name)}" loading="lazy" />
            <div class="chapter-card-overlay">
              <span class="chapter-num">${escapeHtml(ch.num)}</span>
              <span class="chapter-name">${escapeHtml(ch.name)}</span>
              <span class="chapter-count">${count} frame${count === 1 ? '' : 's'}</span>
            </div>
          </button>
        `;
      })
      .join('');

    highlightLetterS(el.chaptersStrip);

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
          }" data-chapter="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
      )
      .join('');

    highlightLetterS(el.filterPills);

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
    highlightLetterS(el.resultsCount);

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
          <article class="photo-card" data-idx="${idx}" data-id="${escapeHtml(p.id)}">
            <div class="photo-frame" role="button" tabindex="0" aria-label="Open ${escapeHtml(p.title)}">
              <span class="photo-seq-badge s-love-skip">${padSeq(p.displaySeq)}</span>
              <button type="button" class="photo-fav-btn ${isFav ? 'is-fav' : ''}" data-fav="${escapeHtml(p.id)}" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}" title="Favorite">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
              <img src="${escapeHtml(p.thumb)}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async" />
              <div class="photo-overlay">
                <p class="photo-overlay-chapter">${escapeHtml(ch.num)} · ${escapeHtml(ch.name)}</p>
                <h3 class="photo-overlay-title">${escapeHtml(p.title)}</h3>
              </div>
            </div>
            <div class="story-details">
              <span class="story-seq">Frame ${padSeq(p.displaySeq)} · ${escapeHtml(ch.name)}</span>
              <h3 class="story-title">${escapeHtml(p.title)}</h3>
              <p class="story-caption">${escapeHtml(p.caption || '')}</p>
              ${p.bn ? `<p class="story-bn">${escapeHtml(p.bn)}</p>` : ''}
              <div class="story-meta">
                <span class="meta-tag s-love-skip">HD ${escapeHtml(p.dims || '')}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    highlightLetterS(el.galleryContainer);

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

    document.querySelectorAll(`.photo-fav-btn[data-fav="${CSS.escape(id)}"]`).forEach((b) => {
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
    el.lbDeleteBtn.hidden = !state.isOwner;

    highlightLetterS(el.lightbox.querySelector('.lightbox-caption'));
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
      if (!state.isOwner || !state.ownerToken) {
        showToast('Owner sign-in required.');
        return;
      }
      const item = state.filtered[state.lightboxIndex];
      if (!item) return;
      if (!confirm(`Permanently delete "${item.title}" from your live GitHub website?`)) return;

      el.lbDeleteBtn.disabled = true;
      showToast('Deleting photo from GitHub...');
      try {
        const dataFile = await ghGetFile('js/photos-data.js', state.ownerToken);
        if (!dataFile) throw new Error('Could not load js/photos-data.js');
        const currentText = base64ToUtf8(dataFile.content);
        const updatedText = removePhotoFromDataJs(currentText, item.id);
        await ghPutFile(
          'js/photos-data.js',
          utf8ToBase64(updatedText),
          `Owner delete: remove photo ${item.id} (${item.title})`,
          state.ownerToken,
          dataFile.sha
        );

        if (item.src && !item.src.startsWith('data:')) {
          await ghDeleteFile(item.src, `Delete ${item.src}`, state.ownerToken).catch(() => {});
        }
        if (item.thumb && !item.thumb.startsWith('data:')) {
          await ghDeleteFile(item.thumb, `Delete ${item.thumb}`, state.ownerToken).catch(() => {});
        }

        state.photos = state.photos.filter((p) => p.id !== item.id);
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
        showToast('Deleted from GitHub! Live site updates in ~30–60s.');
      } catch (err) {
        showToast(`Delete failed: ${err.message}`);
      } finally {
        el.lbDeleteBtn.disabled = false;
      }
    });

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

  // ---- Owner Auth Modal & Mode ----
  function setOwnerMode(enabled, token = null, notify = true) {
    state.isOwner = enabled;
    state.ownerToken = enabled ? token : null;

    document.querySelectorAll('.owner-only').forEach((node) => {
      node.hidden = !enabled;
    });
    if (el.ownerModeBtn) {
      el.ownerModeBtn.classList.toggle('is-active', enabled);
      el.ownerModeBtn.title = enabled
        ? `Owner verified (@${OWNER_LOGIN}) — click to manage`
        : `Owner Sign In (@${OWNER_LOGIN} only)`;
    }
    if (!el.lightbox.hidden) {
      el.lbDeleteBtn.hidden = !enabled;
    }
    if (notify) {
      showToast(enabled ? `Welcome back, @${OWNER_LOGIN}! Owner mode active.` : 'Signed out — public view-only mode.');
    }
  }

  function openOwnerAuthModal() {
    el.ownerAuthError.hidden = true;
    el.ownerAuthError.textContent = '';
    el.ownerTokenInput.value = '';
    el.ownerAuthModal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => el.ownerTokenInput.focus(), 60);
  }

  function closeOwnerAuthModal() {
    el.ownerAuthModal.hidden = true;
    document.body.style.overflow = '';
  }

  function initOwnerAuth() {
    el.ownerModeBtn?.addEventListener('click', () => {
      if (state.isOwner) {
        openUploadModal();
      } else {
        openOwnerAuthModal();
      }
    });

    el.ownerSignOutBtn?.addEventListener('click', () => {
      clearStoredToken();
      setOwnerMode(false, null, true);
    });

    [el.closeOwnerAuthModal, el.cancelOwnerAuthBtn, el.ownerAuthBackdrop].forEach((node) => {
      node?.addEventListener('click', closeOwnerAuthModal);
    });

    el.ownerAuthForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const token = el.ownerTokenInput.value.trim();
      const remember = el.rememberOwnerCheck.checked;
      el.ownerAuthError.hidden = true;
      el.verifyOwnerBtn.disabled = true;
      el.verifyOwnerBtn.textContent = 'Verifying with GitHub...';

      try {
        await verifyGitHubOwner(token);
        storeToken(token, remember);
        setOwnerMode(true, token, true);
        closeOwnerAuthModal();
      } catch (err) {
        el.ownerAuthError.textContent = err.message || 'Verification failed.';
        el.ownerAuthError.hidden = false;
      } finally {
        el.verifyOwnerBtn.disabled = false;
        el.verifyOwnerBtn.textContent = 'Verify & Unlock';
      }
    });

    // Silently re-verify saved token if present on this device
    const savedToken = loadStoredToken();
    if (savedToken) {
      verifyGitHubOwner(savedToken)
        .then(() => setOwnerMode(true, savedToken, false))
        .catch(() => {
          clearStoredToken();
          setOwnerMode(false, null, false);
        });
    }
  }

  // ---- Upload Studio Modal (Verified Owner -> Live GitHub Commit) ----
  function openUploadModal() {
    if (!state.isOwner || !state.ownerToken) {
      openOwnerAuthModal();
      return;
    }
    el.uploadProgressText.hidden = true;
    el.uploadProgressText.textContent = '';
    el.uploadModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeUploadModal() {
    el.uploadModal.hidden = true;
    document.body.style.overflow = '';
    state.pendingFiles.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    state.pendingFiles = [];
    el.photoFileInput.value = '';
    el.uploadTitle.value = '';
    el.uploadCaption.value = '';
    el.uploadProgressText.hidden = true;
    el.saveUploadBtn.textContent = 'Publish to Live Gallery';
    renderUploadPreviews();
  }

  function renderUploadPreviews() {
    if (!state.pendingFiles.length) {
      el.uploadPreviewList.hidden = true;
      el.uploadPreviewList.innerHTML = '';
      el.saveUploadBtn.disabled = true;
      el.saveUploadBtn.textContent = 'Publish to Live Gallery';
      return;
    }

    el.uploadPreviewList.hidden = false;
    el.saveUploadBtn.disabled = false;
    el.saveUploadBtn.textContent = `Publish ${state.pendingFiles.length} Photo${state.pendingFiles.length > 1 ? 's' : ''} Live`;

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
      if (!state.isOwner || !state.ownerToken) {
        openOwnerAuthModal();
        return;
      }
      if (!state.pendingFiles.length) return;

      el.saveUploadBtn.disabled = true;
      el.uploadProgressText.hidden = false;
      el.saveUploadBtn.textContent = 'Publishing...';

      const chapter = el.uploadChapter.value;
      const customTitle = el.uploadTitle.value.trim();
      const customCaption = el.uploadCaption.value.trim();
      const autoEnhance = el.autoEnhanceCheck.checked;
      const newRecords = [];
      const localPreviewMap = {};

      try {
        for (let i = 0; i < state.pendingFiles.length; i++) {
          const { file } = state.pendingFiles[i];
          el.uploadProgressText.textContent = `Enhancing & uploading ${i + 1} of ${state.pendingFiles.length} to GitHub...`;

          const processed = await processUploadedImage(file, autoEnhance);
          const slug = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          const id = `u_${slug}`;
          const srcPath = `assets/photos/photo_${slug}.jpg`;
          const thumbPath = `assets/thumbs/photo_${slug}.jpg`;
          const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
          const title = customTitle
            ? (state.pendingFiles.length > 1 ? `${customTitle} (${i + 1})` : customTitle)
            : (cleanName || 'New Moment');

          await ghPutFile(srcPath, processed.srcBase64, `Add HD photo: ${title}`, state.ownerToken);
          await ghPutFile(thumbPath, processed.thumbBase64, `Add thumbnail: ${title}`, state.ownerToken);

          const record = {
            id,
            seq: state.photos.length + newRecords.length + 1,
            chapter,
            src: srcPath,
            thumb: thumbPath,
            dims: processed.dims,
            title,
            caption: customCaption || 'Added to the archive with love for S.',
            bn: ''
          };
          newRecords.push(record);
          localPreviewMap[id] = { src: processed.srcDataUrl, thumb: processed.thumbDataUrl };
        }

        el.uploadProgressText.textContent = 'Updating archive index (js/photos-data.js)...';
        const dataFile = await ghGetFile('js/photos-data.js', state.ownerToken);
        if (!dataFile) throw new Error('Could not read js/photos-data.js from GitHub.');
        const currentText = base64ToUtf8(dataFile.content);
        const updatedText = appendPhotosToDataJs(currentText, newRecords);
        await ghPutFile(
          'js/photos-data.js',
          utf8ToBase64(updatedText),
          `Publish ${newRecords.length} new photo${newRecords.length > 1 ? 's' : ''} to archive`,
          state.ownerToken,
          dataFile.sha
        );

        // Immediately display using local enhanced data URLs while GitHub Pages deploys
        newRecords.forEach((rec) => {
          state.photos.push({
            ...rec,
            src: localPreviewMap[rec.id].src,
            thumb: localPreviewMap[rec.id].thumb
          });
        });

        closeUploadModal();
        state.activeChapter = chapter;
        renderChaptersStrip();
        renderFilterPills();
        renderGallery();
        $('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast(`Published ${newRecords.length} HD photo${newRecords.length > 1 ? 's' : ''} live! (~30–60s to sync)`);
      } catch (err) {
        console.error('Publish error:', err);
        el.uploadProgressText.textContent = `Error: ${err.message}`;
        el.saveUploadBtn.disabled = false;
        el.saveUploadBtn.textContent = 'Retry Publish';
      }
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
        showToast('Gallery link copied! Share it with love ♥');
      } catch (_) {
        prompt('Copy this gallery link:', shareUrl);
      }
    });
  }

  // ---- Background Music (Invisible Continuous Loop: suniya.mp3) ----
  function initBackgroundMusic() {
    const audio = $('bgAudio');
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.65;

    const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

    function removeUnlockListeners() {
      unlockEvents.forEach((evt) => document.removeEventListener(evt, handleUnlock, true));
    }

    async function tryPlay() {
      try {
        await audio.play();
        removeUnlockListeners();
      } catch (_) {
        // Browser blocked unmuted autoplay; will unlock automatically on first interaction
      }
    }

    function handleUnlock() {
      tryPlay();
    }

    unlockEvents.forEach((evt) => document.addEventListener(evt, handleUnlock, { passive: true, capture: true }));

    // Guarantee continuous loop playback
    audio.addEventListener('ended', () => {
      audio.currentTime = 0;
      tryPlay();
    });

    tryPlay();
  }

  // ---- Init ----
  function init() {
    initTheme();
    initHeaderScroll();
    initHeroCarousel();
    initLoveForS();
    initLightbox();
    initOwnerAuth();
    initUploadStudio();
    initControls();
    initBackgroundMusic();
    renderChaptersStrip();
    renderFilterPills();
    renderGallery();
    highlightLetterS(document.body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
