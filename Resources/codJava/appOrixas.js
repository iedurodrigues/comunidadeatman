let ultimaCorAplicada = '';
let isProgrammaticScroll = false;
let programmaticScrollToken = 0;
let openModalTimer = null;
let appOrixasInitialized = false;
let lastActiveSlide = null;
let minimapButtons = [];

const STORAGE_KEY_AMBIENT = 'atman_ambient_enabled';
const ORIXAS_JSON_URL = 'Resources/codJson/piramSite/orixas.json';

const DICIONARIO_FONETICO_ORIXAS = {
  'Orixás Funfuns e a Mãe Divina': 'Orixás Fumfúns e a Mãe Divina',
  'Kosi ewé, kosi Orixá': 'Côsi euê, côsi Orixá',
  'Ibòrú, Ibòyè, Ibòsísẹ́': 'Iború, Iboiê, Ibocicé',
  'Laroyê Exu! Exu é Mojubá!': 'Laroiê Echú! Echú é Mojubá!',
  'Logun Ô!': 'Logúm Ô!',
  'Locirê Logun!': 'Locirê Logúm!',
  'Ewê Ô!': 'Euê Ô!',
  'Ewé Assá!': 'Euê Assá!',
  'Akirô Obá Iê': 'Aquirô Obá Iê',
  'Kaô Kabecilê': 'Caô Cabecilê',
  'Ora Iê Iê': 'Orá Iê Iê',
  'Adoci Yabá': 'Adoci Iabá',
  'Ìbà Olookun': 'Ibá Olocúm',
  'Ìbà Onilé': 'Ibá Onilê',
  'Ìbà Iku': 'Ibá Icú',
  'Mojubá Ilê': 'Mojubá Ilê',
  'Iroko Issô': 'Irôcô Issô',
  'Okê Caboclo': 'Oquê Caboclo',
  'Okê Arô': 'Oquê Arô',
  'Saluba Nanã': 'Salubá Nanã',
  'Rirrô Euá': 'Rirrô Euá',
  'Oni Beijada': 'Oni Beijada',
  'Exus Mirins': 'Echús Mirins',
  'Oyá Mesan': 'Oiá Messã',
  'Oyá Balé': 'Oiá Balé',
  'Oyá Padê': 'Oiá Padê',
  'Oyá Topé': 'Oiá Topé',
  'Oiá-Tempo': 'Oiá Têmpo',
  'Logun-Edé': 'Logúm-Edé',
  'Exê Babá': 'Echê Babá',
  'axis mundi': 'áxis múndi',
  'Olodumare': 'Olodumarê',
  'Obatalá': 'Obatalá',
  'Oxalufã': 'Ochalufã',
  'Oxaguiã': 'Ochaguiã',
  'Odudua': 'Oduduá',
  'Olorum': 'Olorúm',
  'Funfuns': 'Fumfúns',
  'Oxalá': 'Ochalá',
  'Oxum': 'Ochúm',
  'Oxóssi': 'Ochóssi',
  'Oxumaré': 'Ochumarê',
  'Olocum': 'Olocúm',
  'Olookun': 'Olocúm',
  'Oromilá': 'Oromilá',
  'Xangô': 'Changô',
  'Oxê': 'Ochê',
  'Ogunhê': 'Ogunhê',
  'Xoroquê': 'Choroquê',
  'Obaluaê': 'Obaluaê',
  'Ajagun': 'Ajagúm',
  'Jagun': 'Jagúm',
  'Xapanã': 'Chapanã',
  'Sapatá': 'Sapatá',
  'Iemanjá': 'Iemanjá',
  'Asesú': 'Asesú',
  'Ogunté': 'Ogunté',
  'Sessu': 'Sessú',
  'Sobá': 'Sobá',
  'Iroko': 'Irôcô',
  'Danko': 'Dancô',
  'Elegbara': 'Elegbará',
  'Elegbá': 'Elegbá',
  'Enugbarijó': 'Enugbarijô',
  'Laroyê': 'Laroiê',
  'Mojubá': 'Mojubá',
  'Logunan': 'Logunã',
  'Bessém': 'Bessém',
  'Daná-Daná': 'Daná-Daná',
  'Ibualama': 'Ibualama',
  'Mutalambo': 'Mutalambo',
  'Erinlé': 'Erinlé',
  'Inlé': 'Inlé',
  'Otin': 'Otím',
  'Abebê': 'Abebê',
  'Ipondá': 'Ipondá',
  'Opará': 'Opará',
  'Apará': 'Apará',
  'Abalô': 'Abalô',
  'Pandá': 'Pandá',
  'Karê': 'Carê',
  'Afonjá': 'Afonjá',
  'Aganju': 'Aganjú',
  'Airá': 'Airá',
  'Baru': 'Barú',
  'Oyó': 'Oió',
  'Ossain': 'Ossãe',
  'Agué': 'Aguê',
  'Katendê': 'Catendê',
  'Egunitá': 'Egunitá',
  'Kaliê': 'Caliê',
  'Eparrey': 'Eparrêi',
  'Oyá': 'Oiá',
  'Buruquê': 'Buruquê',
  'Omolu': 'Omolú',
  'Yewá': 'Ieuá',
  'Euá': 'Euá',
  'Yabás': 'Iabás',
  'Yabá': 'Iabá',
  'Orunmilá': 'Orunmilá',
  'Eleripin': 'Eleripím',
  'Odùs': 'Odús',
  'Ikin': 'Iquím',
  'akokô': 'acocô',
  'Onilé': 'Onilê',
  'Orun': 'Orúm',
  'Aiyê': 'Aiê',
  'Ilê': 'Ilê',
  'Ori': 'Orí',
  'Iku': 'Icú',
  'Exus': 'Echús',
  'Xetruá': 'Chetruá',
  'Optchá': 'Optchá',
  'Navizala': 'Navizala',
  'Ibejada': 'Ibejada',
  'Erês': 'Erês',
  'Doum': 'Doum',
  'Eguns': 'Egúns',
  'Egum': 'Egúm',
  'Quiumbas': 'Quiúmbas',
  'Quiumba': 'Quiúmba',
  'Kiumbas': 'Quiúmbas',
  'Kiumba': 'Quiúmba',
  'Kundalini': 'Cundalini',
  'Shakti': 'Chácti',
  'Kali': 'Cáli',
  'Chakras': 'Chácras',
  'Chakra': 'Chácra',
  'Ptah-Hotep': 'Ptá-Rótep',
  'Ptah': 'Ptá',
  'Thoth': 'Tóti',
  'Maat': 'Maát',
  'Hathor': 'Rátor',
  'Neith': 'Nêiti',
  'Sekhmet': 'Sékmet',
  'Seshat': 'Séchat',
  'Djed': 'Djéd',
  'Upuaut': 'Upuáuti',
  'Nunet': 'Nunêt',
  'Hapi': 'Rápi',
  'Tefnut': 'Tefnút',
  'Bastet': 'Bástet',
  'Bes': 'Bés',
  'Tânatos': 'Tânatos',
  'Hécate': 'Écate',
  'Héracles': 'Eracles',
  'Tique': 'Tíque',
  'Asclépio': 'Asclépio',
  'Onúris': 'Onúris'
};

let PYRAMID_LEVELS = [];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readLocalStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLocalStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Armazenamento indisponível (ex.: navegação privada restrita)
  }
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

async function carregarDadosOrixas() {
  if (Array.isArray(window.PYRAMID_LEVELS) && window.PYRAMID_LEVELS.length > 0) {
    return window.PYRAMID_LEVELS;
  }

  const response = await fetch(ORIXAS_JSON_URL, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Falha ao buscar ${ORIXAS_JSON_URL}: HTTP ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('Estrutura inválida em orixas.json: esperado array não vazio.');
  }

  return data;
}

function renderErroCarregamentoOrixas(erro) {
  const verticalContainer = document.getElementById('pyramid-vertical');
  if (!verticalContainer) return;

  const detalhe = escapeHtml(erro && erro.message ? erro.message : 'Erro desconhecido');
  verticalContainer.innerHTML = `
    <div class="min-h-[60vh] flex items-center justify-center px-4">
      <div class="max-w-md w-full rounded-3xl border p-6 text-center space-y-3" style="border-color: var(--surface-border); background: var(--surface-glass);">
        <h1 class="font-display text-lg font-bold">Não foi possível carregar os dados da pirâmide</h1>
        <p class="text-sm opacity-85">Verifique sua conexão, se o arquivo <code>orixas.json</code> existe em <code>${escapeHtml(ORIXAS_JSON_URL)}</code> e se a página está sendo servida por HTTP.</p>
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
    'apex-crown': `
      <circle cx="100" cy="100" r="82" stroke-width="1" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.65"/>
      <circle cx="100" cy="100" r="64" stroke-width="1.4" opacity="0.85"/>
      <polygon points="100,24 166,138 34,138" stroke-width="1.6" stroke-linejoin="round" class="svg-pulse"/>
      <polygon points="100,176 166,62 34,62" stroke-width="1.2" stroke-linejoin="round" opacity="0.55"/>
      <circle cx="100" cy="100" r="18" stroke-width="1.8"/>
      <circle cx="100" cy="100" r="4" fill="currentColor"/>
    `,
    'oxala': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="60" stroke-width="1.6"/>
      <path d="M100 30 V170 M30 100 H170" stroke-width="1.3" opacity="0.55"/>
      <path d="M76 58 C76 42, 124 42, 124 58 C124 74, 100 78, 100 94 V156" stroke-width="2.2" stroke-linecap="round" class="svg-pulse"/>
      <circle cx="100" cy="56" r="6" stroke-width="1.8"/>
    `,
    'oxum': `
      <circle cx="100" cy="100" r="80" stroke-width="1" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="84" r="42" stroke-width="2.2" class="svg-pulse"/>
      <circle cx="100" cy="84" r="30" stroke-width="1.2" opacity="0.7"/>
      <path d="M100 126 V168 M86 150 H114" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M58 142 Q80 132 100 142 T142 142" stroke-width="1.4" opacity="0.75"/>
    `,
    'oxossi': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="2 5" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M68 132 C58 94, 94 58, 132 68" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="68" y1="132" x2="132" y2="68" stroke-width="1.1" opacity="0.65"/>
      <line x1="62" y1="138" x2="138" y2="62" stroke-width="2.2" stroke-linecap="round" class="svg-pulse"/>
      <polyline points="122,62 138,62 138,78" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    'xango': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="8 4" class="svg-orbit-cw" opacity="0.55"/>
      <g class="svg-pulse">
        <g transform="translate(100, 100) scale(0.84) translate(-100, -100)">
          <line x1="100" y1="50" x2="100" y2="156" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="100" cy="159" r="3.5" fill="currentColor"/>
          <path d="M100 62 C82 62, 66 54, 52 46 C44 64, 44 84, 52 102 C66 94, 82 86, 100 86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M100 62 C118 62, 134 54, 148 46 C156 64, 156 84, 148 102 C134 94, 118 86, 100 86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
    `,
    'ogum': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="5 5" class="svg-orbit-cw" opacity="0.6"/>
      <g class="svg-pulse">
        <g transform="translate(100, 100) scale(0.84) translate(-100, -100)">
          <polygon points="100,28 110,126 100,136 90,126" stroke-width="2" stroke-linejoin="round"/>
          <line x1="68" y1="126" x2="132" y2="126" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="100" y1="136" x2="100" y2="168" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="100" cy="171" r="4" fill="currentColor"/>
        </g>
      </g>
    `,
    'obaluae': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="3 4" class="svg-orbit-cw" opacity="0.65"/>
      <line x1="100" y1="32" x2="100" y2="168" stroke-width="2" stroke-linecap="round"/>
      <line x1="64" y1="68" x2="136" y2="68" stroke-width="2" stroke-linecap="round"/>
      <path d="M74 44 L100 132 L126 44" stroke-width="1.5" opacity="0.75" class="svg-pulse"/>
      <path d="M84 54 L100 116 L116 54" stroke-width="1.3" opacity="0.6"/>
    `,
    'iemanja': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 6" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M122 48 A52 52 0 1 0 122 152 A40 40 0 1 1 122 48 Z" stroke-width="2" class="svg-pulse"/>
      <path d="M44 114 Q72 100 100 114 T156 114" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M52 132 Q76 120 100 132 T148 132" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
    `,
    'olookun': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="2 6" class="svg-orbit-cw" opacity="0.65"/>
      <circle cx="100" cy="100" r="56" stroke-width="1.3" stroke-dasharray="8 4" class="svg-orbit-ccw" opacity="0.55"/>
      <path d="M100 34 V166" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M76 46 C76 68, 124 68, 124 46" stroke-width="2.1" stroke-linecap="round" class="svg-pulse"/>
      <path d="M44 126 Q72 112 100 126 T156 126" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M54 144 Q77 132 100 144 T146 144" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
    `,
    'logunan': `
      <circle cx="100" cy="100" r="80" stroke-width="1.4" stroke-dasharray="10 4 2 4" class="svg-orbit-cw"/>
      <circle cx="100" cy="100" r="56" stroke-width="1.2" stroke-dasharray="3 5" class="svg-orbit-ccw"/>
      <polygon points="100,48 134,100 100,152 66,100" stroke-width="1.8" class="svg-pulse"/>
      <line x1="66" y1="100" x2="134" y2="100" stroke-width="1.4"/>
      <circle cx="100" cy="100" r="6" fill="currentColor"/>
    `,
    'oxumare': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M44 128 A56 56 0 0 1 156 128" stroke-width="2.2" stroke-linecap="round" class="svg-pulse"/>
      <path d="M58 128 A42 42 0 0 1 142 128" stroke-width="1.7" stroke-linecap="round" opacity="0.8"/>
      <path d="M72 128 A28 28 0 0 1 128 128" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
      <path d="M62 146 Q82 136 100 146 T138 146" stroke-width="1.8" stroke-linecap="round"/>
    `,
    'oba': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="54" stroke-width="2" class="svg-pulse"/>
      <polygon points="100,56 138,124 62,124" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="100" y1="36" x2="100" y2="164" stroke-width="1.6"/>
    `,
    'egunita': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M100 34 C128 68, 142 94, 142 118 A42 42 0 0 1 58 118 C58 94, 72 68, 100 34 Z" stroke-width="2.1" class="svg-pulse"/>
      <path d="M100 72 C114 92, 120 106, 120 118 A20 20 0 0 1 80 118 C80 106, 86 92, 100 72 Z" stroke-width="1.5" opacity="0.8"/>
    `,
    'iansa': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="8 4" class="svg-orbit-cw" opacity="0.65"/>
      <g class="svg-pulse">
        <g transform="translate(100, 100) scale(0.84) translate(-100, -100)">
          <line x1="100" y1="98" x2="100" y2="158" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="100" cy="161" r="3.5" fill="currentColor"/>
          <rect x="91" y="90" width="18" height="10" rx="3" stroke-width="2"/>
          <path d="M100 90 C94 68, 72 52, 56 44" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M100 90 C97 64, 86 48, 78 36" stroke-width="2" stroke-linecap="round"/>
          <path d="M100 90 V34" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M100 90 C103 64, 114 48, 122 36" stroke-width="2" stroke-linecap="round"/>
          <path d="M100 90 C106 68, 128 52, 144 44" stroke-width="2.1" stroke-linecap="round"/>
        </g>
      </g>
    `,
    'nana': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 6" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M100 100 m0 -42 a42 42 0 1 1 -36 21 a30 30 0 1 0 26 -15 a18 18 0 1 1 -14 9" stroke-width="2" stroke-linecap="round" class="svg-pulse"/>
      <line x1="56" y1="154" x2="144" y2="154" stroke-width="1.8" stroke-linecap="round"/>
    `,
    'omolu': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="2 5" class="svg-orbit-cw" opacity="0.65"/>
      <g transform="rotate(45 100 100)">
        <rect x="64" y="64" width="72" height="72" rx="12" stroke-width="1.8" class="svg-pulse"/>
      </g>
      <line x1="100" y1="44" x2="100" y2="156" stroke-width="2"/>
      <line x1="66" y1="84" x2="134" y2="84" stroke-width="2"/>
    `,
    'logun-ede': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="86" r="28" stroke-width="1.8" class="svg-pulse"/>
      <line x1="56" y1="130" x2="144" y2="42" stroke-width="2" stroke-linecap="round"/>
      <polyline points="128,42 144,42 144,58" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 138 Q73 124 100 138 T154 138" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M58 154 Q79 144 100 154 T142 154" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>
    `,
    'iroko': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="6 5" class="svg-orbit-cw" opacity="0.58"/>
      <line x1="100" y1="42" x2="100" y2="158" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="100" cy="68" r="28" stroke-width="1.9" class="svg-pulse"/>
      <path d="M100 96 L78 76 M100 84 L122 66" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M100 134 C82 142, 68 150, 58 158 M100 134 C118 142, 132 150, 142 158" stroke-width="1.8" stroke-linecap="round"/>
    `,
    'ossain': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="3 4" class="svg-orbit-cw" opacity="0.6"/>
      <line x1="100" y1="62" x2="100" y2="170" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="56" y1="86" x2="144" y2="86" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M56 86 Q64 60 100 62 Q136 60 144 86" stroke-width="1.6" stroke-linecap="round" class="svg-pulse"/>
      <path d="M68 86 L68 72 M132 86 L132 72 M82 86 L82 68 M118 86 L118 68" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M88 54 C92 44, 106 42, 112 48 L120 46 L113 52 C110 58, 96 60, 88 54 Z" stroke-width="1.8" stroke-linejoin="round" class="svg-pulse"/>
      <path d="M100 124 L84 114 M100 140 L116 130" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
    `,
    'eua': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="2 5" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M40 100 Q100 50 160 100 Q100 150 40 100 Z" stroke-width="2" class="svg-pulse"/>
      <circle cx="100" cy="100" r="18" stroke-width="1.8"/>
      <circle cx="100" cy="100" r="5" fill="currentColor"/>
      <line x1="48" y1="142" x2="152" y2="142" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
    `,
    'caboclo': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.6"/>
      <path d="M100 36 C132 66, 132 126, 100 162 C68 126, 68 66, 100 36 Z" stroke-width="2" class="svg-pulse"/>
      <line x1="100" y1="36" x2="100" y2="170" stroke-width="1.8"/>
      <path d="M100 84 L120 68 M100 106 L80 90 M100 126 L118 112" stroke-width="1.5" stroke-linecap="round"/>
    `,
    'pretos-velhos': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="88" r="44" stroke-width="1.8" stroke-dasharray="5 5" class="svg-pulse"/>
      <line x1="100" y1="132" x2="100" y2="172" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="86" y1="150" x2="114" y2="150" stroke-width="2.2" stroke-linecap="round"/>
    `,
    'eres': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="5 5" class="svg-orbit-cw" opacity="0.6"/>
      <polygon points="100,36 116,78 160,82 126,112 136,156 100,132 64,156 74,112 40,82 84,78" stroke-width="1.9" stroke-linejoin="round" class="svg-pulse"/>
      <circle cx="100" cy="100" r="14" stroke-width="1.4"/>
    `,
    'boiadeiros': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <g class="svg-pulse">
        <g transform="rotate(-18 100 84)">
          <ellipse cx="100" cy="84" rx="46" ry="26" stroke-width="2.2"/>
          <ellipse cx="100" cy="84" rx="38" ry="18" stroke-width="1" stroke-dasharray="4 4" opacity="0.55"/>
        </g>
        <circle cx="72" cy="103" r="5" stroke-width="1.8" fill="none"/>
        <path d="M72 108 C64 134, 88 156, 126 150 C142 147, 148 136, 138 130" stroke-width="2.1" stroke-linecap="round"/>
      </g>
    `,
    'baianos': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="32" stroke-width="2" class="svg-pulse"/>
      <path d="M100 36 V54 M100 146 V164 M36 100 H54 M146 100 H164 M54 54 L68 68 M132 132 L146 146 M146 54 L132 68 M68 132 L54 146" stroke-width="2" stroke-linecap="round"/>
    `,
    'marinheiros': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 5" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="48" r="10" stroke-width="2"/>
      <line x1="100" y1="58" x2="100" y2="154" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="76" y1="82" x2="124" y2="82" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M56 122 C64 148, 84 156, 100 156 C116 156, 136 148, 144 122" stroke-width="2.2" stroke-linecap="round" class="svg-pulse"/>
    `,
    'ciganos': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="3 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="54" stroke-width="2" class="svg-pulse"/>
      <circle cx="100" cy="100" r="14" stroke-width="1.8"/>
      <path d="M100 46 V86 M100 114 V154 M46 100 H86 M114 100 H154 M62 62 L90 90 M110 110 L138 138 M138 62 L110 90 M90 110 L62 138" stroke-width="1.6"/>
    `,
    'malandros': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <ellipse cx="100" cy="112" rx="62" ry="18" stroke-width="2" class="svg-pulse"/>
      <path d="M64 108 L74 68 Q100 60 126 68 L136 108" stroke-width="2" stroke-linejoin="round"/>
      <path d="M71 94 Q100 102 129 94" stroke-width="2.2"/>
    `,
    'exus': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.6"/>
      <line x1="100" y1="36" x2="100" y2="168" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M68 48 V86 H132 V48" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="svg-pulse"/>
      <line x1="52" y1="126" x2="148" y2="126" stroke-width="1.8" stroke-linecap="round"/>
    `,
    'pombagiras': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="3 5" class="svg-orbit-cw" opacity="0.6"/>
      <line x1="100" y1="40" x2="100" y2="168" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M64 52 C64 88, 136 88, 136 52" stroke-width="2.2" stroke-linecap="round" class="svg-pulse"/>
      <circle cx="100" cy="118" r="14" stroke-width="1.8"/>
    `,
    'exus-mirins': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="2 5" class="svg-orbit-cw" opacity="0.65"/>
      <polygon points="100,40 152,100 100,160 48,100" stroke-width="2" stroke-linejoin="round" class="svg-pulse"/>
      <path d="M84 86 L100 70 L116 86 M84 114 L100 130 L116 114" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    'danko': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="6 4" class="svg-orbit-cw" opacity="0.6"/>
      <circle cx="100" cy="100" r="52" stroke-width="1.5" opacity="0.8"/>
      <line x1="100" y1="36" x2="100" y2="164" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M72 78 Q100 50 128 78" stroke-width="1.8" stroke-linecap="round" class="svg-pulse"/>
      <path d="M72 128 Q100 112 128 128" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="6" fill="currentColor"/>
    `,
    'exu-orixa': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="5 5" class="svg-orbit-cw" opacity="0.62"/>
      <g class="svg-pulse">
        <g transform="translate(100, 100) scale(0.86) translate(-100, -100)">
          <line x1="100" y1="38" x2="100" y2="162" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="48" y1="100" x2="152" y2="100" stroke-width="2.2" stroke-linecap="round"/>
          <polyline points="100,38 90,52 110,52 100,38" stroke-width="1.8" fill="currentColor"/>
          <polyline points="100,162 90,148 110,148 100,162" stroke-width="1.8"/>
          <circle cx="100" cy="100" r="16" stroke-width="2"/>
          <circle cx="100" cy="100" r="4" fill="currentColor"/>
        </g>
      </g>
    `,
    'orunmila': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="4 4" class="svg-orbit-cw" opacity="0.62"/>
      <g class="svg-pulse">
        <g transform="translate(100, 100) scale(0.88) translate(-100, -100)">
          <circle cx="100" cy="100" r="54" stroke-width="1.8"/>
          <line x1="100" y1="46" x2="100" y2="154" stroke-width="1.6"/>
          <line x1="46" y1="100" x2="154" y2="100" stroke-width="1.6"/>
          <circle cx="76" cy="76" r="4" fill="currentColor"/>
          <circle cx="124" cy="76" r="4" fill="currentColor"/>
          <circle cx="76" cy="124" r="4" fill="currentColor"/>
          <circle cx="124" cy="124" r="4" fill="currentColor"/>
          <polygon points="100,68 132,100 100,132 68,100" stroke-width="1.7" stroke-linejoin="round"/>
        </g>
      </g>
    `,
    'onile': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="7 5" class="svg-orbit-cw" opacity="0.6"/>
      <g class="svg-pulse">
        <g transform="translate(100, 100) scale(0.88) translate(-100, -100)">
          <rect x="54" y="54" width="92" height="92" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="100,146 140,74 60,74" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="44" y1="114" x2="156" y2="114" stroke-width="2" stroke-linecap="round"/>
          <circle cx="100" cy="96" r="6" fill="currentColor"/>
        </g>
      </g>
    `,
    'iku': `
      <circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="2 6" class="svg-orbit-cw" opacity="0.55"/>
      <circle cx="100" cy="100" r="52" stroke-width="1.8" class="svg-pulse"/>
      <line x1="60" y1="60" x2="140" y2="140" stroke-width="1.6" opacity="0.75"/>
      <line x1="140" y1="60" x2="60" y2="140" stroke-width="1.6" opacity="0.75"/>
      <circle cx="100" cy="100" r="14" stroke-width="1.6"/>
    `,
	'egum': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.45"/>
          <g class="svg-pulse">
          <polygon points="100,56 142,130 58,130" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="100" y1="80" x2="100" y2="106" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="100" cy="118" r="3" fill="currentColor"/>
      </g>
	`,
	'quiumba': `
      <circle cx="100" cy="100" r="78" stroke-width="1.2" stroke-dasharray="2 6" opacity="0.45"/>
      <g class="svg-pulse">
          <polygon points="100,144 142,70 58,70" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="100" y1="90" x2="100" y2="114" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="100" cy="124" r="3" fill="currentColor"/>
          <line x1="74" y1="54" x2="126" y2="54" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
      </g>
	`
  };

  return commonWrapperStart + (shapes[type] || shapes['apex-crown']) + commonWrapperEnd;
}

const savedAmbient = readLocalStorage(STORAGE_KEY_AMBIENT);
const state = {
  activeLevelIndex: 0,
  activeEntityIndexByLevel: [],
  currentEntity: null,
  lastAppliedEntityId: null,
  ambientEnabled: savedAmbient !== null
    ? savedAmbient === 'true'
    : !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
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
const detailModal = document.getElementById('detail-modal');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const searchResultsEl = document.getElementById('search-results');
const btnClearSearch = document.getElementById('btn-clear-search');
const ambientCanvas = document.getElementById('ambient-canvas');
const ambientCtx = ambientCanvas ? ambientCanvas.getContext('2d') : null;

function isAnyOverlayOpen() {
  const detailOpen = detailModal ? !detailModal.classList.contains('hidden') : false;
  const searchOpen = searchOverlay ? !searchOverlay.classList.contains('hidden') : false;
  return detailOpen || searchOpen;
}

function syncOverlayLockState() {
  if (document.body) {
    document.body.classList.toggle('is-overlay-open', isAnyOverlayOpen());
  }
}

function buildSlideInnerHtml(level, entity) {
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

      <h1 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight mt-1 mb-1">
        ${safeName}
      </h1>

      <div class="my-1 sm:my-2 flex items-center justify-center">
        ${createSacredSVG(entity.svgType)}
      </div>

      <div class="mt-1 mb-4 flex flex-col items-center px-2">
        <span class="text-[11px] sm:text-xs uppercase tracking-widest font-semibold opacity-75 mb-0.5">
          Saudação:
        </span>
        <p class="text-sm sm:text-base md:text-lg italic opacity-95 leading-relaxed">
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

function updateVirtualizedSlides(activeLevelIdx, activeEntityIdx) {
  if (!verticalContainer) return;

  const slides = verticalContainer.querySelectorAll('.entity-slide');
  slides.forEach((slide) => {
    const sLevel = Number(slide.dataset.levelIndex);
    const sEntity = Number(slide.dataset.entityIndex);

    const sameLevelNeighbor =
      sLevel === activeLevelIdx && Math.abs(sEntity - activeEntityIdx) <= 1;

    const adjacentLevelActive =
      Math.abs(sLevel - activeLevelIdx) === 1 &&
      sEntity === (state.activeEntityIndexByLevel[sLevel] || 0);

    const shouldBeMounted = sameLevelNeighbor || adjacentLevelActive;

    if (shouldBeMounted && !slide.hasChildNodes()) {
      const level = PYRAMID_LEVELS[sLevel];
      const entity = level.entities[sEntity];
      slide.innerHTML = buildSlideInnerHtml(level, entity);
    } else if (!shouldBeMounted && slide.hasChildNodes()) {
      slide.innerHTML = '';
    }
  });
}

function renderPyramid() {
  if (!verticalContainer) return;
  verticalContainer.innerHTML = '';
  lastActiveSlide = null;

  const wrapper = document.createElement('div');
  wrapper.id = 'pyramid-levels-wrapper';

  PYRAMID_LEVELS.forEach((level, levelIdx) => {
    const section = document.createElement('section');
    section.className = 'pyramid-level';
    section.dataset.levelIndex = String(levelIdx);
    section.setAttribute('aria-label', level.fullTitle);

    const track = document.createElement('div');
    track.className = 'level-track';
    track.dataset.levelIndex = String(levelIdx);

    level.entities.forEach((entity, entityIdx) => {
      const slide = document.createElement('article');
      slide.className = 'entity-slide';
      slide.dataset.levelIndex = String(levelIdx);
      slide.dataset.entityIndex = String(entityIdx);
      slide.dataset.entityId = entity.id;
      track.appendChild(slide);
    });

    section.appendChild(track);
    wrapper.appendChild(section);
  });

  verticalContainer.appendChild(wrapper);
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

  document.querySelectorAll('.level-track').forEach((track) => {
    const levelIdx = Number(track.dataset.levelIndex);

    track.addEventListener(
      'scroll',
      () => {
        if (isAnyOverlayOpen()) {
          const lockedIdx = state.activeEntityIndexByLevel[levelIdx] || 0;
          const lockedSlide = track.querySelector(`.entity-slide[data-entity-index="${lockedIdx}"]`);
          if (lockedSlide && track.scrollLeft !== lockedSlide.offsetLeft) {
            track.scrollLeft = lockedSlide.offsetLeft;
          }
          return;
        }

        if (isProgrammaticScroll) return;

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
            updateMinimapUI();
          }
        }
      },
      { passive: true }
    );
  });
}

function navigateTo(levelIdx, entityIdx, openModalAfter = false) {
  if (!verticalContainer) return;

  const clampedLevel = Math.min(PYRAMID_LEVELS.length - 1, Math.max(0, levelIdx));
  const maxEntity = PYRAMID_LEVELS[clampedLevel].entities.length - 1;
  const clampedEntity = Math.min(maxEntity, Math.max(0, entityIdx));

  if (openModalTimer) {
    clearTimeout(openModalTimer);
    openModalTimer = null;
  }

  const wrapper = document.getElementById('pyramid-levels-wrapper');
  if (wrapper) {
    wrapper.style.transform = `translate3d(0, -${clampedLevel * 100}%, 0)`;
  }

  const levelSection = verticalContainer.querySelector(`.pyramid-level[data-level-index="${clampedLevel}"]`);
  const track = levelSection ? levelSection.querySelector('.level-track') : null;

  if (track) {
    const targetSlide = track.querySelector(`.entity-slide[data-entity-index="${clampedEntity}"]`);
    if (targetSlide) {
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
  const entity = level ? level.entities[entityIdx] : null;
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

  updateVirtualizedSlides(levelIdx, entityIdx);

  if (verticalContainer) {
    const nextActiveSlide = verticalContainer.querySelector(
      `.entity-slide[data-level-index="${levelIdx}"][data-entity-index="${entityIdx}"]`
    );
    if (lastActiveSlide && lastActiveSlide !== nextActiveSlide) {
      lastActiveSlide.classList.remove('is-active');
    }
    if (nextActiveSlide) {
      nextActiveSlide.classList.add('is-active');
      lastActiveSlide = nextActiveSlide;
    }
  }

  updateMinimapUI();
}

function initMinimap() {
  if (!minimapEl || !PYRAMID_LEVELS.length) return;

  minimapEl.innerHTML = '';
  minimapButtons = [];

  PYRAMID_LEVELS.forEach((level, lIdx) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-center gap-1';

    level.entities.forEach((entity, eIdx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.draggable = false;
      dot.title = `${level.shortTitle}: ${entity.name}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `${level.shortTitle}: ${entity.name}`);
      dot.setAttribute('aria-selected', 'false');
      dot.dataset.levelIndex = String(lIdx);
      dot.dataset.entityIndex = String(eIdx);
      dot.className = 'rounded-full transition-all duration-200 cursor-pointer w-1.5 h-1.5 opacity-30 hover:opacity-80';
      dot.style.backgroundColor = 'currentColor';
      dot.addEventListener('dragstart', (e) => e.preventDefault());
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigateTo(lIdx, eIdx);
      });

      row.appendChild(dot);
      minimapButtons.push(dot);
    });

    minimapEl.appendChild(row);
  });
}

function updateMinimapUI() {
  if (!minimapEl || !PYRAMID_LEVELS.length) return;

  const activeLevelIdx = state.activeLevelIndex;
  const activeEntityIdx = state.activeEntityIndexByLevel[activeLevelIdx] || 0;
  const activeLevel = PYRAMID_LEVELS[activeLevelIdx];
  const activeEntity = activeLevel.entities[activeEntityIdx];

  for (let i = 0; i < minimapButtons.length; i++) {
    const dot = minimapButtons[i];
    const lIdx = Number(dot.dataset.levelIndex);
    const eIdx = Number(dot.dataset.entityIndex);
    const isCurrent = lIdx === activeLevelIdx && eIdx === activeEntityIdx;
    const isLevelSaved = lIdx !== activeLevelIdx && state.activeEntityIndexByLevel[lIdx] === eIdx;

    dot.setAttribute('aria-selected', String(isCurrent));
    dot.className = `rounded-full transition-all duration-200 cursor-pointer ${
      isCurrent
        ? 'w-3.5 h-1.5 sm:w-4 sm:h-1.5 opacity-100 scale-110'
        : isLevelSaved
          ? 'w-2 h-1.5 opacity-60 hover:opacity-95'
          : 'w-1.5 h-1.5 opacity-30 hover:opacity-80'
    }`;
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

const SYMBOL_TYPES = ['orb', 'orb', 'orb', 'star', 'crescent', 'spiral', 'wave', 'triangle', 'cross-dot'];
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
  if (!ambientCanvas || !ambientCtx) return;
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
    case 'spiral': {
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.2; a += 0.35) {
        const r = (a / (Math.PI * 3.2)) * s;
        const sx = Math.cos(a) * r;
        const sy = Math.sin(a) * r;
        if (a === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      break;
    }
    case 'wave': {
      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.quadraticCurveTo(-s * 0.5, -s * 0.55, 0, 0);
      ctx.quadraticCurveTo(s * 0.5, s * 0.55, s, 0);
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
  if (document.body) {
    document.body.classList.toggle('low-effects', !state.ambientEnabled);
  }
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(state.ambientEnabled));
  btn.title = state.ambientEnabled
    ? 'Efeitos visuais e brilho: ativados'
    : 'Efeitos visuais e brilho: desativados (modo leve)';
  if (icon) {
    icon.classList.toggle('opacity-50', !state.ambientEnabled);
  }
  if (slash) {
    slash.classList.toggle('hidden', state.ambientEnabled);
  }
}

function parseElementosSections(rawElementos) {
  const items = String(rawElementos || '')
    .split(/\s*•\s*/)
    .map((item) => item.replace(/^•\s*/, '').trim())
    .filter(Boolean);

  const sincretismoItems = [];
  const elementosItems = [];

  items.forEach((item) => {
    if (/^(Dia|Cor|Chakras?)\s*:/i.test(item)) {
      sincretismoItems.push(item);
    } else {
      elementosItems.push(item);
    }
  });

  return { sincretismoItems, elementosItems };
}

function formatSpeechText(rawText) {
  return String(rawText || '')
    .replace(/([.!?])\s*\/\s*/g, '$1 ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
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
    if (playIcon) playIcon.classList.remove('hidden');
    if (pauseIcon) pauseIcon.classList.add('hidden');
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
  const blocks = [
    `${formatSpeechText(entity.name)}. ${formatSpeechText(entity.trono)}.`,
    `Saudação: ${formatSpeechText(entity.greeting)}.`
  ];

  if (entity.isWarningCard) {
    if (entity.fundamento) blocks.push(`Nota de Esclarecimento. ${formatSpeechText(entity.fundamento)}`);
    if (entity.caracteristicas) blocks.push(`Alerta sobre Mistificação. ${formatSpeechText(entity.caracteristicas)}`);
    if (entity.atuacao) blocks.push(`Discernimento e Postura. ${formatSpeechText(entity.atuacao)}`);
    return blocks;
  }

  if (entity.fundamento) blocks.push(`Fundamento e Trono. ${formatSpeechText(entity.fundamento)}`);
  if (entity.caracteristicas) blocks.push(`Características e Arquétipo. ${formatSpeechText(entity.caracteristicas)}`);
  if (entity.atuacao) blocks.push(`Atuação Espiritual. ${formatSpeechText(entity.atuacao)}`);

  if (entity.mitologiaEgipcia || entity.mitologiaGrega) {
    const mitos = [];
    if (entity.mitologiaEgipcia) mitos.push(`Egípcia: ${formatSpeechText(entity.mitologiaEgipcia)}`);
    if (entity.mitologiaGrega) mitos.push(`Grega: ${formatSpeechText(entity.mitologiaGrega)}`);
    blocks.push(`Correspondências Mitológicas. ${mitos.join('. ')}.`);
  }

  const { sincretismoItems, elementosItems } = parseElementosSections(entity.elementos);
  if (sincretismoItems.length > 0) {
    blocks.push(`Sincretismo. ${formatSpeechText(sincretismoItems.join('. '))}.`);
  }
  if (elementosItems.length > 0) {
    blocks.push(`Elementos e Pontos de Força. ${formatSpeechText(elementosItems.join('. '))}.`);
  }

  if (Array.isArray(entity.qualidades) && entity.qualidades.length > 0) {
    const labelQualidades = formatSpeechText(entity.qualidadesLabel || 'Falanges');
    blocks.push(`${labelQualidades}.`);
    entity.qualidades.forEach((q) => {
      blocks.push(`${formatSpeechText(q.nome)}: ${formatSpeechText(q.desc)}`);
    });
  }

  return blocks;
}

function toggleNarration(entity) {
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
    dicionarioExtra: DICIONARIO_FONETICO_ORIXAS,
    onEstadoChange: (estado) => updateNarrationButtonUI(estado),
    onIndisponivel: () => updateNarrationButtonUI('indisponivel')
  });
}

function findEntityById(id) {
  for (let l = 0; l < PYRAMID_LEVELS.length; l++) {
    const foundIdx = PYRAMID_LEVELS[l].entities.findIndex((e) => e.id === id);
    if (foundIdx !== -1) {
      return { level: PYRAMID_LEVELS[l], entity: PYRAMID_LEVELS[l].entities[foundIdx] };
    }
  }
  return null;
}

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
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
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
  if (!detailModal) return;

  const data = typeof entityOrId === 'string'
    ? findEntityById(entityOrId)
    : entityOrId && entityOrId.id
      ? findEntityById(entityOrId.id)
      : null;
  if (!data) return;

  const { level, entity } = data;

  stopNarration();

  const levelBadgeEl = document.getElementById('modal-level-badge');
  const titleEl = document.getElementById('modal-entity-title');
  const greetingEl = document.getElementById('modal-greeting');
  const miniSvgContainer = document.getElementById('modal-mini-svg');
  const modalBody = document.getElementById('modal-body');
  const colorLabelEl = document.getElementById('modal-color-label');

  if (levelBadgeEl) levelBadgeEl.textContent = `${level.shortTitle} • ${entity.trono}`;
  if (titleEl) titleEl.textContent = entity.name;
  if (greetingEl) greetingEl.textContent = `Saudação: “${entity.greeting}”`;

  if (miniSvgContainer) {
    miniSvgContainer.innerHTML = createSacredSVG(entity.svgType);
    const svgEl = miniSvgContainer.querySelector('svg');
    if (svgEl) {
      svgEl.setAttribute('class', 'w-9 h-9');
    }
  }

  const { sincretismoItems, elementosItems } = parseElementosSections(entity.elementos);

  const sincretismoHtml = sincretismoItems
    .map((item) => `<p class="text-xs sm:text-sm opacity-95 font-medium leading-relaxed">• ${escapeHtml(item)}</p>`)
    .join('');

  const elementosHtml = elementosItems
    .map((item) => `<p class="text-xs sm:text-sm opacity-95 font-medium leading-relaxed">• ${escapeHtml(item)}</p>`)
    .join('');

  const mitologiaHtml = (entity.mitologiaEgipcia || entity.mitologiaGrega)
    ? `
      <div class="p-4 rounded-2xl border space-y-1.5" style="border-color: var(--surface-border); background: var(--surface-hover);">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Correspondências Mitológicas</h3>
        <div class="space-y-1">
          ${entity.mitologiaEgipcia ? `<p class="text-xs sm:text-sm opacity-95 font-medium leading-relaxed">• Egípcia: ${escapeHtml(entity.mitologiaEgipcia)}</p>` : ''}
          ${entity.mitologiaGrega ? `<p class="text-xs sm:text-sm opacity-95 font-medium leading-relaxed">• Grega: ${escapeHtml(entity.mitologiaGrega)}</p>` : ''}
        </div>
      </div>
    `
    : '';

  const bgQualidades = 'rgba(255, 255, 255, 0.24)';

  const qualidadesHtml = Array.isArray(entity.qualidades) && entity.qualidades.length > 0
    ? `
      <div class="p-4 rounded-2xl border space-y-2" style="border-color: var(--surface-border); background: ${bgQualidades};">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">${escapeHtml(entity.qualidadesLabel || 'Falanges')}</h3>
        <div class="space-y-1.5">
          ${entity.qualidades
            .map((q) => `<p class="text-xs sm:text-sm opacity-95 leading-relaxed">• <strong>${escapeHtml(q.nome)}:</strong> ${escapeHtml(q.desc)}</p>`)
            .join('')}
        </div>
      </div>
    `
    : '';

  const avisosBodyHtml = entity.isWarningCard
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
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-70">Fundamento & Trono</h3>
        <p class="opacity-95">${escapeHtml(entity.fundamento)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-70">Características & Arquétipo</h3>
        <p class="opacity-95">${escapeHtml(entity.caracteristicas)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-70">Atuação Espiritual</h3>
        <p class="opacity-95">${escapeHtml(entity.atuacao)}</p>
      </div>

      ${mitologiaHtml}

      <div class="p-4 rounded-2xl border space-y-1.5" style="border-color: var(--surface-border); background: var(--surface-hover);">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Sincretismo</h3>
        <div class="space-y-1">
          ${sincretismoHtml}
        </div>
      </div>

      <div class="p-4 rounded-2xl border space-y-1.5" style="border-color: var(--surface-border); background: var(--surface-hover);">
        <h3 class="text-xs uppercase tracking-widest font-bold opacity-75">Elementos e Pontos de Força</h3>
        <div class="space-y-1">
          ${elementosHtml}
        </div>
      </div>

      ${qualidadesHtml}
    `;

  if (modalBody) {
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

      ${avisosBodyHtml}
    `;

    const narrateBtn = document.getElementById('btn-narrate-entity');
    if (narrateBtn) {
      narrateBtn.addEventListener('click', () => toggleNarration(entity));
    }

    const stopBtn = document.getElementById('btn-stop-narration');
    if (stopBtn) {
      stopBtn.addEventListener('click', () => stopNarration());
    }

    updateNarrationButtonUI('parado');
    modalBody.scrollTop = 0;
  }

  if (colorLabelEl) {
    colorLabelEl.innerHTML = '';
    const swatch = document.createElement('span');
    swatch.className = 'inline-block w-3.5 h-3.5 rounded-full border shrink-0';
    swatch.style.background = entity.bgGradient;
    swatch.style.borderColor = 'var(--surface-border)';
    colorLabelEl.appendChild(swatch);
    colorLabelEl.appendChild(document.createTextNode(`Irradiação: ${entity.colorName}`));
  }

  detailModal.classList.remove('hidden');
  detailModal.classList.add('flex');
  syncOverlayLockState();

  const termToHighlight = pendingSearchTerm;
  pendingSearchTerm = '';

  window.requestAnimationFrame(() => {
    if (termToHighlight && modalBody) {
      highlightAndScrollToTerm(modalBody, termToHighlight);
    } else if (modalBody) {
      modalBody.scrollTop = 0;
    }
  });
}

function closeEntityModal() {
  if (!detailModal) return;
  stopNarration();
  detailModal.classList.add('hidden');
  detailModal.classList.remove('flex');
  syncOverlayLockState();
}

function openSearchOverlay() {
  if (!searchOverlay || !searchInput) return;
  searchOverlay.classList.remove('hidden');
  searchOverlay.classList.add('flex');
  syncOverlayLockState();
  renderSearchResults(searchInput.value);
  setTimeout(() => searchInput.focus(), 60);
}

function closeSearchOverlay() {
  if (!searchOverlay) return;
  if (searchInput) searchInput.blur();
  searchOverlay.classList.add('hidden');
  searchOverlay.classList.remove('flex');
  syncOverlayLockState();
}

function getMatchSnippet(entity, normQuery) {
  const fields = [
    { label: 'Trono/Linha', text: entity.trono },
    { label: 'Saudação', text: entity.greeting },
    { label: 'Fundamento', text: entity.fundamento },
    { label: 'Características', text: entity.caracteristicas },
    { label: 'Atuação', text: entity.atuacao },
    { label: 'Sincretismo / Elementos', text: entity.elementos },
    { label: 'Mitologia Egípcia', text: entity.mitologiaEgipcia || '' },
    { label: 'Mitologia Grega', text: entity.mitologiaGrega || '' },
    {
      label: entity.qualidadesLabel || 'Qualidades/Falanges',
      text: Array.isArray(entity.qualidades)
        ? entity.qualidades.map((q) => `${q.nome} (${q.desc})`).join(' • ')
        : ''
    }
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
  if (!searchResultsEl) return;

  const query = String(rawQuery || '').trim();
  if (btnClearSearch) {
    btnClearSearch.classList.toggle('hidden', query.length === 0);
  }
  const normQuery = normalizeText(query);

  const matches = [];
  PYRAMID_LEVELS.forEach((level, lIdx) => {
    level.entities.forEach((entity, eIdx) => {
      const qualidadesText = Array.isArray(entity.qualidades)
        ? entity.qualidades.map((q) => `${q.nome} ${q.desc}`).join(' ')
        : '';

      const searchablePool = normalizeText(
        `${entity.name} ${level.shortTitle} ${entity.trono} ${entity.greeting} ${entity.colorName} ${entity.fundamento} ${entity.caracteristicas} ${entity.atuacao} ${entity.elementos} ${entity.mitologiaEgipcia || ''} ${entity.mitologiaGrega || ''} ${qualidadesText}`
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
        Nenhuma força espiritual encontrada para “<strong>${escapeHtml(query)}</strong>”. Tente termos como <em>mãe, pai, justiça, amor, prosperidade, ervas, vela</em> ou o nome de um Orixá.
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
          class="w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-black/5 dark:hover:bg-white/5 transition cursor-pointer"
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
  const btnToggleAmbient = document.getElementById('btn-toggle-ambient');
  if (btnToggleAmbient) {
    btnToggleAmbient.addEventListener('click', () => {
      state.ambientEnabled = !state.ambientEnabled;
      writeLocalStorage(STORAGE_KEY_AMBIENT, String(state.ambientEnabled));
      updateAmbientToggleUI();
      if (state.ambientEnabled) {
        startAmbientAnimation();
      } else {
        stopAmbientAnimation();
        if (ambientCtx) {
          ambientCtx.clearRect(0, 0, canvasWidth, canvasHeight);
        }
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAmbientAnimation();
    } else {
      startAmbientAnimation();
    }
  });

  window.addEventListener('resize', resizeAmbientCanvas, { passive: true });

  const btnOpenSearchHeader = document.getElementById('btn-open-search-header');
  if (btnOpenSearchHeader) {
    btnOpenSearchHeader.addEventListener('click', openSearchOverlay);
  }

  const btnCloseSearch = document.getElementById('btn-close-search');
  if (btnCloseSearch) {
    btnCloseSearch.addEventListener('click', closeSearchOverlay);
  }

  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearchOverlay();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  if (btnClearSearch && searchInput) {
    btnClearSearch.addEventListener('click', () => {
      searchInput.value = '';
      renderSearchResults('');
      searchInput.focus();
    });
  }

  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!searchInput) return;
      searchInput.value = chip.dataset.quickTerm || '';
      renderSearchResults(searchInput.value);
      searchInput.focus();
    });
  });

  if (searchResultsEl) {
    searchResultsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-level]');
      if (!btn) return;
      const lIdx = Number(btn.dataset.jumpLevel);
      const eIdx = Number(btn.dataset.jumpEntity);
      pendingSearchTerm = searchInput ? searchInput.value.trim() : '';
      closeSearchOverlay();
      navigateTo(lIdx, eIdx, true);
    });
  }

  if (verticalContainer) {
    verticalContainer.addEventListener('click', (e) => {
      const readBtn = e.target.closest('[data-read-entity]');
      if (readBtn) {
        openEntityModal(readBtn.dataset.readEntity);
      }
    });
  }

  window.addEventListener('beforeunload', stopNarration);
  window.addEventListener('pagehide', stopNarration);

  window.addEventListener('wheel', (e) => {
    if (!isAnyOverlayOpen()) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
    }
  }, { passive: false });

  const btnCloseModal = document.getElementById('btn-close-modal');
  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', closeEntityModal);
  }

  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeEntityModal();
    });
  }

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

  const navUp = document.getElementById('nav-up');
  if (navUp) {
    navUp.addEventListener('click', () => {
      if (isAnyOverlayOpen()) return;
      const prevLevel = Math.max(0, state.activeLevelIndex - 1);
      navigateTo(prevLevel, state.activeEntityIndexByLevel[prevLevel]);
    });
  }

  const navDown = document.getElementById('nav-down');
  if (navDown) {
    navDown.addEventListener('click', () => {
      if (isAnyOverlayOpen()) return;
      const nextLevel = Math.min(PYRAMID_LEVELS.length - 1, state.activeLevelIndex + 1);
      navigateTo(nextLevel, state.activeEntityIndexByLevel[nextLevel]);
    });
  }

  const navLeft = document.getElementById('nav-left');
  if (navLeft) {
    navLeft.addEventListener('click', () => {
      if (isAnyOverlayOpen()) return;
      const lIdx = state.activeLevelIndex;
      const prevEntity = Math.max(0, state.activeEntityIndexByLevel[lIdx] - 1);
      navigateTo(lIdx, prevEntity);
    });
  }

  const navRight = document.getElementById('nav-right');
  if (navRight) {
    navRight.addEventListener('click', () => {
      if (isAnyOverlayOpen()) return;
      const lIdx = state.activeLevelIndex;
      const maxE = PYRAMID_LEVELS[lIdx].entities.length - 1;
      const nextEntity = Math.min(maxE, state.activeEntityIndexByLevel[lIdx] + 1);
      navigateTo(lIdx, nextEntity);
    });
  }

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

async function initAppOrixas() {
  if (appOrixasInitialized) return;
  appOrixasInitialized = true;

  initAmbientParticles();
  updateAmbientToggleUI();
  startAmbientAnimation();
  bindEvents();

  try {
    PYRAMID_LEVELS = await carregarDadosOrixas();
    state.activeEntityIndexByLevel = PYRAMID_LEVELS.map(() => 0);
    state.currentEntity = PYRAMID_LEVELS[0].entities[0];

    renderPyramid();
    initMinimap();
    setupObservers();
    applyActiveEntity(0, 0);
  } catch (erro) {
    console.error('Erro ao inicializar appOrixas:', erro);
    renderErroCarregamentoOrixas(erro);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAppOrixas);
} else {
  initAppOrixas();
}