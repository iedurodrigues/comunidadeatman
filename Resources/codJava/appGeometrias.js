const GEOMETRIAS = [
  {
    id: 'merkabah',
    nome: 'Merkabah',
    subtitulo: 'O Veículo de Luz',
    corCentro: '#230b42',
    corBorda: '#120526',
    corBrilho: 'rgba(216, 180, 254, 0.85)',
    svg: `
      <svg id="svg-merkabah" class="geometry-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="merkGradUp" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5d0fe" />
            <stop offset="50%" stop-color="#c084fc" />
            <stop offset="100%" stop-color="#7e22ce" />
          </linearGradient>
          <linearGradient id="merkGradDown" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#a855f7" />
            <stop offset="50%" stop-color="#e879f9" />
            <stop offset="100%" stop-color="#4c1d95" />
          </linearGradient>
          <radialGradient id="merkFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(216, 180, 254, 0.25)" />
            <stop offset="100%" stop-color="rgba(126, 34, 206, 0.02)" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="176" stroke="url(#merkGradUp)" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="4 7" class="geo-center spin-cw-slow"/>
        <circle cx="200" cy="200" r="154" stroke="url(#merkGradDown)" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="14 6" class="geo-center spin-ccw-slow"/>
        <g id="merkabah-up" stroke="url(#merkGradUp)" stroke-width="1.8" stroke-linejoin="round">
          <polygon points="200,45 66,277 334,277" fill="url(#merkFill)"/>
          <line x1="200" y1="45" x2="200" y2="200" stroke-opacity="0.75"/>
          <line x1="66" y1="277" x2="200" y2="200" stroke-opacity="0.75"/>
          <line x1="334" y1="277" x2="200" y2="200" stroke-opacity="0.75"/>
        </g>

        <g id="merkabah-down" stroke="url(#merkGradDown)" stroke-width="1.8" stroke-linejoin="round">
          <polygon points="200,355 66,123 334,123" fill="url(#merkFill)"/>
          <line x1="200" y1="355" x2="200" y2="200" stroke-opacity="0.65" stroke-dasharray="3 3"/>
          <line x1="66" y1="123" x2="200" y2="200" stroke-opacity="0.65" stroke-dasharray="3 3"/>
          <line x1="334" y1="123" x2="200" y2="200" stroke-opacity="0.65" stroke-dasharray="3 3"/>
        </g>

        <g class="alignment-core">
          <circle cx="200" cy="200" r="18" fill="url(#merkFill)"/>
          <circle cx="200" cy="200" r="4.5" fill="#ffffff"/>
        </g>
      </svg>
    `,
    texto: [
      "Na tradição mística e teúrgica, a Merkabah (do hebraico 'carruagem' ou 'veículo') representa a união contrabalançada entre duas forças primordiais: o tetraedro que aponta para o alto, canalizando o fogo celeste e a consciência espiritual, e o tetraedro que aponta para baixo, ancorando a energia na matéria e na experiência encarnada.",
      "Durante os estados ampliados de consciência promovidos pelos rituais de Ayahuasca, a visualização ou percepção sutil dessa estrela tetraédrica atua como um campo de estabilização e proteção do corpo sutil, permitindo que a consciência navegue por esferas superiores sem perder o vínculo com seu eixo central."
    ]
  },
  {
    id: 'halo',
    nome: 'Halo',
    subtitulo: 'A Irradiação da Centelha',
    corCentro: '#3b2e0b',
    corBorda: '#241b05',
    corBrilho: 'rgba(253, 224, 71, 0.55)',
    svg: `
      <svg class="geometry-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="haloSpark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="35%" stop-color="#fef9c3" stop-opacity="0.85" />
            <stop offset="70%" stop-color="#fde047" stop-opacity="0.25" />
            <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="haloGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a" />
            <stop offset="50%" stop-color="#eab308" />
            <stop offset="100%" stop-color="#a16207" />
          </linearGradient>
          <linearGradient id="haloRainbow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f87171" stop-opacity="0.75" />
            <stop offset="20%" stop-color="#fbbf24" stop-opacity="0.75" />
            <stop offset="40%" stop-color="#34d399" stop-opacity="0.75" />
            <stop offset="60%" stop-color="#38bdf8" stop-opacity="0.75" />
            <stop offset="80%" stop-color="#818cf8" stop-opacity="0.75" />
            <stop offset="100%" stop-color="#e879f9" stop-opacity="0.75" />
          </linearGradient>
        </defs>
        <g class="geo-center spin-cw-slow">
          <circle cx="200" cy="200" r="162" stroke="url(#haloRainbow)" stroke-width="3.5" />
          <circle cx="200" cy="200" r="172" stroke="url(#haloRainbow)" stroke-width="0.9" stroke-opacity="0.45" stroke-dasharray="6 8" />
        </g>
        <g class="geo-center breathe-scale">
          <circle cx="200" cy="200" r="108" stroke="url(#haloGold)" stroke-width="2.4" />
          <circle cx="200" cy="200" r="98" stroke="url(#haloGold)" stroke-width="0.8" stroke-opacity="0.5" stroke-dasharray="2 6" />
        </g>
        <g class="geo-center spin-ccw-slow">
          <circle cx="200" cy="200" r="54" fill="url(#haloSpark)" />
          <circle cx="200" cy="200" r="44" stroke="#fef9c3" stroke-width="1" stroke-opacity="0.6" />
          <line x1="200" y1="168" x2="200" y2="232" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.75" />
          <line x1="168" y1="200" x2="232" y2="200" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.75" />
          <circle cx="200" cy="200" r="5" fill="#ffffff" />
        </g>
      </svg>
    `,
    texto: [
      "A Centelha Divina nunca se impõe, ela ocupa os espaços que foram liberados pelo próprio egoísmo a medida em que avançamos em nossos processos pessoais na busca por nos tornamos seres melhores. Entenda melhores não como quem nega o próprio desejo, mas como quem deixou de ser escravo dele.",
      "Muitas vezes, essa geometria se manifesta primeira/mente em um círculo que se projeta na matéria (círculo mágico traçado envolta de uma fogueira, por exemplo). A medida em que a meditação se torna lúcida e no prumo, o círculo se projeta em uma espiral que se manifesta em um formato de tubo (Serpentes que são vistas em consagrações) ou quando o corpo físico está apto a subir uma oitava, se manifesta em um formato de cone (pirâmide) para alinhar o corpo físico às necessidades da própria Centelha."
    ]
  },
  {
    id: 'arvore-da-vida',
    nome: 'Árvore da Vida',
    subtitulo: 'O Mapa da Criação Cabalística',
    corCentro: '#092d26',
    corBorda: '#051c17',
    corBrilho: 'rgba(110, 231, 183, 0.55)',
    svg: `
      <svg class="geometry-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kabPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef3c7" />
            <stop offset="50%" stop-color="#6ee7b7" />
            <stop offset="100%" stop-color="#059669" />
          </linearGradient>
          <radialGradient id="sephirahFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(254, 243, 199, 0.35)" />
            <stop offset="65%" stop-color="rgba(52, 211, 153, 0.16)" />
            <stop offset="100%" stop-color="rgba(6, 78, 59, 0.08)" />
          </radialGradient>
          <radialGradient id="tipharethHeart" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#fde68a" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#10b981" stop-opacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="176" stroke="url(#kabPathGrad)" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3 7" class="geo-center spin-cw-slow"/>
        <circle cx="200" cy="200" r="164" stroke="url(#kabPathGrad)" stroke-opacity="0.16" stroke-width="0.8" class="geo-center spin-ccw-slow"/>

        <g stroke="url(#kabPathGrad)" stroke-width="1.2" stroke-opacity="0.52">
          <line x1="200" y1="56" x2="268" y2="94" />
          <line x1="200" y1="56" x2="132" y2="94" />
          <line x1="200" y1="56" x2="200" y2="208" />
          <line x1="268" y1="94" x2="132" y2="94" />
          <line x1="268" y1="94" x2="268" y2="170" />
          <line x1="268" y1="94" x2="200" y2="208" />
          <line x1="132" y1="94" x2="132" y2="170" />
          <line x1="132" y1="94" x2="200" y2="208" />
          <line x1="268" y1="170" x2="132" y2="170" />
          <line x1="268" y1="170" x2="268" y2="246" />
          <line x1="268" y1="170" x2="200" y2="208" />
          <line x1="132" y1="170" x2="132" y2="246" />
          <line x1="132" y1="170" x2="200" y2="208" />
          <line x1="200" y1="208" x2="268" y2="246" />
          <line x1="200" y1="208" x2="132" y2="246" />
          <line x1="200" y1="208" x2="200" y2="284" />
          <line x1="268" y1="246" x2="132" y2="246" />
          <line x1="268" y1="246" x2="200" y2="284" />
          <line x1="268" y1="246" x2="200" y2="346" />
          <line x1="132" y1="246" x2="200" y2="284" />
          <line x1="132" y1="246" x2="200" y2="346" />
          <line x1="200" y1="284" x2="200" y2="346" />
        </g>

        <circle cx="200" cy="132" r="11" stroke="url(#kabPathGrad)" stroke-width="0.9" stroke-opacity="0.4" stroke-dasharray="2 3" />

        <g style="transform-origin: 200px 208px;" class="breathe-scale">
          <circle cx="200" cy="208" r="28" fill="url(#tipharethHeart)" />
        </g>

        <g stroke="url(#kabPathGrad)" stroke-width="1.6">
          <circle cx="200" cy="56" r="14" fill="url(#sephirahFill)" />
          <circle cx="268" cy="94" r="14" fill="url(#sephirahFill)" />
          <circle cx="132" cy="94" r="14" fill="url(#sephirahFill)" />
          <circle cx="268" cy="170" r="14" fill="url(#sephirahFill)" />
          <circle cx="132" cy="170" r="14" fill="url(#sephirahFill)" />
          <circle cx="200" cy="208" r="15" fill="url(#sephirahFill)" />
          <circle cx="268" cy="246" r="14" fill="url(#sephirahFill)" />
          <circle cx="132" cy="246" r="14" fill="url(#sephirahFill)" />
          <circle cx="200" cy="284" r="14" fill="url(#sephirahFill)" />
          <circle cx="200" cy="346" r="14" fill="url(#sephirahFill)" />
        </g>

        <g fill="#fef3c7" fill-opacity="0.85">
          <circle cx="200" cy="56" r="2.6" />
          <circle cx="268" cy="94" r="2.2" />
          <circle cx="132" cy="94" r="2.2" />
          <circle cx="268" cy="170" r="2.2" />
          <circle cx="132" cy="170" r="2.2" />
          <circle cx="200" cy="208" r="3" fill="#ffffff" />
          <circle cx="268" cy="246" r="2.2" />
          <circle cx="132" cy="246" r="2.2" />
          <circle cx="200" cy="284" r="2.2" />
          <circle cx="200" cy="346" r="2.6" />
        </g>
      </svg>
    `,
    texto: [
      "Na tradição cabalística e hermética, a Árvore da Vida (Etz Chaim) cartografa o processo pelo qual o Infinito Imanifestado se condensa em dez esferas de consciência — as Sephiroth — interligadas por vinte e dois caminhos de experiência. Organizada em três pilares, ela equilibra a expansão luminosa da Misericórdia à direita, a contenção estruturante do Rigor à esquerda e o eixo central da Consciência, que une a Coroa espiritual (Kether) ao Reino da matéria (Malkuth).",
      "No caminho do autoconhecimento e da teurgia, a Árvore funciona tanto como mapa de descida da Luz quanto como escada de ascensão interior. Ao atravessar o véu do inconsciente e harmonizar o coração solar (Tiphareth), o buscador compreende que cada desafio terreno corresponde a uma esfera a ser integrada, permitindo que a Centelha Divina se expresse com lucidez na vida encarnada."
    ]
  },
  {
    id: 'triqueta',
    nome: 'Triqueta',
    subtitulo: 'Abertura de Portais',
    corCentro: '#272a30',
    corBorda: '#14161a',
    corBrilho: 'rgba(203, 213, 225, 0.38)',
    svg: `
      <svg class="geometry-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="triqGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="50%" stop-color="#94a3b8" />
            <stop offset="100%" stop-color="#475569" />
          </linearGradient>
          <linearGradient id="triqGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="50%" stop-color="#64748b" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
          <radialGradient id="triqFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(241, 245, 249, 0.16)" />
            <stop offset="100%" stop-color="rgba(100, 116, 139, 0.02)" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="168" stroke="url(#triqGrad1)" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3 8" class="geo-center spin-cw-slow"/>
        <circle cx="200" cy="200" r="92" stroke="url(#triqGrad2)" stroke-width="1.7" class="geo-center spin-ccw-medium"/>

        <g class="geo-center breathe-scale" stroke="url(#triqGrad1)" stroke-width="2" stroke-linecap="round">
          <path d="M 200 58 C 268 120, 268 205, 200 245 C 132 205, 132 120, 200 58 Z" fill="url(#triqFill)"/>
          <path d="M 323 271 C 235 298, 162 256, 161 177 C 230 138, 303 180, 323 271 Z" fill="url(#triqFill)"/>
          <path d="M 77 271 C 97 180, 170 138, 239 177 C 238 256, 165 298, 77 271 Z" fill="url(#triqFill)"/>
        </g>

        <circle cx="200" cy="200" r="3.8" fill="#ffffff"/>
      </svg>
    `,
    texto: [
      "A Triqueta é um símbolo ancestral que expressa a indivisibilidade da tríade: corpo, alma e espírito; nascimento, morte e renascimento; passado, presente e futuro convergindo no eterno agora. Seus três arcos contínuos demonstram que nenhuma dimensão do ser existe isolada das demais.",
      "O círculo que a atravessa simboliza a eternidade e a unidade do Todo que contém as partes. Em nossas consagrações, ela é traçada para abrir os portais por onde as Falanges atravessam. No trabalho interno, a Triqueta convida à dissolução da dualidade conflituosa, revelando um terceiro ponto de síntese e equilíbrio silencioso no centro da mente."
    ]
  },
  {
    id: 'pentagrama-invertido',
    nome: 'Pentagrama Invertido',
    subtitulo: 'A Descida da Luz na Matéria',
    corCentro: '#3b0912',
    corBorda: '#22050b',
    corBrilho: 'rgba(251, 113, 133, 0.85)',
    svg: `
      <svg id="svg-pentagrama" class="geometry-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pentGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fda4af" />
            <stop offset="45%" stop-color="#f43f5e" />
            <stop offset="100%" stop-color="#9f1239" />
          </linearGradient>
          <linearGradient id="pentGradInner" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#fb7185" />
            <stop offset="50%" stop-color="#fecdd3" />
            <stop offset="100%" stop-color="#881337" />
          </linearGradient>
          <radialGradient id="pentFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(244, 63, 94, 0.25)" />
            <stop offset="100%" stop-color="rgba(136, 19, 55, 0.02)" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="174" stroke="url(#pentGradMain)" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="2 6" class="geo-center spin-ccw-slow"/>
        <circle cx="200" cy="200" r="155" stroke="url(#pentGradMain)" stroke-opacity="0.55" stroke-width="1.6"/>
        <g id="pentagrama-star">
          <polygon 
            points="200,355 109,75 347,248 53,248 291,75" 
            stroke="url(#pentGradMain)" 
            stroke-width="1.9" 
            stroke-linejoin="round"
            fill="url(#pentFill)"
          />
        </g>

        <g id="pentagrama-inner">
          <polygon 
            points="200,248 154,215 172,161 228,161 246,215" 
            stroke="url(#pentGradInner)" 
            stroke-width="1.3"
            fill="url(#pentFill)"
          />
        </g>

        <g class="alignment-core">
          <circle cx="200" cy="200" r="16" fill="url(#pentFill)"/>
          <circle cx="200" cy="200" r="4.5" fill="#ffffff"/>
        </g>
      </svg>
    `,
    texto: [
      "Sob a ótica da teurgia e da filosofia hermética, o Pentagrama Invertido - com seu vértice principal voltado para baixo - não carrega conotações profanas, mas representa o movimento de encarnação do Espírito: a Centelha Divina (o quinto elemento) mergulhando conscientemente nas profundezas da matéria e do inconsciente.",
      "Nos caminhos visionários da floresta, essa geometria simboliza a coragem de descer às raízes da própria sombra e da terra para transmutá-las. Em nossas consagrações, elas são ancoradas por Falanges da Esquerda (Exus e Pomba Giras). É o lembrete de que a verdadeira iluminação não consiste em fugir do mundo físico, mas em imantar a matéria com a própria Centelha."
    ]
  },
  {
    id: 'lua-triplice',
    nome: 'Lua Tríplice',
    subtitulo: 'As Três Faces do Sagrado Feminino',
    corCentro: '#0d234d',
    corBorda: '#07142e',
    corBrilho: 'rgba(147, 197, 253, 0.55)',
    svg: `
      <svg class="geometry-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="moonSilver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="50%" stop-color="#ddd6fe" />
            <stop offset="100%" stop-color="#818cf8" />
          </linearGradient>
          <radialGradient id="moonCoreFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(221, 214, 254, 0.28)" />
            <stop offset="70%" stop-color="rgba(129, 140, 248, 0.08)" />
            <stop offset="100%" stop-color="rgba(30, 27, 75, 0.02)" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="176" stroke="url(#moonSilver)" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3 7" class="geo-center spin-cw-slow"/>
        <circle cx="200" cy="200" r="160" stroke="url(#moonSilver)" stroke-opacity="0.18" stroke-width="0.8" class="geo-center spin-ccw-slow"/>
        <path d="M 122 126 A 74 74 0 1 0 122 274 A 34 74 0 1 1 122 126 Z" 
              stroke="url(#moonSilver)" stroke-width="1.8" stroke-linejoin="round" fill="url(#moonCoreFill)" />
        <g class="geo-center breathe-scale">
          <circle cx="200" cy="200" r="68" stroke="url(#moonSilver)" stroke-width="2" fill="url(#moonCoreFill)" />
          <circle cx="200" cy="200" r="56" stroke="url(#moonSilver)" stroke-width="0.8" stroke-opacity="0.45" stroke-dasharray="2 5" />
          <circle cx="200" cy="200" r="4" fill="#ffffff" />
        </g>
        <path d="M 278 126 A 74 74 0 1 1 278 274 A 34 74 0 1 0 278 126 Z" 
              stroke="url(#moonSilver)" stroke-width="1.8" stroke-linejoin="round" fill="url(#moonCoreFill)" />
      </svg>
    `,
    texto: [
      "A Lua Tríplice sintetiza o movimento contínuo da natureza e da psique através das suas três fases visíveis: a Lua Crescente, que simboliza o despertar, o impulso criativo e a abertura de novos caminhos; a Lua Cheia, que representa a plenitude, a iluminação da consciência e a manifestação total da força vital; e a Lua Minguante, que expressa o recolhimento, a sabedoria ancestral e o desapego necessário para que o ciclo se renove.",
      "Nos trabalhos espirituais e de autoconhecimento, essa geometria convida à harmonização com os ritmos internos e emocionais. Assim como os astros alternam expansão e silêncio sem resistência, contemplar a tríade lunar lembra que cada fase da existência possui sua função sagrada na maturação da alma."
    ]
  }
];

const slider = document.getElementById('slider');
const dotsContainer = document.getElementById('dots');
const cosmosBg = document.getElementById('cosmos-bg');
const swipeHint = document.getElementById('swipe-hint');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const btnAudioPlayer = document.getElementById('btn-audio-player');

let currentIndex = 0;
let themeColorTimeout = null;
let textoAtualParaLeitura = '';
let executandoAudio = false;
let audioPausado = false;
let falaAtual = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

GEOMETRIAS.forEach((geo, index) => {
  const slide = document.createElement('section');
  slide.className = `slide ${index === 0 ? 'is-active' : ''}`;
  slide.dataset.index = index;

  slide.innerHTML = `
    <div class="geometry-wrapper">
      ${geo.svg}
    </div>
    <button class="read-trigger" data-index="${index}">
      leia sobre ${geo.nome.toLowerCase()}
    </button>
  `;
  slider.appendChild(slide);

  const dot = document.createElement('div');
  dot.className = `dot ${index === 0 ? 'active' : ''}`;
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

let themeColorMeta = document.querySelector('meta[name="theme-color"]');
if (!themeColorMeta) {
  themeColorMeta = document.createElement('meta');
  themeColorMeta.name = 'theme-color';
  document.head.appendChild(themeColorMeta);
}

function atualizarCorNavegador(corHex) {
  document.documentElement.style.backgroundColor = corHex;
  document.body.style.backgroundColor = corHex;
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', corHex);
  }
  clearTimeout(themeColorTimeout);
  themeColorTimeout = setTimeout(() => {
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', '');
      themeColorMeta.setAttribute('content', corHex);
    }
  }, 60);
}

function updateTheme(index) {
  if (index < 0 || index >= GEOMETRIAS.length) return;
  currentIndex = index;
  const geo = GEOMETRIAS[index];

  cosmosBg.style.setProperty('--bg-color-1', geo.corCentro);
  cosmosBg.style.setProperty('--bg-color-2', geo.corBorda);
  document.documentElement.style.setProperty('--accent-glow', geo.corBrilho);
  atualizarCorNavegador(geo.corBorda);

  slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
  dots.forEach((d, i) => d.classList.toggle('active', i === index));

  if (index > 0 && swipeHint) {
    swipeHint.style.opacity = '0';
  }
}

function goToSlide(index) {
  slider.scrollTo({
    left: index * window.innerWidth,
    behavior: 'smooth'
  });
}

slider.addEventListener('scroll', () => {
  const index = Math.round(slider.scrollLeft / window.innerWidth);
  if (index !== currentIndex) {
    updateTheme(index);
  }
}, { passive: true });

let isDown = false;
let startX;
let scrollLeft;
let hasDragged = false;

slider.addEventListener('mousedown', (e) => {
  if (e.target.closest('.read-trigger')) {
    hasDragged = false;
    return;
  }
  isDown = true;
  hasDragged = false;
  slider.classList.add('grabbing');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  if (!isDown) return;
  isDown = false;
  slider.classList.remove('grabbing');
  snapToNearest();
});

slider.addEventListener('mouseup', () => {
  if (!isDown) return;
  isDown = false;
  slider.classList.remove('grabbing');
  snapToNearest();
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 1.4;
  if (Math.abs(walk) > 15) hasDragged = true;
  slider.scrollLeft = scrollLeft - walk;
});

function snapToNearest() {
  const targetIndex = Math.round(slider.scrollLeft / window.innerWidth);
  goToSlide(targetIndex);
}

window.addEventListener('keydown', (e) => {
  if (modal.classList.contains('open')) {
    if (e.key === 'Escape') closeModal();
    return;
  }
  if (e.key === 'ArrowRight') goToSlide(Math.min(currentIndex + 1, GEOMETRIAS.length - 1));
  if (e.key === 'ArrowLeft') goToSlide(Math.max(currentIndex - 1, 0));
});

slider.addEventListener('click', (e) => {
  const btn = e.target.closest('.read-trigger');
  if (!btn) return;
  const index = parseInt(btn.dataset.index, 10);
  openModal(index);
});

function pararAudio() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  falaAtual = null;
  executandoAudio = false;
  audioPausado = false;
  if (btnAudioPlayer) {
    btnAudioPlayer.textContent = 'Ouvir';
  }
}

function limparHtmlParaLeitura(conteudo) {
  const tratado = String(conteudo || '')
    .replace(/<\/p>/gi, '. ')
    .replace(/<br\s*\/?>/gi, '. ')
    .replace(/<[^>]*>/g, ' ');
  const decodificador = document.createElement('textarea');
  decodificador.innerHTML = tratado;
  return decodificador.value
    .replace(/["“”«»]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function controlarAudio() {
  if (!window.speechSynthesis) {
    alert('Desculpe, o seu dispositivo não suporta a leitura de texto em voz alta.');
    return;
  }

  if (executandoAudio && !audioPausado) {
    window.speechSynthesis.pause();
    audioPausado = true;
    btnAudioPlayer.textContent = 'Retomar';
    return;
  }

  if (executandoAudio && audioPausado) {
    window.speechSynthesis.resume();
    audioPausado = false;
    btnAudioPlayer.textContent = 'Pausar';
    return;
  }

  window.speechSynthesis.cancel();
  const textoPuro = limparHtmlParaLeitura(textoAtualParaLeitura);
  const fala = new SpeechSynthesisUtterance(textoPuro);
  falaAtual = fala;
  fala.lang = 'pt-BR';
  fala.rate = 1.0;

  fala.onend = () => {
    falaAtual = null;
    executandoAudio = false;
    audioPausado = false;
    btnAudioPlayer.textContent = 'Ouvir';
  };

  fala.onerror = () => {
    falaAtual = null;
    executandoAudio = false;
    audioPausado = false;
    btnAudioPlayer.textContent = 'Ouvir';
  };

  window.speechSynthesis.speak(fala);
  executandoAudio = true;
  audioPausado = false;
  btnAudioPlayer.textContent = 'Pausar';
}

btnAudioPlayer.addEventListener('click', controlarAudio);
window.addEventListener('beforeunload', pararAudio);

function openModal(index) {
  pararAudio();
  const geo = GEOMETRIAS[index];
  modalSubtitle.textContent = geo.subtitulo;
  modalTitle.textContent = geo.nome;
  modalBody.innerHTML = geo.texto.map(paragrafo => `<p>${paragrafo}</p>`).join('');
  textoAtualParaLeitura = `${geo.nome}. ${geo.subtitulo}. ${geo.texto.join(' ')}`;
  modalBody.scrollTop = 0;
  modal.classList.add('open');
  atualizarCorNavegador(geo.corBorda);
}

function closeModal() {
  pararAudio();
  modal.classList.remove('open');
  const geoAtual = GEOMETRIAS[currentIndex];
  if (geoAtual) {
    atualizarCorNavegador(geoAtual.corBorda);
    setTimeout(() => {
      atualizarCorNavegador(geoAtual.corBorda);
    }, 420); 
  }
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

updateTheme(0);

const svgMerkabah = document.getElementById('svg-merkabah');
const merkUp = document.getElementById('merkabah-up');
const merkDown = document.getElementById('merkabah-down');
const svgPentagrama = document.getElementById('svg-pentagrama');
const pentStar = document.getElementById('pentagrama-star');
const pentInner = document.getElementById('pentagrama-inner');

function createAlignmentController(options) {
  return {
    angle: 0,
    state: 'aligned',
    timer: 0,
    pauseDuration: options.pauseDuration || 3500,
    speed: options.speed || 0.035,
    targetStep: options.targetStep || 180,
    nextTarget: options.targetStep || 180,
    onUpdate: options.onUpdate
  };
}

const merkabahCtrl = createAlignmentController({
  pauseDuration: 3500,
  speed: 0.042,
  targetStep: 180,
  onUpdate: (angle, isAligned) => {
    merkUp.setAttribute('transform', `rotate(${angle} 200 200)`);
    merkDown.setAttribute('transform', `rotate(${-angle} 200 200)`);
    svgMerkabah.classList.toggle('is-aligned', isAligned);
  }
});

const pentagramaCtrl = createAlignmentController({
  pauseDuration: 3500,
  speed: 0.048,
  targetStep: 360,
  onUpdate: (angle, isAligned) => {
    pentStar.setAttribute('transform', `rotate(${angle} 200 200)`);
    pentInner.setAttribute('transform', `rotate(${-angle} 200 200)`);
    svgPentagrama.classList.toggle('is-aligned', isAligned);
  }
});

merkabahCtrl.onUpdate(0, true);
pentagramaCtrl.onUpdate(0, true);

function stepController(ctrl, dt) {
  if (ctrl.state === 'aligned') {
    ctrl.timer += dt;
    if (ctrl.timer >= ctrl.pauseDuration) {
      ctrl.state = 'moving';
      ctrl.timer = 0;
    }
  } else {
    ctrl.angle += ctrl.speed * dt;
    if (ctrl.angle >= ctrl.nextTarget) {
      ctrl.angle = ctrl.nextTarget % 360;
      ctrl.nextTarget = ctrl.angle + ctrl.targetStep;
      ctrl.state = 'aligned';
      ctrl.timer = 0;
      ctrl.onUpdate(ctrl.angle, true);
    } else {
      ctrl.onUpdate(ctrl.angle, false);
    }
  }
}

let lastTimestamp = performance.now();
function animateGeometries(now) {
  const dt = Math.min(now - lastTimestamp, 100);
  lastTimestamp = now;
  if (!prefersReducedMotion && !document.hidden && !modal.classList.contains('open')) {
    const activeGeo = GEOMETRIAS[currentIndex];
    if (activeGeo) {
      if (activeGeo.id === 'merkabah') {
        stepController(merkabahCtrl, dt);
      } else if (activeGeo.id === 'pentagrama-invertido') {
        stepController(pentagramaCtrl, dt);
      }
    }
  }

  requestAnimationFrame(animateGeometries);
}

requestAnimationFrame(animateGeometries);

const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let starfieldWidth = 0;
let starfieldHeight = 0;
let resizeTimeout;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  starfieldWidth = window.innerWidth;
  starfieldHeight = Math.max(window.innerHeight, canvas.offsetHeight || window.innerHeight + 80);
  canvas.width = Math.floor(starfieldWidth * dpr);
  canvas.height = Math.floor(starfieldHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  initStars();
}

function initStars() {
  const isMobile = starfieldWidth <= 768;
  const divisor = isMobile ? 16000 : 9000;
  const count = Math.floor((starfieldWidth * starfieldHeight) / divisor);

  stars = Array.from({ length: count }, () => ({
    x: Math.random() * starfieldWidth,
    y: Math.random() * starfieldHeight,
    radius: Math.random() * 1.3 + 0.2,
    alpha: Math.random() * 0.8 + 0.2,
    speed: Math.random() * 0.15 + 0.03,
    twinkleSpeed: Math.random() * 0.015 + 0.005,
    twinkleDir: Math.random() > 0.5 ? 1 : -1
  }));
}

function animateStars() {
  if (!prefersReducedMotion && !document.hidden && !modal.classList.contains('open')) {
    ctx.clearRect(0, 0, starfieldWidth, starfieldHeight);
    for (const star of stars) {
      star.y -= star.speed;
      if (star.y < 0) {
        star.y = starfieldHeight;
        star.x = Math.random() * starfieldWidth;
      }

      star.alpha += star.twinkleSpeed * star.twinkleDir;
      if (star.alpha >= 0.95 || star.alpha <= 0.15) {
        star.twinkleDir *= -1;
      }

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      ctx.fill();
    }
  }
  requestAnimationFrame(animateStars);
}

window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(resizeCanvas, 200);
});

resizeCanvas();
if (prefersReducedMotion) {
  ctx.clearRect(0, 0, starfieldWidth, starfieldHeight);
  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();
  }
} else {
  animateStars();
}
