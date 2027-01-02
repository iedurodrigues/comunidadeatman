const FRATERNIDADE_JSON_URL = 'Resources/codJson/piramSite/fraternidade.json';

let ultimaCorAplicada = '';
let isProgrammaticScroll = false;
let programmaticScrollToken = 0;
let openModalTimer = null;
let appFraternidadeInitialized = false;

const SLIDE_WINDOW_RADIUS = 1;

function lerPreferenciaAmbiente() {
  try {
    const salvo = localStorage.getItem('atman_ambient_enabled');
    if (salvo !== null) return salvo === 'true';
  } catch (erro) {
    console.warn('Não foi possível ler preferência de efeitos:', erro);
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function salvarPreferenciaAmbiente(ativo) {
  try {
    localStorage.setItem('atman_ambient_enabled', String(ativo));
  } catch (erro) {
    console.warn('Não foi possível salvar preferência de efeitos:', erro);
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function atualizarCorNavegador(corHex) {
  if (!corHex || ultimaCorAplicada === corHex) return;
  ultimaCorAplicada = corHex;
  document.documentElement.style.backgroundColor = corHex;
  if (document.body) {
    document.body.style.backgroundColor = corHex;
  }

  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', corHex);
}

let PYRAMID_LEVELS = [];

async function carregarDadosPiramide(urlJson) {
  const resposta = await fetch(urlJson);
  if (!resposta.ok) {
    throw new Error(`Erro ao carregar ${urlJson}: HTTP ${resposta.status}`);
  }
  return resposta.json();
}

function renderErroCarregamentoFraternidade(erro) {
  const verticalContainer = document.getElementById('pyramid-vertical');
  if (!verticalContainer) return;

  const detalhe = escapeHtml(erro && erro.message ? erro.message : 'Erro desconhecido');
  verticalContainer.innerHTML = `
    <div class="min-h-[60vh] flex items-center justify-center px-4">
      <div class="max-w-md w-full rounded-3xl border p-6 text-center space-y-3" style="border-color: var(--surface-border); background: var(--surface-glass);">
        <h1 class="font-display text-lg font-bold">Não foi possível carregar os dados da pirâmide</h1>
        <p class="text-sm opacity-85">Verifique sua conexão, se o arquivo <code>fraternidade.json</code> existe em <code>${escapeHtml(FRATERNIDADE_JSON_URL)}</code> e se a página está sendo servida por HTTP.</p>
        <p class="text-xs opacity-65 break-words">${detalhe}</p>
        <button type="button" onclick="window.location.reload()" class="mt-2 px-4 py-2 rounded-full border text-sm font-semibold cursor-pointer">
          Recarregar página
        </button>
      </div>
    </div>
  `;
}

function createSacredSVG(type) {
  const commonWrapperStart = `<svg class="sacred-symbol-svg" viewBox="0 0 200 200" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">`;
  const commonWrapperEnd = `</svg>`;

  const shapes = {
    'chama-trina': `
      <circle cx="100" cy="100" r="82" stroke-width="1" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.65"/>
      <circle cx="100" cy="100" r="64" stroke-width="1.3" opacity="0.7"/>
      <g class="svg-pulse">
        <path d="M100 34 C118 68, 126 98, 100 132 C74 98, 82 68, 100 34 Z" stroke-width="2" stroke-linejoin="round"/>
        <path d="M74 68 C88 92, 92 114, 80 140 C60 116, 60 92, 74 68 Z" stroke-width="1.7" opacity="0.85"/>
        <path d="M126 68 C140 92, 140 116, 120 140 C108 114, 112 92, 126 68 Z" stroke-width="1.7" opacity="0.85"/>
        <line x1="68" y1="150" x2="132" y2="150" stroke-width="2" stroke-linecap="round"/>
      </g>
    `,
    'raio-azul': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="68" stroke-width="0.9" stroke-dasharray="2 6" class="svg-orbit-ccw" opacity="0.45"/>
      <g class="svg-pulse">
        <polygon points="100,30 160,134 40,134" stroke-width="1.35" stroke-linejoin="round" opacity="0.58"/>
        <polygon points="100,170 160,66 40,66" stroke-width="1.35" stroke-linejoin="round" opacity="0.58"/>
        <polygon points="100,36 107,120 100,128 93,120" stroke-width="2" stroke-linejoin="round"/>
        <line x1="100" y1="42" x2="100" y2="122" stroke-width="1.1" opacity="0.7"/>
        <path d="M68 124 Q100 132 132 124" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="68" cy="124" r="2.5" fill="currentColor"/>
        <circle cx="132" cy="124" r="2.5" fill="currentColor"/>
        <line x1="100" y1="128" x2="100" y2="156" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="100,156 106,163 100,170 94,163" stroke-width="1.4" fill="currentColor" opacity="0.9"/>
      </g>
    `,
    'raio-dourado': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="4 5" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="64" stroke-width="0.9" opacity="0.4"/>
      <g class="svg-pulse">
        <path d="M100 32 C112 58, 112 72, 100 84 C88 72, 88 58, 100 32 Z" stroke-width="1.5" opacity="0.8"/>
        <path d="M100 168 C112 142, 112 128, 100 116 C88 128, 88 142, 100 168 Z" stroke-width="1.5" opacity="0.8"/>
        <path d="M32 100 C58 88, 72 88, 84 100 C72 112, 58 112, 32 100 Z" stroke-width="1.5" opacity="0.8"/>
        <path d="M168 100 C142 88, 128 88, 116 100 C128 112, 142 112, 168 100 Z" stroke-width="1.5" opacity="0.8"/>
        <path d="M52 52 L74 74 M148 52 L126 74 M52 148 L74 126 M148 148 L126 126" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
        <circle cx="100" cy="100" r="26" stroke-width="2"/>
        <circle cx="100" cy="100" r="14" stroke-width="1.3" opacity="0.7"/>
        <circle cx="100" cy="100" r="5" fill="currentColor"/>
      </g>
    `,
    'raio-rosa': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="66" stroke-width="0.9" stroke-dasharray="5 5" class="svg-orbit-ccw" opacity="0.45"/>
      <g class="svg-pulse">
        <polygon points="100,40 152,130 48,130" stroke-width="1.6" stroke-linejoin="round" opacity="0.7"/>
        <polygon points="100,160 152,70 48,70" stroke-width="1.6" stroke-linejoin="round" opacity="0.7"/>
        <circle cx="100" cy="100" r="22" stroke-width="1.9"/>
        <path d="M100 78 C114 88, 114 112, 100 122 C86 112, 86 88, 100 78 Z" stroke-width="1.4" opacity="0.85"/>
        <path d="M78 100 C88 86, 112 86, 122 100 C112 114, 88 114, 78 100 Z" stroke-width="1.4" opacity="0.85"/>
        <circle cx="100" cy="100" r="4.5" fill="currentColor"/>
      </g>
    `,
    'raio-branco': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="66" stroke-width="0.9" stroke-dasharray="2 6" class="svg-orbit-ccw" opacity="0.45"/>
      <g class="svg-pulse">
        <g transform="translate(100 100) scale(0.80) translate(-100 -100)">
          <polygon points="100,32 162,146 38,146" stroke-width="2.1" stroke-linejoin="round"/>
          <polygon points="100,56 140,132 60,132" stroke-width="1.2" stroke-linejoin="round" opacity="0.55"/>
          <line x1="100" y1="32" x2="100" y2="146" stroke-width="1.3" opacity="0.65"/>
          <circle cx="100" cy="108" r="14" stroke-width="1.8"/>
          <circle cx="100" cy="108" r="4" fill="currentColor"/>
        </g>
      </g>
    `,
    'raio-verde': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="4 5" class="svg-orbit-cw" opacity="0.6"/>
      <g class="svg-pulse">
        <path d="M98 62 C78 48, 52 50, 40 60 C56 64, 72 68, 94 74" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M102 62 C122 48, 148 50, 160 60 C144 64, 128 68, 106 74" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="100" y1="46" x2="100" y2="164" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="100" cy="44" r="5" stroke-width="1.6"/>
        <path d="M100 68 C130 78, 70 96, 100 110 C130 124, 70 142, 100 154" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M100 68 C70 78, 130 96, 100 110 C70 124, 130 142, 100 154" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
        <circle cx="100" cy="110" r="3" fill="currentColor"/>
      </g>
    `,
    'raio-rubi': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="5 5" class="svg-orbit-cw" opacity="0.6"/>
      <g class="svg-pulse">
        <path d="M74 48 Q100 32 126 48" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
        <path d="M100 44 C112 60, 114 70, 100 80 C86 70, 88 60, 100 44 Z" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M64 76 H136 L124 114 C118 128, 82 128, 76 114 Z" stroke-width="2" stroke-linejoin="round"/>
        <line x1="100" y1="124" x2="100" y2="156" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M72 158 H128 L118 149 H82 Z" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="100" cy="102" r="4" fill="currentColor" opacity="0.9"/>
      </g>
    `,
    'raio-violeta': `
      <circle cx="100" cy="100" r="82" stroke-width="1.1" stroke-dasharray="8 4" class="svg-orbit-cw" opacity="0.65"/>
      <circle cx="100" cy="100" r="66" stroke-width="0.9" stroke-dasharray="2 6" class="svg-orbit-ccw" opacity="0.48"/>
      <g class="svg-pulse">
        <polygon points="100,100 80,38 100,46 120,38" stroke-width="1.9" stroke-linejoin="round"/>
        <polygon points="100,100 80,162 100,154 120,162" stroke-width="1.9" stroke-linejoin="round"/>
        <polygon points="100,100 38,80 46,100 38,120" stroke-width="1.9" stroke-linejoin="round"/>
        <polygon points="100,100 162,80 154,100 162,120" stroke-width="1.9" stroke-linejoin="round"/>
        <circle cx="100" cy="100" r="14" stroke-width="1.7"/>
        <circle cx="100" cy="100" r="5" fill="currentColor"/>
      </g>
    `,
    'sanat-kumara': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.62"/>
      <circle cx="100" cy="100" r="46" stroke-width="1.6" opacity="0.8"/>
      <g class="svg-pulse">
        <polygon points="100,32 118,82 168,100 118,118 100,168 82,118 32,100 82,82" stroke-width="1.9" stroke-linejoin="round"/>
        <circle cx="100" cy="100" r="10" fill="currentColor"/>
      </g>
    `,
    'carma': `
      <circle cx="100" cy="100" r="82" stroke-width="1.2" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="64" stroke-width="0.9" stroke-dasharray="2 6" class="svg-orbit-ccw" opacity="0.5"/>
      <g class="svg-pulse">
        <line x1="100" y1="36" x2="100" y2="154" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="100" cy="40" r="5" stroke-width="1.6"/>
        <path d="M72 154 H128 L118 144 H82 Z" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M44 74 Q72 64 100 72 Q128 64 156 74" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="100" cy="72" r="7" stroke-width="1.8"/>
        <circle cx="100" cy="72" r="2.5" fill="currentColor"/>
        <path d="M44 74 L30 112 M44 74 L58 112" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
        <path d="M26 112 Q44 126 62 112 Z" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M156 74 L142 112 M156 74 L170 112" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
        <path d="M138 112 Q156 126 174 112 Z" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
    `,
    'alerta': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.45"/>
      <g class="svg-pulse">
        <polygon points="100,56 142,130 58,130" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="100" y1="80" x2="100" y2="106" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="100" cy="118" r="3" fill="currentColor"/>
      </g>
    `
  };

  return commonWrapperStart + (shapes[type] || shapes['chama-trina']) + commonWrapperEnd;
}

const state = {
  activeLevelIndex: 0,
  activeEntityIndexByLevel: [],
  currentEntity: null,
  lastAppliedEntityId: null,
  ambientEnabled: lerPreferenciaAmbiente(),
  narrationState: 'parado',
  bgCleanupTimer: null
};

let pendingSearchTerm = '';

const verticalContainer = document.getElementById('pyramid-vertical');
const bgLayerA = document.getElementById('bg-layer-a');
const bgLayerB = document.getElementById('bg-layer-b');
let activeBgSlot = 'a';
const minimapEl = document.getElementById('pyramid-minimap');
const minimapLevelNameEl = document.getElementById('minimap-level-name');
const minimapPositionEl = document.getElementById('minimap-position');

let pyramidWrapperEl = null;
const trackRefs = [];
const slideRefs = []; // [levelIdx][entityIdx] -> article
const slideMountedState = []; // [levelIdx][entityIdx] -> boolean
const minimapDotRefs = []; // [levelIdx][entityIdx] -> button
let currentActiveSlideEl = null;
let resizeRafId = null;

function isAnyOverlayOpen() {
  return (
    !detailModal.classList.contains('hidden') ||
    !searchOverlay.classList.contains('hidden')
  );
}

function syncOverlayLockState() {
  document.body.classList.toggle('is-overlay-open', isAnyOverlayOpen());
}

function buildEntityCardHTML(level, entity) {
  const safeLevelTitle = escapeHtml(level.shortTitle);
  const safeTrono = escapeHtml(entity.trono);
  const safeName = escapeHtml(entity.name);
  const safeGreeting = escapeHtml(entity.greeting);
  const safeId = escapeHtml(entity.id);

  return `
    <div class="entity-card">
      <div class="w-full flex items-center justify-center mb-1">
        <span class="card-badge-pill opacity-90 truncate max-w-full">
          ${safeLevelTitle} • ${safeTrono}
        </span>
      </div>

      <h1 class="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight mt-1 mb-1">
        ${safeName}
      </h1>

      <div class="my-1 sm:my-2 flex items-center justify-center">
        ${createSacredSVG(entity.svgType)}
      </div>

      <div class="mt-1 mb-4 flex flex-col items-center px-2">
        <p class="text-sm sm:text-[15px] italic opacity-90 leading-relaxed">
          “${safeGreeting}”
        </p>
      </div>

      <button
        type="button"
        data-read-entity="${safeId}"
        class="card-read-btn w-full sm:w-auto cursor-pointer active:scale-[0.98] shrink-0"
      >
        leia sobre <span class="underline underline-offset-4 font-semibold">${safeName}</span> aqui
      </button>
    </div>
  `;
}

function buildSlidePlaceholderHTML(level, entity) {
  const safeName = escapeHtml(entity.name);
  const safeTrono = escapeHtml(entity.trono);
  return `
    <div class="entity-card entity-card--placeholder" aria-hidden="true">
      <span class="card-badge-pill opacity-70 truncate max-w-full">${escapeHtml(level.shortTitle)} • ${safeTrono}</span>
      <div class="font-display text-xl font-bold opacity-80 mt-2">${safeName}</div>
    </div>
  `;
}

function mountSlide(levelIdx, entityIdx) {
  const slide = slideRefs[levelIdx]?.[entityIdx];
  if (!slide || slideMountedState[levelIdx]?.[entityIdx]) return;
  const level = PYRAMID_LEVELS[levelIdx];
  const entity = level?.entities?.[entityIdx];
  if (!level || !entity) return;

  slide.innerHTML = buildEntityCardHTML(level, entity);
  slide.classList.remove('is-unmounted');
  slideMountedState[levelIdx][entityIdx] = true;
}

function unmountSlide(levelIdx, entityIdx) {
  const slide = slideRefs[levelIdx]?.[entityIdx];
  if (!slide || !slideMountedState[levelIdx]?.[entityIdx]) return;
  if (slide === currentActiveSlideEl) return;
  const level = PYRAMID_LEVELS[levelIdx];
  const entity = level?.entities?.[entityIdx];
  if (!level || !entity) return;

  slide.classList.remove('is-active');
  slide.classList.add('is-unmounted');
  slide.innerHTML = buildSlidePlaceholderHTML(level, entity);
  slideMountedState[levelIdx][entityIdx] = false;
}

function syncSlideWindow(activeLevelIdx, activeEntityIdx) {
  for (let lIdx = 0; lIdx < PYRAMID_LEVELS.length; lIdx++) {
    const level = PYRAMID_LEVELS[lIdx];
    const levelDist = Math.abs(lIdx - activeLevelIdx);
    const savedEntityIdx = state.activeEntityIndexByLevel[lIdx] || 0;

    for (let eIdx = 0; eIdx < level.entities.length; eIdx++) {
      let shouldMount = false;

      if (levelDist === 0) {
        shouldMount = Math.abs(eIdx - activeEntityIdx) <= SLIDE_WINDOW_RADIUS;
      } else if (levelDist === 1) {
        shouldMount = Math.abs(eIdx - savedEntityIdx) <= 1;
      }

      if (shouldMount) {
        mountSlide(lIdx, eIdx);
      } else {
        unmountSlide(lIdx, eIdx);
      }
    }
  }
}

function renderPyramid() {
  verticalContainer.innerHTML = '';
  trackRefs.length = 0;
  slideRefs.length = 0;
  slideMountedState.length = 0;

  const wrapper = document.createElement('div');
  wrapper.id = 'pyramid-levels-wrapper';
  pyramidWrapperEl = wrapper;

  PYRAMID_LEVELS.forEach((level, levelIdx) => {
    const section = document.createElement('section');
    section.className = 'pyramid-level';
    section.dataset.levelIndex = String(levelIdx);
    section.setAttribute('aria-label', level.fullTitle);

    const track = document.createElement('div');
    track.className = 'level-track';
    track.dataset.levelIndex = String(levelIdx);
    trackRefs[levelIdx] = track;
    slideRefs[levelIdx] = [];
    slideMountedState[levelIdx] = [];

    level.entities.forEach((entity, entityIdx) => {
      const slide = document.createElement('article');
      slide.className = 'entity-slide is-unmounted';
      slide.dataset.levelIndex = String(levelIdx);
      slide.dataset.entityIndex = String(entityIdx);
      slide.dataset.entityId = entity.id;
      slide.innerHTML = buildSlidePlaceholderHTML(level, entity);

      slideRefs[levelIdx][entityIdx] = slide;
      slideMountedState[levelIdx][entityIdx] = false;
      track.appendChild(slide);
    });

    section.appendChild(track);
    wrapper.appendChild(section);
  });

  verticalContainer.appendChild(wrapper);
  syncSlideWindow(0, 0);
}

function setupObservers() {
  if (!verticalContainer) return;

  let touchStartY = 0;
  let touchStartX = 0;
  let touchTracking = false;
  let touchStartTime = 0;

  const resetTouchState = () => {
    touchTracking = false;
    touchStartX = 0;
    touchStartY = 0;
    touchStartTime = 0;
  };

  verticalContainer.addEventListener('touchstart', (e) => {
    resetTouchState();
    if (isAnyOverlayOpen()) return;
    if (e.touches.length !== 1) return;
    if (e.target.closest('button, a, input, textarea, select')) return;

    const card = e.target.closest('.entity-card');
    if (card && card.scrollHeight > card.clientHeight + 2) return;

    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
    touchStartTime = Date.now();
    touchTracking = true;
  }, { passive: true });

  verticalContainer.addEventListener('touchcancel', resetTouchState, { passive: true });

  verticalContainer.addEventListener('touchend', (e) => {
    if (!touchTracking) return;

    const elapsed = Date.now() - touchStartTime;
    const startY = touchStartY;
    const startX = touchStartX;
    resetTouchState();

    if (isAnyOverlayOpen()) return;
    if (e.changedTouches.length !== 1) return;
    if (elapsed > 1000) return;

    const deltaY = startY - e.changedTouches[0].clientY;
    const deltaX = startX - e.changedTouches[0].clientX;

    if (Math.abs(deltaY) > 55 && Math.abs(deltaY) > Math.abs(deltaX) * 1.35) {
      if (deltaY > 0 && state.activeLevelIndex < PYRAMID_LEVELS.length - 1) {
        const nextLevel = state.activeLevelIndex + 1;
        navigateTo(nextLevel, state.activeEntityIndexByLevel[nextLevel] || 0);
      } else if (deltaY < 0 && state.activeLevelIndex > 0) {
        const prevLevel = state.activeLevelIndex - 1;
        navigateTo(prevLevel, state.activeEntityIndexByLevel[prevLevel] || 0);
      }
    }
  }, { passive: true });

  trackRefs.forEach((track, levelIdx) => {
    if (!track) return;
    let scrollRafId = null;

    track.addEventListener(
      'scroll',
      () => {
        if (isAnyOverlayOpen()) {
          const lockedIdx = state.activeEntityIndexByLevel[levelIdx] || 0;
          const lockedSlide = slideRefs[levelIdx]?.[lockedIdx];
          if (lockedSlide && track.scrollLeft !== lockedSlide.offsetLeft) {
            track.scrollLeft = lockedSlide.offsetLeft;
          }
          return;
        }

        if (isProgrammaticScroll || scrollRafId !== null) return;

        scrollRafId = window.requestAnimationFrame(() => {
          scrollRafId = null;
          if (isProgrammaticScroll || isAnyOverlayOpen()) return;

          const slideWidth = track.clientWidth || window.innerWidth;
          if (slideWidth <= 0) return;

          const maxIdx = PYRAMID_LEVELS[levelIdx].entities.length - 1;
          const newEntityIdx = Math.min(
            maxIdx,
            Math.max(0, Math.round(track.scrollLeft / slideWidth))
          );

          if (state.activeEntityIndexByLevel[levelIdx] !== newEntityIdx) {
            state.activeEntityIndexByLevel[levelIdx] = newEntityIdx;
            if (state.activeLevelIndex === levelIdx) {
              applyActiveEntity(levelIdx, newEntityIdx);
            } else {
              syncSlideWindow(state.activeLevelIndex, state.activeEntityIndexByLevel[state.activeLevelIndex] || 0);
              updateMinimapState();
            }
          }
        });
      },
      { passive: true }
    );
  });
}

function navigateTo(levelIdx, entityIdx, openModalAfter = false) {
  if (!PYRAMID_LEVELS.length) return;

  const clampedLevel = Math.min(PYRAMID_LEVELS.length - 1, Math.max(0, levelIdx));
  const maxEntity = PYRAMID_LEVELS[clampedLevel].entities.length - 1;
  const clampedEntity = Math.min(maxEntity, Math.max(0, entityIdx));

  if (openModalTimer) {
    clearTimeout(openModalTimer);
    openModalTimer = null;
  }

  mountSlide(clampedLevel, clampedEntity);

  if (pyramidWrapperEl) {
    pyramidWrapperEl.style.transform = `translate3d(0, -${clampedLevel * 100}%, 0)`;
  }

  const track = trackRefs[clampedLevel];
  const targetSlide = slideRefs[clampedLevel]?.[clampedEntity];

  if (track && targetSlide) {
    clearTimeout(track._snapTimer);
    const currentIdx = state.activeEntityIndexByLevel[clampedLevel] || 0;
    const distance = Math.abs(clampedEntity - currentIdx);

    if (distance > 0 || track.scrollLeft !== targetSlide.offsetLeft) {
      const shouldJump = openModalAfter || distance > 2;
      const myToken = ++programmaticScrollToken;

      isProgrammaticScroll = true;
      track.style.scrollSnapType = 'none';

      if (shouldJump) {
        track.style.scrollBehavior = 'auto';
        track.scrollLeft = targetSlide.offsetLeft;
        requestAnimationFrame(() => {
          if (myToken !== programmaticScrollToken) return;
          track.scrollLeft = targetSlide.offsetLeft;
          track.style.scrollBehavior = '';
          track.style.scrollSnapType = '';
          isProgrammaticScroll = false;
        });
      } else {
        track.scrollTo({
          left: targetSlide.offsetLeft,
          behavior: 'smooth'
        });
        track._snapTimer = setTimeout(() => {
          if (myToken !== programmaticScrollToken) return;
          track.style.scrollSnapType = '';
          isProgrammaticScroll = false;
        }, 450);
      }
    } else {
      track.style.scrollSnapType = '';
      isProgrammaticScroll = false;
    }
  }

  applyActiveEntity(clampedLevel, clampedEntity);

  if (openModalAfter) {
    const entity = PYRAMID_LEVELS[clampedLevel].entities[clampedEntity];
    openModalTimer = setTimeout(() => {
      openModalTimer = null;
      openEntityModal(entity);
    }, 120);
  }
}

function applyActiveEntity(levelIdx, entityIdx) {
  const level = PYRAMID_LEVELS[levelIdx];
  const entity = level?.entities?.[entityIdx];
  if (!level || !entity) return;

  state.activeLevelIndex = levelIdx;
  state.activeEntityIndexByLevel[levelIdx] = entityIdx;
  state.currentEntity = entity;

  document.documentElement.style.setProperty('--bg-color', entity.bgColor);
  atualizarCorNavegador(entity.bgColor);

  if (state.lastAppliedEntityId !== entity.id) {
    if (bgLayerA && bgLayerB) {
      if (state.lastAppliedEntityId === null) {
        bgLayerA.style.background = entity.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerA.style.zIndex = '1';
        bgLayerA.classList.add('is-visible');
        bgLayerB.style.opacity = '0';
        bgLayerB.style.zIndex = '0';
        bgLayerB.classList.remove('is-visible');
        activeBgSlot = 'a';
      } else {
        const incoming = activeBgSlot === 'a' ? bgLayerB : bgLayerA;
        const outgoing = activeBgSlot === 'a' ? bgLayerA : bgLayerB;
        incoming.style.transition = 'none';
        incoming.style.opacity = '0';
        incoming.style.zIndex = '1';
        outgoing.style.zIndex = '0';
        incoming.style.background = entity.bgGradient;
        void incoming.offsetWidth;
        incoming.style.transition = '';
        incoming.style.opacity = '1';
        incoming.classList.add('is-visible');
        clearTimeout(state.bgCleanupTimer);
        state.bgCleanupTimer = setTimeout(() => {
          outgoing.classList.remove('is-visible');
          outgoing.style.opacity = '0';
        }, 680);

        activeBgSlot = activeBgSlot === 'a' ? 'b' : 'a';
      }
    }
    state.lastAppliedEntityId = entity.id;
  }

  const nextSlide = slideRefs[levelIdx]?.[entityIdx] || null;
  if (currentActiveSlideEl && currentActiveSlideEl !== nextSlide) {
    currentActiveSlideEl.classList.remove('is-active');
  }
  if (nextSlide) {
    mountSlide(levelIdx, entityIdx);
    nextSlide.classList.add('is-active');
    currentActiveSlideEl = nextSlide;
  }

  syncSlideWindow(levelIdx, entityIdx);
  updateMinimapState();
}

function buildMinimap() {
  if (!minimapEl || !PYRAMID_LEVELS.length) return;

  minimapEl.innerHTML = '';
  minimapDotRefs.length = 0;

  PYRAMID_LEVELS.forEach((level, lIdx) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-center gap-1';
    minimapDotRefs[lIdx] = [];

    level.entities.forEach((entity, eIdx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.draggable = false;
      dot.title = `${level.shortTitle}: ${entity.name}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `${level.shortTitle}: ${entity.name}`);
      dot.style.backgroundColor = 'currentColor';
      dot.addEventListener('dragstart', (e) => e.preventDefault());
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigateTo(lIdx, eIdx);
      });

      minimapDotRefs[lIdx][eIdx] = dot;
      row.appendChild(dot);
    });

    minimapEl.appendChild(row);
  });
}

function updateMinimapState() {
  if (!minimapEl || !PYRAMID_LEVELS.length) return;

  const activeLevelIdx = state.activeLevelIndex;
  const activeEntityIdx = state.activeEntityIndexByLevel[activeLevelIdx] || 0;
  const activeLevel = PYRAMID_LEVELS[activeLevelIdx];
  const activeEntity = activeLevel?.entities?.[activeEntityIdx];
  if (!activeLevel || !activeEntity) return;

  for (let lIdx = 0; lIdx < PYRAMID_LEVELS.length; lIdx++) {
    const rowDots = minimapDotRefs[lIdx] || [];
    const savedIdx = state.activeEntityIndexByLevel[lIdx] || 0;

    for (let eIdx = 0; eIdx < rowDots.length; eIdx++) {
      const dot = rowDots[eIdx];
      const isCurrent = lIdx === activeLevelIdx && eIdx === activeEntityIdx;
      const isLevelSaved = lIdx !== activeLevelIdx && savedIdx === eIdx;

      dot.setAttribute('aria-selected', String(isCurrent));
      dot.className = `rounded-full transition-all duration-200 cursor-pointer ${
        isCurrent
          ? 'w-3.5 h-1.5 sm:w-4 sm:h-1.5 opacity-100 scale-110'
          : isLevelSaved
          ? 'w-2 h-1.5 opacity-60 hover:opacity-95'
          : 'w-1.5 h-1.5 opacity-30 hover:opacity-80'
      }`;
    }
  }

  if (minimapLevelNameEl) {
    minimapLevelNameEl.textContent = activeLevel.shortTitle;
  }
  if (minimapPositionEl) {
    minimapPositionEl.textContent = `${activeEntity.name} (${activeEntityIdx + 1}/${activeLevel.entities.length})`;
  }

  const navUp = document.getElementById('nav-up');
  const navDown = document.getElementById('nav-down');
  const navLeft = document.getElementById('nav-left');
  const navRight = document.getElementById('nav-right');

  if (navUp) navUp.disabled = activeLevelIdx === 0;
  if (navDown) navDown.disabled = activeLevelIdx === PYRAMID_LEVELS.length - 1;
  if (navLeft) {
    const atStart = activeEntityIdx === 0;
    navLeft.style.opacity = atStart ? '0.35' : '1';
    navLeft.setAttribute('aria-disabled', String(atStart));
  }
  if (navRight) {
    const atEnd = activeEntityIdx === activeLevel.entities.length - 1;
    navRight.style.opacity = atEnd ? '0.35' : '1';
    navRight.setAttribute('aria-disabled', String(atEnd));
  }
}

const ambientCanvas = document.getElementById('ambient-canvas');
const ambientCtx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
const SYMBOL_TYPES = ['orb', 'orb', 'orb', 'star', 'crescent', 'triangle', 'cross-dot'];
let particles = [];
let ambientRafId = null;
let canvasWidth = 0;
let canvasHeight = 0;

function resizeAmbientCanvas() {
  if (!ambientCanvas || !ambientCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = window.innerWidth;
  canvasHeight = Math.max(window.innerHeight, ambientCanvas.offsetHeight || window.innerHeight + 80);
  ambientCanvas.width = Math.floor(canvasWidth * dpr);
  ambientCanvas.height = Math.floor(canvasHeight * dpr);
  ambientCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createParticle(randomY = true) {
  const kind = SYMBOL_TYPES[Math.floor(Math.random() * SYMBOL_TYPES.length)];
  const isOrb = kind === 'orb';
  return {
    kind,
    x: Math.random() * (canvasWidth || window.innerWidth),
    y: randomY ? Math.random() * (canvasHeight || window.innerHeight + 80) : (canvasHeight || window.innerHeight + 80) + 24,
    size: isOrb ? 2.2 + Math.random() * 4.2 : 5.5 + Math.random() * 5.0,
    speedY: 0.16 + Math.random() * 0.34,
    swayAmp: 0.25 + Math.random() * 0.65,
    swayFreq: 0.004 + Math.random() * 0.008,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.008,
    alpha: isOrb ? 0.08 + Math.random() * 0.10 : 0.05 + Math.random() * 0.07
  };
}

function initAmbientParticles() {
  if (!ambientCtx) return;
  resizeAmbientCanvas();
  const count = window.innerWidth < 640 ? 22 : 32;
  particles = Array.from({ length: count }, () => createParticle(true));
}

function drawAmbientSymbol(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  const strokeColor = `rgba(255, 255, 255, ${p.alpha})`;
  const glowInner = `rgba(255, 255, 255, ${Math.min(0.28, p.alpha + 0.09)})`;
  const glowOuter = 'rgba(255, 255, 255, 0)';

  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const s = p.size;

  switch (p.kind) {
    case 'orb': {
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 2.2);
      grad.addColorStop(0, glowInner);
      grad.addColorStop(1, glowOuter);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, s * 2.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'star': {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.stroke();
      break;
    }
    case 'crescent': {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.85, 0.35 * Math.PI, 1.65 * Math.PI);
      ctx.stroke();
      break;
    }
    case 'triangle': {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.lineTo(s * 0.78, s * 0.65);
      ctx.lineTo(-s * 0.78, s * 0.65);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'cross-dot': {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.8);
      ctx.lineTo(0, s * 0.8);
      ctx.moveTo(-s * 0.8, 0);
      ctx.lineTo(s * 0.8, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 1.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}

function animateAmbient() {
  if (!ambientCtx || !state.ambientEnabled || document.hidden) {
    ambientRafId = null;
    return;
  }

  ambientCtx.clearRect(0, 0, canvasWidth, canvasHeight);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.y -= p.speedY;
    p.phase += p.swayFreq;
    p.x += Math.sin(p.phase) * p.swayAmp;
    p.rotation += p.rotSpeed;

    if (p.y < -28) {
      particles[i] = createParticle(false);
      continue;
    }
    if (p.x < -28) p.x = canvasWidth + 24;
    if (p.x > canvasWidth + 28) p.x = -24;

    drawAmbientSymbol(ambientCtx, p);
  }

  ambientRafId = window.requestAnimationFrame(animateAmbient);
}

function startAmbientAnimation() {
  if (!ambientCtx || !state.ambientEnabled || document.hidden) return;
  if (!ambientRafId) {
    ambientRafId = window.requestAnimationFrame(animateAmbient);
  }
}

function stopAmbientAnimation() {
  if (ambientRafId) {
    window.cancelAnimationFrame(ambientRafId);
    ambientRafId = null;
  }
}

function updateAmbientToggleUI() {
  const btn = document.getElementById('btn-toggle-ambient');
  const icon = document.getElementById('ambient-toggle-icon');
  const slash = document.getElementById('ambient-off-slash');
  document.body.classList.toggle('low-effects', !state.ambientEnabled);
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(state.ambientEnabled));
  btn.title = state.ambientEnabled
    ? 'Efeitos visuais e brilho: ativados'
    : 'Efeitos visuais e brilho: desativados (modo leve)';
  if (icon) icon.classList.toggle('opacity-50', !state.ambientEnabled);
  if (slash) slash.classList.toggle('hidden', state.ambientEnabled);
}

function parseVibracoesItems(rawVibracoes) {
  return String(rawVibracoes || '')
    .split(/\s*•\s*/)
    .map((item) => item.replace(/^•\s*/, '').trim())
    .filter(Boolean);
}

function updateNarrationButtonUI(estado) {
  state.narrationState = estado;

  const btn = document.getElementById('btn-narrate-entity');
  const stopBtn = document.getElementById('btn-stop-narration');
  const playIcon = document.getElementById('narrate-icon-play');
  const pauseIcon = document.getElementById('narrate-icon-pause');
  const label = document.getElementById('narrate-btn-label');
  if (!btn || !label) return;

  if (estado === 'indisponivel') {
    btn.disabled = true;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Narração indisponível neste navegador');
    if (playIcon) playIcon.classList.remove('hidden');
    if (pauseIcon) pauseIcon.classList.add('hidden');
    if (stopBtn) stopBtn.classList.add('hidden');
    label.textContent = 'Indisponível neste navegador';
    return;
  }

  btn.disabled = false;

  if (estado === 'tocando') {
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Pausar leitura');
    if (playIcon) playIcon.classList.add('hidden');
    if (pauseIcon) pauseIcon.classList.remove('hidden');
    if (stopBtn) stopBtn.classList.remove('hidden');
    label.textContent = 'Pausar';
  } else if (estado === 'pausado') {
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Retomar leitura');
    if (playIcon) playIcon.classList.add('hidden');
    if (pauseIcon) pauseIcon.classList.remove('hidden');
    if (stopBtn) stopBtn.classList.remove('hidden');
    label.textContent = 'Retomar';
  } else {
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Ouvir texto');
    if (playIcon) playIcon.classList.remove('hidden');
    if (pauseIcon) pauseIcon.classList.add('hidden');
    if (stopBtn) stopBtn.classList.add('hidden');
    label.textContent = 'Ouvir texto';
  }
}

function stopNarration() {
  if (window.AtmanNarrador && typeof window.AtmanNarrador.parar === 'function') {
    window.AtmanNarrador.parar();
  } else if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  updateNarrationButtonUI('parado');
}

function buildNarrationBlocks(entity) {
  if (entity.isWarningCard) {
    return [
      `${entity.name}.`,
      `${entity.trono}.`,
      `Nota de Esclarecimento: ${entity.fundamento}`,
      `Alerta sobre Mistificação: ${entity.caracteristicas}`,
      `Discernimento e Postura: ${entity.atuacao}`
    ];
  }

  const speechParts = [
    `${entity.name}.`,
    `${entity.trono}.`,
    `Invocação: ${entity.greeting}`,
    `Fundamento e Chama: ${entity.fundamento}`,
    `Características e Virtudes: ${entity.caracteristicas}`,
    `Atuação Espiritual: ${entity.atuacao}`
  ];

  const vibracoesItems = parseVibracoesItems(entity.vibracoes);
  if (vibracoesItems.length > 0) {
    speechParts.push(`Correspondências Vibracionais: ${vibracoesItems.join('. ')}.`);
  }

  if (Array.isArray(entity.hierarquia) && entity.hierarquia.length > 0) {
    const labelHierarquia = entity.hierarquiaLabel || 'Hierarquia e Portadores do Raio';
    speechParts.push(`${labelHierarquia}.`);
    entity.hierarquia.forEach((q) => {
      speechParts.push(`${q.nome}: ${q.desc}`);
    });
  }

  if (entity.oracao) {
    speechParts.push(`Oração e Decreto: ${entity.oracao}`);
  }

  return speechParts;
}

const detailModal = document.getElementById('detail-modal');

function findEntityById(id) {
  for (let l = 0; l < PYRAMID_LEVELS.length; l++) {
    const foundIdx = PYRAMID_LEVELS[l].entities.findIndex((e) => e.id === id);
    if (foundIdx !== -1) {
      return { level: PYRAMID_LEVELS[l], entity: PYRAMID_LEVELS[l].entities[foundIdx] };
    }
  }
  return null;
}

function highlightAndScrollToTerm(container, rawTerm) {
  if (!container || !rawTerm) return;
  const normTerm = normalizeText(rawTerm.trim());
  if (!normTerm) return;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest('#modal-audio-controls, #btn-narrate-entity, #btn-stop-narration')) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  let firstMatchEl = null;
  let currentNode;

  while ((currentNode = walker.nextNode())) {
    const { originalText, normStr, mapStart, mapEnd } = normalizeCharMap(currentNode.nodeValue);
    const idx = normStr.indexOf(normTerm);

    if (idx !== -1 && idx + normTerm.length - 1 < mapEnd.length) {
      const origStart = mapStart[idx];
      const origEnd = mapEnd[idx + normTerm.length - 1];

      const before = originalText.slice(0, origStart);
      const match = originalText.slice(origStart, origEnd);
      const after = originalText.slice(origEnd);

      const mark = document.createElement('mark');
      mark.className = 'search-highlight';
      mark.textContent = match;

      const frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));
      frag.appendChild(mark);
      if (after) frag.appendChild(document.createTextNode(after));

      currentNode.parentNode.replaceChild(frag, currentNode);
      firstMatchEl = mark;
      break;
    }
  }

  if (firstMatchEl) {
    setTimeout(() => {
      firstMatchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  }
}

function openEntityModal(entityOrId) {
  const data = typeof entityOrId === 'string'
    ? findEntityById(entityOrId)
    : entityOrId && entityOrId.id
    ? findEntityById(entityOrId.id)
    : null;
  if (!data) return;

  const { level, entity } = data;
  stopNarration();

  document.getElementById('modal-level-badge').textContent = `${level.shortTitle} • ${entity.trono}`;
  document.getElementById('modal-entity-title').textContent = entity.name;
  document.getElementById('modal-greeting').textContent = `Invocação: “${entity.greeting}”`;

  const miniSvgContainer = document.getElementById('modal-mini-svg');
  miniSvgContainer.innerHTML = createSacredSVG(entity.svgType);
  const svgEl = miniSvgContainer.querySelector('svg');
  if (svgEl) svgEl.setAttribute('class', 'w-9 h-9');

  const vibracoesItems = parseVibracoesItems(entity.vibracoes);
  const vibracoesHtml = vibracoesItems.length > 0
    ? `
      <div class="p-4 rounded-2xl border space-y-1.5" style="border-color: var(--surface-border); background: var(--surface-hover);">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Correspondências Vibracionais</h3>
        <div class="space-y-1">
          ${vibracoesItems.map((item) => `<p class="text-xs sm:text-sm opacity-95 font-medium leading-relaxed">• ${escapeHtml(item)}</p>`).join('')}
        </div>
      </div>
    `
    : '';

  const bgOracao = 'rgba(255, 255, 255, 0.20)';

  const oracaoHtml = entity.oracao
    ? `
      <div class="p-4 rounded-2xl border space-y-2" style="border-color: var(--surface-border); background: ${bgOracao};">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Oração / Decreto</h3>
        <p class="text-xs sm:text-sm italic opacity-95 leading-relaxed">“${escapeHtml(entity.oracao)}”</p>
      </div>
    `
    : '';

  const hierarquiaHtml = Array.isArray(entity.hierarquia) && entity.hierarquia.length > 0
    ? `
      <div class="p-4 rounded-2xl border space-y-2" style="border-color: var(--surface-border); background: var(--surface-hover);">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">${escapeHtml(entity.hierarquiaLabel || 'Hierarquia & Portadores do Raio')}</h3>
        <div class="space-y-1.5">
          ${entity.hierarquia.map((q) => `<p class="text-xs sm:text-sm opacity-95 leading-relaxed">• <strong>${escapeHtml(q.nome)}:</strong> ${escapeHtml(q.desc)}</p>`).join('')}
        </div>
      </div>
    `
    : '';

  const modalBody = document.getElementById('modal-body');

  const bodyContentHtml = entity.isWarningCard
    ? `
      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Nota de Esclarecimento</h3>
        <p class="opacity-95">${escapeHtml(entity.fundamento)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Alerta sobre Mistificação</h3>
        <p class="opacity-95">${escapeHtml(entity.caracteristicas)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Discernimento e Postura</h3>
        <p class="opacity-95">${escapeHtml(entity.atuacao)}</p>
      </div>
    `
    : `
      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-70">Fundamento & Chama</h3>
        <p class="opacity-95">${escapeHtml(entity.fundamento)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-70">Características & Virtudes</h3>
        <p class="opacity-95">${escapeHtml(entity.caracteristicas)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-70">Atuação Espiritual</h3>
        <p class="opacity-95">${escapeHtml(entity.atuacao)}</p>
      </div>

      ${vibracoesHtml}
      ${hierarquiaHtml}
      ${oracaoHtml}
    `;

  modalBody.innerHTML = `
    <div
      id="modal-audio-controls"
      data-narrador-ignorar
      class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm"
      style="border-color: var(--surface-border); background: var(--surface-hover);"
    >
      <span class="opacity-80 font-medium">Prefere ouvir?</span>
      <div class="flex items-center gap-2 shrink-0">
        <button
          id="btn-narrate-entity"
          type="button"
          aria-pressed="false"
          aria-label="Ouvir texto"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-semibold cursor-pointer hover:opacity-85 active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
          style="border-color: var(--surface-border); background: var(--surface-glass);"
        >
          <svg id="narrate-icon-play" class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polygon points="6 4 20 12 6 20 6 4" stroke-linejoin="round" />
          </svg>
          <svg id="narrate-icon-pause" class="w-3.5 h-3.5 shrink-0 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
          <span id="narrate-btn-label">Ouvir texto</span>
        </button>

        <button
          id="btn-stop-narration"
          type="button"
          title="Parar leitura"
          aria-label="Parar leitura"
          class="hidden inline-flex items-center justify-center w-8 h-8 rounded-full border cursor-pointer hover:opacity-85 active:scale-95 transition"
          style="border-color: var(--surface-border); background: var(--surface-glass);"
        >
          <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <rect x="6" y="6" width="12" height="12" rx="2" />
          </svg>
        </button>
      </div>
    </div>

    ${bodyContentHtml}
  `;

  const narrateBtn = document.getElementById('btn-narrate-entity');
  if (narrateBtn) {
    narrateBtn.addEventListener('click', () => {
      if (!window.AtmanNarrador || typeof window.AtmanNarrador.alternar !== 'function') {
        updateNarrationButtonUI('indisponivel');
        return;
      }
      window.AtmanNarrador.alternar(() => buildNarrationBlocks(entity), {
        lang: 'pt-BR',
        rate: 1.0,
        pausaEntreBlocosMs: 500,
        permitirPausa: true,
        usarWakeLock: true,
        onEstadoChange: updateNarrationButtonUI,
        onIndisponivel: () => updateNarrationButtonUI('indisponivel')
      });
    });
  }

  const stopBtn = document.getElementById('btn-stop-narration');
  if (stopBtn) {
    stopBtn.addEventListener('click', () => stopNarration());
  }

  updateNarrationButtonUI('parado');

  const colorLabelEl = document.getElementById('modal-color-label');
  if (colorLabelEl) {
    colorLabelEl.innerHTML = '';
    const swatch = document.createElement('span');
    swatch.className = 'inline-block w-3.5 h-3.5 rounded-full border shrink-0';
    swatch.style.background = entity.bgGradient;
    swatch.style.borderColor = 'var(--surface-border)';
    colorLabelEl.appendChild(swatch);
    colorLabelEl.appendChild(document.createTextNode(`Irradiação: ${entity.colorName}`));
  }

  modalBody.scrollTop = 0;
  detailModal.classList.remove('hidden');
  detailModal.classList.add('flex');
  syncOverlayLockState();

  const termToHighlight = pendingSearchTerm;
  pendingSearchTerm = '';

  window.requestAnimationFrame(() => {
    if (termToHighlight) highlightAndScrollToTerm(modalBody, termToHighlight);
    else modalBody.scrollTop = 0;
  });
}

function closeEntityModal() {
  stopNarration();
  detailModal.classList.add('hidden');
  detailModal.classList.remove('flex');
  syncOverlayLockState();
}

const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const searchResultsEl = document.getElementById('search-results');
const btnClearSearch = document.getElementById('btn-clear-search');

function normalizeCharMap(rawText) {
  const originalText = String(rawText || '').normalize('NFC');
  let normStr = '';
  const mapStart = [];
  const mapEnd = [];

  let i = 0;
  while (i < originalText.length) {
    const codePoint = originalText.codePointAt(i);
    const charLen = codePoint > 0xffff ? 2 : 1;
    const rawChar = originalText.slice(i, i + charLen);
    const normChunk = rawChar
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    for (let k = 0; k < normChunk.length; k++) {
      normStr += normChunk[k];
      mapStart.push(i);
      mapEnd.push(i + charLen);
    }
    i += charLen;
  }

  return { originalText, normStr, mapStart, mapEnd };
}

function normalizeText(str) {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function openSearchOverlay() {
  searchOverlay.classList.remove('hidden');
  searchOverlay.classList.add('flex');
  syncOverlayLockState();
  renderSearchResults(searchInput.value);
  setTimeout(() => searchInput.focus(), 60);
}

function closeSearchOverlay() {
  searchInput.blur();
  searchOverlay.classList.add('hidden');
  searchOverlay.classList.remove('flex');
  syncOverlayLockState();
}

function getMatchSnippet(entity, normQuery) {
  const fields = [
    { label: 'Atributo', text: entity.trono },
    { label: 'Invocação', text: entity.greeting },
    { label: 'Fundamento', text: entity.fundamento },
    { label: 'Virtudes', text: entity.caracteristicas },
    { label: 'Atuação', text: entity.atuacao },
    { label: 'Correspondências', text: entity.vibracoes },
    { label: entity.hierarquiaLabel || 'Hierarquia', text: Array.isArray(entity.hierarquia) ? entity.hierarquia.map((q) => `${q.nome} (${q.desc})`).join(' • ') : '' }
  ];

  for (const f of fields) {
    if (!f.text) continue;
    const { originalText, normStr, mapStart, mapEnd } = normalizeCharMap(f.text);
    const idx = normStr.indexOf(normQuery);
    if (idx !== -1 && idx + normQuery.length - 1 < mapEnd.length) {
      const origStart = mapStart[idx];
      const origEnd = mapEnd[idx + normQuery.length - 1];
      const start = Math.max(0, origStart - 32);
      const end = Math.min(originalText.length, origEnd + 58);
      const prefix = start > 0 ? '...' : '';
      const suffix = end < originalText.length ? '...' : '';
      return `${f.label}: ${prefix}${originalText.slice(start, end)}${suffix}`;
    }
  }
  return `${entity.trono} • “${entity.greeting}”`;
}

function renderSearchResults(rawQuery) {
  const query = rawQuery.trim();
  btnClearSearch.classList.toggle('hidden', query.length === 0);
  const normQuery = normalizeText(query);

  const matches = [];
  PYRAMID_LEVELS.forEach((level, lIdx) => {
    level.entities.forEach((entity, eIdx) => {
      const hierarquiaText = Array.isArray(entity.hierarquia)
        ? entity.hierarquia.map((q) => `${q.nome} ${q.desc}`).join(' ')
        : '';

      const searchablePool = normalizeText(
        `${entity.name} ${level.shortTitle} ${entity.trono} ${entity.greeting} ${entity.colorName} ${entity.fundamento} ${entity.caracteristicas} ${entity.atuacao} ${entity.vibracoes} ${hierarquiaText}`
      );

      if (!normQuery || searchablePool.includes(normQuery)) {
        matches.push({
          level,
          entity,
          lIdx,
          eIdx,
          snippet: normQuery ? getMatchSnippet(entity, normQuery) : `${entity.trono} • “${entity.greeting}”`
        });
      }
    });
  });

  if (matches.length === 0) {
    searchResultsEl.innerHTML = `
      <div class="p-8 text-center opacity-75 text-sm">
        Nenhum raio ou mestre encontrado para “<strong>${escapeHtml(query)}</strong>”. Tente termos como <em>Miguel, cura, violeta, Saint Germain, amor, sabedoria</em> ou <em>El Morya</em>.
      </div>
    `;
    return;
  }

  searchResultsEl.innerHTML = matches
    .map(
      (item) => `
        <button
          type="button"
          data-jump-level="${item.lIdx}"
          data-jump-entity="${item.eIdx}"
          class="w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--surface-hover)] transition cursor-pointer"
        >
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="inline-block w-2.5 h-2.5 rounded-full shrink-0 border" style="background-color: ${escapeHtml(item.entity.bgColor)}; border-color: var(--surface-border);"></span>
              <span class="font-display font-bold text-sm sm:text-base truncate">${escapeHtml(item.entity.name)}</span>
              <span class="text-[11px] uppercase tracking-wider opacity-65 shrink-0">• ${escapeHtml(item.level.shortTitle)}</span>
            </div>
            <p class="text-xs opacity-80 mt-1 line-clamp-2">${escapeHtml(item.snippet)}</p>
          </div>
          <span class="text-xs font-semibold opacity-70 shrink-0">Ir →</span>
        </button>
      `
    )
    .join('');
}

function bindEvents() {
  document.getElementById('btn-toggle-ambient').addEventListener('click', () => {
    state.ambientEnabled = !state.ambientEnabled;
    salvarPreferenciaAmbiente(state.ambientEnabled);
    updateAmbientToggleUI();
    if (state.ambientEnabled) {
      startAmbientAnimation();
    } else {
      stopAmbientAnimation();
      if (ambientCtx) ambientCtx.clearRect(0, 0, canvasWidth, canvasHeight);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAmbientAnimation();
    else startAmbientAnimation();
  });

  window.addEventListener('resize', () => {
    if (resizeRafId !== null) return;
    resizeRafId = window.requestAnimationFrame(() => {
      resizeRafId = null;
      resizeAmbientCanvas();
    });
  }, { passive: true });

  document.getElementById('btn-open-search-header').addEventListener('click', openSearchOverlay);
  document.getElementById('btn-close-search').addEventListener('click', closeSearchOverlay);

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearchOverlay();
  });

  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

  btnClearSearch.addEventListener('click', () => {
    searchInput.value = '';
    renderSearchResults('');
    searchInput.focus();
  });

  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      searchInput.value = chip.dataset.quickTerm;
      renderSearchResults(searchInput.value);
      searchInput.focus();
    });
  });

  searchResultsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump-level]');
    if (!btn) return;
    const lIdx = Number(btn.dataset.jumpLevel);
    const eIdx = Number(btn.dataset.jumpEntity);
    pendingSearchTerm = searchInput.value.trim();
    closeSearchOverlay();
    navigateTo(lIdx, eIdx, true);
  });

  verticalContainer.addEventListener('click', (e) => {
    const readBtn = e.target.closest('[data-read-entity]');
    if (readBtn) openEntityModal(readBtn.dataset.readEntity);
  });

  window.addEventListener('beforeunload', stopNarration);
  window.addEventListener('pagehide', stopNarration);

  window.addEventListener('wheel', (e) => {
    if (!isAnyOverlayOpen()) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
  }, { passive: false });

  document.getElementById('btn-close-modal').addEventListener('click', closeEntityModal);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeEntityModal();
  });

  [detailModal, searchOverlay].filter(Boolean).forEach((overlayEl) => {
    let overlayTouchStartX = 0;
    let overlayTouchStartY = 0;
    let overlayTouchActive = false;

    const resetOverlayTouch = () => {
      overlayTouchActive = false;
      overlayTouchStartX = 0;
      overlayTouchStartY = 0;
    };

    overlayEl.addEventListener('touchstart', (e) => {
      resetOverlayTouch();
      if (e.touches.length !== 1) return;
      overlayTouchStartX = e.touches[0].clientX;
      overlayTouchStartY = e.touches[0].clientY;
      overlayTouchActive = true;
    }, { passive: true });

    overlayEl.addEventListener('touchcancel', resetOverlayTouch, { passive: true });
    overlayEl.addEventListener('touchend', resetOverlayTouch, { passive: true });

    overlayEl.addEventListener('touchmove', (e) => {
      if (!overlayTouchActive || e.touches.length !== 1) return;
      const dx = Math.abs(e.touches[0].clientX - overlayTouchStartX);
      const dy = Math.abs(e.touches[0].clientY - overlayTouchStartY);
      const insideScrollable = e.target.closest('#modal-body, #search-results');

      if (!insideScrollable || dx > dy) {
        e.preventDefault();
      }
    }, { passive: false });
  });

  document.getElementById('nav-up').addEventListener('click', () => {
    if (isAnyOverlayOpen()) return;
    const prevLevel = Math.max(0, state.activeLevelIndex - 1);
    navigateTo(prevLevel, state.activeEntityIndexByLevel[prevLevel]);
  });

  document.getElementById('nav-down').addEventListener('click', () => {
    if (isAnyOverlayOpen()) return;
    const nextLevel = Math.min(PYRAMID_LEVELS.length - 1, state.activeLevelIndex + 1);
    navigateTo(nextLevel, state.activeEntityIndexByLevel[nextLevel]);
  });

  document.getElementById('nav-left').addEventListener('click', () => {
    if (isAnyOverlayOpen()) return;
    const lIdx = state.activeLevelIndex;
    navigateTo(lIdx, Math.max(0, state.activeEntityIndexByLevel[lIdx] - 1));
  });

  document.getElementById('nav-right').addEventListener('click', () => {
    if (isAnyOverlayOpen()) return;
    const lIdx = state.activeLevelIndex;
    const maxE = PYRAMID_LEVELS[lIdx].entities.length - 1;
    navigateTo(lIdx, Math.min(maxE, state.activeEntityIndexByLevel[lIdx] + 1));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearchOverlay();
      closeEntityModal();
      return;
    }
    if (isAnyOverlayOpen()) return;

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevLevel = Math.max(0, state.activeLevelIndex - 1);
      navigateTo(prevLevel, state.activeEntityIndexByLevel[prevLevel]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextLevel = Math.min(PYRAMID_LEVELS.length - 1, state.activeLevelIndex + 1);
      navigateTo(nextLevel, state.activeEntityIndexByLevel[nextLevel]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const lIdx = state.activeLevelIndex;
      navigateTo(lIdx, Math.max(0, state.activeEntityIndexByLevel[lIdx] - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const lIdx = state.activeLevelIndex;
      const maxE = PYRAMID_LEVELS[lIdx].entities.length - 1;
      navigateTo(lIdx, Math.min(maxE, state.activeEntityIndexByLevel[lIdx] + 1));
    }
  });
}

async function initAppFraternidade() {
  if (appFraternidadeInitialized) return;
  appFraternidadeInitialized = true;

  updateAmbientToggleUI();
  bindEvents();

  try {
    const dados = await carregarDadosPiramide(FRATERNIDADE_JSON_URL);
    if (!Array.isArray(dados) || dados.length === 0 || !dados[0].entities?.length) {
      throw new Error('JSON da pirâmide vazio ou inválido.');
    }

    PYRAMID_LEVELS = dados;
    state.activeLevelIndex = 0;
    state.activeEntityIndexByLevel = PYRAMID_LEVELS.map(() => 0);
    state.currentEntity = PYRAMID_LEVELS[0].entities[0];

    renderPyramid();
    buildMinimap();
    setupObservers();
    applyActiveEntity(0, 0);
    initAmbientParticles();
    startAmbientAnimation();
  } catch (erro) {
    console.error('Falha ao carregar dados da Fraternidade Branca:', erro);
    appFraternidadeInitialized = false;
    renderErroCarregamentoFraternidade(erro);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAppFraternidade);
} else {
  initAppFraternidade();
}