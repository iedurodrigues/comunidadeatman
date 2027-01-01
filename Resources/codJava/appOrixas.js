let ultimaCorAplicada = '';
let isProgrammaticScroll = false;
let programmaticScrollToken = 0;
let openModalTimer = null;
let appOrixasInitialized = false;

const STORAGE_KEY_AMBIENT = 'atman_ambient_enabled';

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

const PYRAMID_LEVELS = [
  {
    id: 'nivel-1',
    shortTitle: 'Ápice',
    fullTitle: 'Ápice da Pirâmide • Irradiação Branca',
    description: 'A fonte primordial da Criação, onde habitam os Orixás Funfuns e a Mãe Divina.',
    entities: [
      {
        id: 'funfuns-mae-divina',
        name: 'Orixás Funfuns e a Mãe Divina',
        trono: 'Criação e Ancestralidade',
        greeting: 'Exê Babá / Saravá a Criação',
        colorName: 'Branco Cristalino & Luz Dourada Pálida',
        bgColor: '#F8FAFC',
        bgGradient: 'radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.96) 0%, rgba(254, 249, 195, 0.32) 48%, transparent 82%), linear-gradient(135deg, #FFFFFF 0%, #E2E8F0 52%, #FEF3C7 100%)',
        isLight: true,
        svgType: 'apex-crown',
        fundamento: 'No ápice da pirâmide sagrada reside a fonte primordial de Olorum (Olodumare, Deus Supremo), cuja primeira emanação se manifesta através dos Orixás Funfuns (senhores do branco e da criação, como Obatalá, Oxalufã e Odudua) em união eterna com a Mãe Divina, o princípio gerador e acolhedor de toda a existência.',
        caracteristicas: 'Representam a paz absoluta, a pureza espiritual, a concepção da vida, o silêncio criador e o equilíbrio original antes de qualquer divisão. São a síntese de todas as cores e vibrações que se desdobram nos níveis inferiores da pirâmide.',
        atuacao: 'Irradiam serenidade, harmonia cósmica, amparo maternal e paternal divino, sustentando toda a estrutura espiritual dos espaços e elevando a consciência humana rumo à luz e à caridade.',
        elementos: 'Dia: Sexta-feira • Chakras: Coronário (luz primordial) e Estrela da Alma (unidade) • Cor: Branco Puro • Vela: Branca • Ponto de força: O infinito dos céus e o altar • Elemento: Éter / Luz Primordial',
        mitologiaEgipcia: 'Ptah e Nut',
        mitologiaGrega: 'Urano e Gaia',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Mãe Divina', desc: 'O útero cósmico universal, princípio feminino acolhedor que dá forma à criação.' },
          { nome: 'Obatalá / Oxalá', desc: 'Grande pai da criação da forma humana, da paz e da pureza espiritual.' },
          { nome: 'Odudua', desc: 'Divindade primordial ligada à criação da terra, da ancestralidade e do equilíbrio cósmico.' },
          { nome: 'Olorum (Olodumare)', desc: 'A fonte suprema e incriada de toda a existência, de onde emanam os Orixás Funfuns.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-2',
    shortTitle: 'Orixás Universais',
    fullTitle: 'Orixás Universais • Irradiação e Expansão',
    description: 'Os Tronos da Criação que irradiam e expandem as qualidades divinas no cosmos.',
    entities: [
      {
        id: 'oxala',
        name: 'Oxalá',
        trono: 'Sabedoria',
        greeting: 'Exê Babá',
        colorName: 'Branco Perolado & Celeste Suave',
        bgColor: '#F1F5F9',
        bgGradient: 'radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.95) 0%, rgba(224, 242, 254, 0.45) 55%, transparent 85%), linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 48%, #BAE6FD 100%)',
        isLight: true,
        svgType: 'oxala',
        fundamento: 'Oxalá é o Trono Masculino da Fé, o grande pai da humanidade e regente da religiosidade, da paz e da congregação espiritual. Sua irradiação cristalina sustenta a crença no Criador e desperta a espiritualidade em todos os seres.',
        caracteristicas: 'Serenidade, paciência, sabedoria ancestral, misericórdia, pureza de intenções e firmeza silenciosa. Manifesta-se tanto na jovialidade luminosa de Oxaguiã quanto na sabedoria pausada de Oxalufã.',
        atuacao: 'Acalma mentes aflitas, fortalece a fé vacilante, promove a reconciliação, limpa energias densas com sua luz branca e guia os passos na senda do bem e da retidão.',
        elementos: 'Dia: Sexta-feira • Chakras: Coronário (fé e conexão divina) • Cor: Branco • Vela: Branca • Ponto de força: Campos abertos e montes elevados • Ervas: Boldo (Tapete de Oxalá), manjericão branco, alecrim',
        mitologiaEgipcia: 'Atum-Rá',
        mitologiaGrega: 'Zeus (Soberania)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Itê', desc: 'Manifestação ligada à firmeza do culto, aos fundamentos sagrados e à elevação da fé.' },
          { nome: 'Olocum / Oromilá', desc: 'Qualidades ligadas à contemplação, à visão espiritual e à serenidade dos céus.' },
          { nome: 'Oxaguiã', desc: 'Aspecto jovem e guerreiro, portador do pilão, traz impulso renovador, coragem e retidão.' },
          { nome: 'Oxalufã', desc: 'Aspecto idoso e sereno de Oxalá, ligado à paciência, à sabedoria ancestral e à paz profunda.' }
        ]
      },
      {
        id: 'oxum',
        name: 'Oxum',
        trono: 'Amor',
        greeting: 'Ora Iê Iê',
        colorName: 'Rosa Pastel & Dourado Rosé',
        bgColor: '#FBCFE8',
        bgGradient: 'radial-gradient(circle at 50% 35%, rgba(254, 240, 138, 0.45) 0%, rgba(251, 207, 232, 0.4) 55%, transparent 85%), linear-gradient(135deg, #FCE7F3 0%, #F9A8D4 52%, #FDE68A 100%)',
        isLight: true,
        svgType: 'oxum',
        fundamento: 'Mamãe Oxum rege o Trono Feminino do Amor Divino, da união, da sensibilidade e da fertilidade espiritual e material. É a senhora das águas doces que nutrem a vida.',
        caracteristicas: 'Doçura, acolhimento, beleza interior, diplomacia, intuição aguçada, prosperidade afetiva e delicadeza que dissolve durezas sem precisar de violência.',
        atuacao: 'Harmoniza relacionamentos e famílias, cura feridas emocionais profundas, desperta o amor-próprio, abençoa a gestação de projetos e vidas e traz abundância.',
        elementos: 'Dia: Sábado • Chakras: Cardíaco (afeto) • Cor: Rosa / Dourado • Vela: Rosa, Amarela ou Branca • Ponto de força: Cachoeiras e rios de água doce • Ervas: Erva-doce, camomila, calêndula, pétalas de rosa',
        mitologiaEgipcia: 'Hathor (Amor)',
        mitologiaGrega: 'Afrodite (Amor)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Abalô', desc: 'Aspecto mais velho e sábio, senhora da paciência, da cura afetiva profunda e dos conselhos serenos.' },
          { nome: 'Apará / Opará', desc: 'A mais jovem e guerreira, carrega o abebê e a espada; atua na defesa do amor e na coragem emocional.' },
          { nome: 'Care / Karê', desc: 'Manifestação ligada à firmeza maternal, à fecundidade e à sustentação dos projetos de vida.' },
          { nome: 'Ipondá', desc: 'Regente da intuição aguçada, da beleza radiante e dos caminhos de prosperidade e abundância.' },
          { nome: 'Pandá', desc: 'Ligada à diplomacia, à doçura acolhedora e à harmonia nos lares e relacionamentos.' }
        ]
      },
      {
        id: 'oxossi',
        name: 'Oxóssi',
        trono: 'Conhecimento',
        greeting: 'Okê Arô',
        colorName: 'Verde Mata & Esmeralda',
        bgColor: '#15803D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(74, 222, 128, 0.32) 0%, rgba(21, 128, 61, 0.25) 55%, transparent 85%), linear-gradient(135deg, #064E3B 0%, #15803D 52%, #10B981 100%)',
        isLight: false,
        svgType: 'oxossi',
        fundamento: 'Pai Oxóssi é o Trono Masculino do Conhecimento, o caçador de uma flecha só que busca a verdade, o aprendizado, a expansão da consciência e o sustento da vida.',
        caracteristicas: 'Foco, precisão, curiosidade intelectual, agilidade, fartura, conexão profunda com a natureza e respeito às ervas sagradas.',
        atuacao: 'Abre caminhos para os estudos, inspira pesquisadores e buscadores da verdade, traz fartura para o lar e ensina o poder curativo das folhas e matas.',
        elementos: 'Dia: Quinta-feira • Chakras: Frontal (foco e discernimento) • Cor: Verde • Vela: Verde • Ponto de força: Matas e florestas virgens • Ervas: Jurema, samambaia, guiné, eucalipto, abre-caminho',
        mitologiaEgipcia: 'Neith (Caça) e Thoth (Conhecimento)',
        mitologiaGrega: 'Ártemis e Apolo',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Odé Daná-Daná', desc: 'Ligado ao discernimento ágil, à clareza mental e à precisão nos objetivos.' },
          { nome: 'Odé Ibualama', desc: 'Aspecto ligado à força ancestral das matas fechadas e à profundidade do conhecimento espiritual.' },
          { nome: 'Odé Inlé / Erinlé', desc: 'Caçador e pescador sagrado, une a força das florestas à fluidez das águas e à cura.' },
          { nome: 'Odé Mutalambo', desc: 'Manifestação de tradição banta associada à caça, à fartura e à guarda das matas.' },
          { nome: 'Odé Otin', desc: 'Associado à fartura, à prosperidade do sustento e à proteção dos buscadores da verdade.' }
        ]
      },
      {
        id: 'logun-ede',
        name: 'Logun-Edé',
        trono: 'Abundância',
        greeting: 'Logun Ô! / Locirê Logun!',
        colorName: 'Azul Turquesa & Dourado Esmeralda',
        bgColor: '#0D9488',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(253, 224, 71, 0.34) 0%, rgba(13, 148, 136, 0.28) 55%, transparent 85%), linear-gradient(135deg, #064E3B 0%, #0D9488 52%, #0284C7 100%)',
        isLight: false,
        svgType: 'logun-ede',
        fundamento: 'Logun-Edé é o Orixá jovem e encantador, filho de Oxóssi e Oxum, que reúne em si a força do Conhecimento das matas e a doçura do Amor das águas doces. Representa a harmonia entre razão e sensibilidade, caça e pesca, expansão intelectual e prosperidade afetiva.',
        caracteristicas: 'Beleza radiante, jovialidade, inteligência estratégica, diplomacia natural, abundância, destreza e equilíbrio entre polaridades complementares.',
        atuacao: 'Desperta a criatividade e o encantamento pela vida, harmoniza escolhas difíceis entre razão e emoção, atrai prosperidade fluida e fortalece o aprendizado com leveza.',
        elementos: 'Dia: Quinta-feira / Sábado • Chakras: Cardíaco (afeto e encanto) e Frontal (foco) • Cor: Azul Turquesa e Amarelo Ouro • Vela: Azul Turquesa, Verde ou Dourada • Ponto de força: Cachoeiras cercadas de mata • Ervas: Alfazema, erva-doce, samambaia, calêndula, louro',
        mitologiaEgipcia: 'Hórus Jovem e Hathor',
        mitologiaGrega: 'Apolo e Ártemis',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Edé da Mata', desc: 'Aspecto mais ligado ao pai Oxóssi, voltado à caça sagrada, ao foco e ao conhecimento.' },
          { nome: 'Edé das Águas', desc: 'Aspecto mais ligado à mãe Oxum, voltado ao encanto, à sensibilidade, à beleza e à fartura.' }
        ]
      },
      {
        id: 'xango',
        name: 'Xangô',
        trono: 'Justiça',
        greeting: 'Kaô Kabecilê',
        colorName: 'Marrom Terra, Cobre & Âmbar',
        bgColor: '#78350F',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(245, 158, 11, 0.32) 0%, rgba(146, 64, 14, 0.25) 55%, transparent 85%), linear-gradient(135deg, #451A03 0%, #78350F 52%, #B45309 100%)',
        isLight: false,
        svgType: 'xango',
        fundamento: 'Pai Xangô é o Trono Masculino da Justiça Divina, da razão, do equilíbrio cármico e da retidão moral. Com seu machado de dois gumes (Oxê), pesa cada ato com imparcialidade.',
        caracteristicas: 'Nobreza, liderança justa, discernimento, senso de responsabilidade, coragem diante da verdade e estabilidade inabalável como as pedreiras.',
        atuacao: 'Equilibra situações injustas, traz clareza para decisões difíceis, cobra responsabilidade espiritual e sustenta quem age com honestidade e honra.',
        elementos: 'Dia: Quarta-feira • Chakras: Cardíaco (firmeza) • Cor: Marrom • Vela: Marrom ou Branca • Ponto de força: Pedreiras e montanhas • Ervas: Levante, quebra-pedra, folha da fortuna, manjericão roxo',
        mitologiaEgipcia: 'Maat e Osíris (Julgamento)',
        mitologiaGrega: 'Zeus (Ordem) e Têmis',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Afonjá', desc: 'Rei de Oyó, símbolo da nobreza, da liderança moral e da retidão inegociável.' },
          { nome: 'Aganju', desc: 'Aspecto ligado à firmeza da terra, aos vulcões e à força inabalável da justiça ancestral.' },
          { nome: 'Airá', desc: 'Qualidade ligada ao branco e à paz, atua na mediação justa e na sabedoria serena.' },
          { nome: 'Baru', desc: 'Mais dinâmico e guerreiro, age com rapidez diante de injustiças e demandas urgentes.' },
          { nome: 'Kaô', desc: 'Falange muito evocada na Umbanda para equilíbrio cármico, clareza e julgamento justo.' }
        ]
      },
      {
        id: 'ogum',
        name: 'Ogum',
        trono: 'Lei',
        greeting: 'Ogunhê',
        colorName: 'Azul Royal & Índigo',
        bgColor: '#1D4ED8',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(96, 165, 250, 0.34) 0%, rgba(29, 78, 216, 0.25) 55%, transparent 85%), linear-gradient(135deg, #1E1B4B 0%, #1D4ED8 52%, #2563EB 100%)',
        isLight: false,
        svgType: 'ogum',
        fundamento: 'Pai Ogum é o Trono Masculino da Lei Divina, o comandante das milícias celestes que ordena os caminhos, protege os justos e corta as demandas contrárias à ordem cósmica.',
        caracteristicas: 'Determinação, coragem, retidão, espírito desbravador, disciplina, lealdade e iniciativa para vencer obstáculos.',
        atuacao: 'Abre estradas fechadas, defende contra ataques espirituais, impulsiona o trabalho e a conquista de objetivos e mantém a ordem dentro e fora dos espaços.',
        elementos: 'Dia: Terça-feira • Chakras: Plexo Solar (ação e vontade) • Cor: Azul Royal / Vermelho • Vela: Azul Escuro ou Vermelha • Ponto de força: Estradas, caminhos e campos abertos • Ervas: Espada-de-São-Jorge, aroeira, vence-demanda, carqueja',
        mitologiaEgipcia: 'Hórus',
        mitologiaGrega: 'Ares e Atena (Estratégia)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Beira-Mar', desc: 'Guardião das praias e do encontro entre a terra e as águas, protege contra ataques e traz firmeza.' },
          { nome: 'Iara', desc: 'União da força da Lei com a doçura das águas doces, abrindo caminhos com equilíbrio emocional.' },
          { nome: 'Lei / Ronda', desc: 'Sustenta a ordem espiritual nos terreiros, nos lares e nas estradas de quem caminha na retidão.' },
          { nome: 'Megê', desc: 'Ligado às almas e ao campo santo, atua no ordenamento espiritual e na proteção contra obsessores.' },
          { nome: 'Rompe-Mato', desc: 'Desbravador das florestas e estradas fechadas, abre rumos profissionais e espirituais.' },
          { nome: 'Sete Espadas', desc: 'Guerreiro de defesa e corte energético, atua nos sete sentidos da vida contra bloqueios.' },
          { nome: 'Xoroquê', desc: 'Atua na fronteira entre a Lei e a Esquerda (encontro com Exu), cortando demandas densas.' }
        ]
      },
      {
        id: 'obaluae',
        name: 'Obaluaê',
        trono: 'Evolução',
        greeting: 'Atotô',
        colorName: 'Violeta & Ametista Profundo',
        bgColor: '#7C3AED',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(192, 132, 252, 0.34) 0%, rgba(109, 40, 217, 0.25) 55%, transparent 85%), linear-gradient(135deg, #2E1065 0%, #6D28D9 52%, #8B5CF6 100%)',
        isLight: false,
        svgType: 'obaluae',
        fundamento: 'Pai Obaluaê é o Trono Masculino da Evolução e da Transmutação, o senhor da passagem entre planos, da cura profunda do corpo e do espírito e do amadurecimento da alma.',
        caracteristicas: 'Sabedoria silenciosa, compaixão pelo sofrimento humano, resiliência, profundidade espiritual e poder de transformar dor em aprendizado.',
        atuacao: 'Auxilia na cura de enfermidades físicas e espirituais, transmuta cargas densas, ampara os espíritos em transição e guia o crescimento evolutivo.',
        elementos: 'Dia: Segunda-feira • Chakras: Básico (cura celular e vitalidade) • Cor: Violeta / Branco e Preto • Vela: Violeta ou Bicolor Branca e Preta • Ponto de força: Cruzeiro das almas e terra úmida • Ervas: Sabugueiro, erva-de-bicho, velame, barbatimão',
        mitologiaEgipcia: 'Anúbis e Imhotep',
        mitologiaGrega: 'Asclépio',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Jagun / Ajagun', desc: 'Aspecto mais guerreiro e vigilante, ligado à proteção contra pestes espirituais e desequilíbrios.' },
          { nome: 'Sapatá', desc: 'Tradição Jeje associada à soberania sobre a terra, ao amadurecimento e à renovação da vida.' },
          { nome: 'Xapanã', desc: 'Senhor da cura, da transformação e da transmutação de enfermidades físicas e espirituais.' }
        ]
      },
      {
        id: 'iemanja',
        name: 'Iemanjá',
        trono: 'Geração',
        greeting: 'Adoci Yabá',
        colorName: 'Azul Bebê & Água-Marinha Claro',
        bgColor: '#7DD3FC',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(255, 255, 255, 0.72) 0%, rgba(165, 243, 252, 0.45) 55%, transparent 85%), linear-gradient(135deg, #E0F2FE 0%, #7DD3FC 52%, #67E8F9 100%)',
        isLight: true,
        svgType: 'iemanja',
        fundamento: 'Mãe Iemanjá é o Trono Feminino da Geração da Vida e da Criatividade Divina. Rainha do mar, simboliza o útero universal onde todas as formas de existência são geradas e acalentadas.',
        caracteristicas: 'Maternidade universal, generosidade, amplitude emocional, proteção familiar, criatividade fecunda e movimento constante como as ondas do oceano.',
        atuacao: 'Protege os lares e as famílias, estimula a criatividade e a geração de novos ciclos, lava as angústias emocionais e fortalece a autoestima.',
        elementos: 'Dia: Sábado • Chakras: Sacro (gestação e criatividade) • Cor: Azul Bebê / Cristal • Vela: Azul Clara ou Branca • Ponto de força: Praias e águas do mar • Ervas: Alfazema, pata-de-vaca, lágrima-de-Nossa-Senhora, rosas brancas',
        mitologiaEgipcia: 'Ísis',
        mitologiaGrega: 'Tétis e Anfitrite',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Asesú', desc: 'Ligada às fontes e à transição das águas, traz paciência, escuta e renovação emocional.' },
          { nome: 'Ogunté', desc: 'Aspecto guerreiro e firme, ligada à proteção destemida da família e ao encontro com Ogum.' },
          { nome: 'Sessu', desc: 'Mensageira das águas, associada à serenidade das ondas, à criatividade e à harmonia do lar.' },
          { nome: 'Sobá', desc: 'A mais velha e sábia, atua no acolhimento maternal profundo e na cura de angústias antigas.' }
        ]
      },
      {
        id: 'olookun',
        name: 'Olookun',
        trono: 'Mistério',
        greeting: 'Ìbà Olookun!',
        colorName: 'Branco Perolado, Azul Profundo & Prata Abissal',
        bgColor: '#0A192F',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(56, 189, 248, 0.24) 0%, rgba(30, 58, 138, 0.32) 55%, transparent 85%), linear-gradient(135deg, #020617 0%, #0A192F 52%, #1E3A8A 100%)',
        isLight: false,
        svgType: 'olookun',
        fundamento: 'Olookun é a divindade primordial das profundezas abissais dos oceanos, representando o mistério insondável da Criação, a origem oculta da vida nas águas e a riqueza infinita guardada no fundo do mar.',
        caracteristicas: 'Profundidade incomensurável, sabedoria ancestral silenciosa, prosperidade oculta, mistério, serenidade sóbria e sustentação invisível de toda a superfície oceânica.',
        atuacao: 'Acolhe e dissolve dores ocultas no inconsciente profundo, desperta a sabedoria interior, traz prosperidade estrutural e sustenta o equilíbrio das marés emocionais e espirituais.',
        elementos: 'Dia: Sábado / Segunda-feira • Chakras: Sacro (profundidade emocional) e Estrela da Terra (ancoragem abissal) • Cor: Branco / Azul Profundo • Vela: Branca ou Azul Marinho • Ponto de força: Alto-mar e fossas oceânicas • Ervas: Algas marinhas, alfazema, colônia, folha-da-costa',
        mitologiaEgipcia: 'Nun (Oceano Primordial)',
        mitologiaGrega: 'Oceano e Ponto',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Do Abismo', desc: 'Sustentação invisível e acolhimento das dores profundas guardadas no inconsciente.' },
          { nome: 'Da Riqueza Oculta', desc: 'Regência sobre a prosperidade estrutural, os tesouros profundos e a estabilidade de longo prazo.' }
        ]
      },
      {
        id: 'iroko',
        name: 'Iroko',
        trono: 'Tempo Vivo',
        greeting: 'Iroko Issô!',
        colorName: 'Branco Marfim, Verde Musgo & Dourado Terra',
        bgColor: '#3F4F3C',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(254, 243, 199, 0.28) 0%, rgba(63, 79, 60, 0.32) 55%, transparent 85%), linear-gradient(135deg, #1C261A 0%, #3F4F3C 52%, #78716C 100%)',
        isLight: false,
        svgType: 'iroko',
        fundamento: 'Iroko é o Orixá da árvore sagrada (a gameleira branca), o eixo do mundo (axis mundi) que liga o Céu (Orun) à Terra (Aiyê). Em espelhamento expansor com Logunan nos Orixás Cósmicos, Iroko irradia a ancestralidade viva e o amadurecimento da vida através das gerações.',
        caracteristicas: 'Longevidade, solidez inabalável, paciência milenar, enraizamento profundo, memória ancestral e serenidade diante da passagem dos tempos.',
        atuacao: 'Fortalece raízes familiares e espirituais, traz estabilidade em longas jornadas, ensina o respeito aos ciclos naturais da vida e amplia a visão de longo prazo.',
        elementos: 'Dia: Terça-feira / Quinta-feira • Chakras: Básico (enraizamento) e Coronário (ligação Céu-Terra) • Cor: Branco, Verde Musgo e Dourado • Vela: Branca ou Verde • Ponto de força: Árvores centenárias e gameleiras brancas • Ervas: Folha de gameleira, folha-da-costa, cipreste, alecrim',
        mitologiaEgipcia: 'Djed (Pilar de Osíris)',
        mitologiaGrega: 'Cronos (Tempo Vivo) e Dríades',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Do Tempo', desc: 'Na tradição Jeje-Nagô e Angola, é o próprio eixo temporal que sustenta os ciclos da existência.' },
          { nome: 'Gameleira', desc: 'Portal vivo entre gerações, ponto de ancoragem da memória ancestral e da proteção familiar.' }
        ]
      },
      {
        id: 'danko',
        name: 'Danko',
        trono: 'Luz Primordial',
        greeting: 'Danko!',
        colorName: 'Branco Marfim, Prata Antiga & Ouro Pálido',
        bgColor: '#E2E8F0',
        bgGradient: 'radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.94) 0%, rgba(226, 232, 240, 0.55) 52%, transparent 84%), linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 52%, #FEF3C7 100%)',
        isLight: true,
        svgType: 'danko',
        fundamento: 'Danko é uma divindade ancestral ligada à tradição Jeje e aos cultos do tronco primordial, associado à firmeza dos espíritos antigos, à memória sagrada da criação e à árvore/portal que sustenta a ponte entre os vivos e os antepassados.',
        caracteristicas: 'Sobriedade sagrada, antiguidade espiritual, silêncio reverente, firmeza moral, proteção das linhagens e serenidade diante da passagem das gerações.',
        atuacao: 'Fortalece a conexão com os ancestrais elevados, sustenta a memória espiritual das famílias, traz estabilidade em ritos de passagem e irradia luz branca de amparo e discernimento.',
        elementos: 'Dia: Segunda-feira / Sexta-feira • Chakras: Coronário (conexão ancestral) e Básico (raiz da linhagem) • Cor: Branco / Prata • Vela: Branca • Ponto de força: Árvores antigas, campos abertos e locais de culto ancestral • Ervas: Folha-da-costa, alecrim, boldo, alfazema',
        mitologiaEgipcia: 'Ptah e os Ancestrais de Heliópolis',
        mitologiaGrega: 'Éter e os Espíritos Dourados',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Da Luz Antiga', desc: 'Sustenta a firmeza dos cultos ancestrais e a pureza da memória espiritual.' },
          { nome: 'Do Portal Ancestral', desc: 'Atua na ponte reverente entre o Orun e o Aiyê, amparando linhagens e tradições.' }
        ]
      },
      {
        id: 'exu-orixa',
        name: 'Exu (Orixá)',
        trono: 'Movimento',
        greeting: 'Laroyê Exu! Exu é Mojubá!',
        colorName: 'Vermelho Escarlate, Preto Obsidiana & Dourado',
        bgColor: '#7F1D1D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(245, 158, 11, 0.28) 0%, rgba(185, 28, 28, 0.34) 55%, transparent 85%), linear-gradient(135deg, #180606 0%, #7F1D1D 52%, #B91C1C 100%)',
        isLight: false,
        svgType: 'exu-orixa',
        fundamento: 'Diferente dos Exus de trabalho (guardiões desencarnados que atuam na linha de esquerda da Umbanda), Exu Orixá (Bará, Elegbara) é uma divindade primordial da criação: o princípio dinâmico que movimenta o Axé, abre as encruzilhadas e leva a palavra e a oferenda dos humanos até Olorum e os demais Orixás.',
        caracteristicas: 'Dinamismo absoluto, comunicação, inteligência prática, vitalidade, irreverência sagrada, honestidade direta e poder de transformação sobre o que está estagnado.',
        atuacao: 'Desbloqueia caminhos, estimula o movimento da vida, garante a comunicação clara entre o plano físico e o espiritual e atua como o grande catalisador das mudanças e escolhas humanas.',
        elementos: 'Dia: Segunda-feira • Chakras: Básico (vitalidade e impulso) e Laríngeo (palavra e comunicação) • Cor: Vermelho e Preto • Vela: Vermelha, Preta ou Bicolor • Ponto de força: Encruzilhadas, caminhos e porteiras • Ervas: Pimenta-da-costa, aroeira, folha-de-fogo, abre-caminho',
        mitologiaEgipcia: 'Thoth (Mensageiro) e Seth (Dinamismo)',
        mitologiaGrega: 'Hermes (Mensageiro dos Deuses)',
        qualidadesLabel: 'Principais Aspectos',
        qualidades: [
          { nome: 'Elegbara / Elegbá', desc: 'Senhor do poder vital e da escolha, rege os caminhos e a capacidade humana de decidir.' },
          { nome: 'Enugbarijó', desc: 'A boca coletiva dos Orixás, mensageiro que leva e traz o Axé entre o Aiyê e o Orun.' },
          { nome: 'Bará', desc: 'O senhor do corpo e do movimento interno, força que desperta a ação e a vitalidade.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-3',
    shortTitle: 'Orixás Cósmicos',
    fullTitle: 'Orixás Cósmicos • Absorção e Equilíbrio',
    description: 'As forças cósmicas que absorvem excessos, equilibram polaridades e regulam os ciclos.',
    entities: [
      {
        id: 'logunan',
        name: 'Logunan',
        trono: 'Fé',
        greeting: 'Olha o Tempo, Minha Mãe!',
        colorName: 'Prata Noturno & Grafite Cristalino',
        bgColor: '#1B2129',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(203, 213, 225, 0.24) 0%, rgba(71, 85, 105, 0.22) 55%, transparent 85%), linear-gradient(135deg, #0D1117 0%, #1B2129 52%, #334155 100%)',
        isLight: false,
        svgType: 'logunan',
        fundamento: 'Mãe Logunan, também reverenciada como Oiá-Tempo, atua no polo cósmico da Fé. É a senhora do tempo espiritual, dos ciclos cronológicos e do espaço infinito onde tudo se reorganiza.',
        caracteristicas: 'Imparcialidade cósmica, fluidez temporal, capacidade de acelerar ou desacelerar processos espirituais e dissolver fanatismos ou estagnações na fé.',
        atuacao: 'Coloca cada acontecimento em seu devido tempo, recolhe energias desequilibradas do campo mental e renova o sentido espiritual da existência. A nível de comparação, Logunan opera na faixa negra da Mãe Divina, sendo a mesma faixa de Kali (também conhecida como Shakti, ou Kundalini Armada). Adeptos com maturidade o suficiente para despertar Kundalini em prol de renúncia de desejos operam diretamente com essa Falange.',
        elementos: 'Dia: Sexta-feira • Chakras: Coronário (transcendência temporal) • Cor: Prata / Branco Cristal • Vela: Branca ou Prateada • Ponto de força: Campos abertos sob o céu e o vento do tempo • Ervas: Cipó-mil-homens, eucalipto prateado, sálvia',
        mitologiaEgipcia: 'Néftis',
        mitologiaGrega: 'Cronos e Nix',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Cósmica', desc: 'Recolhe excessos mentais e reorganiza o campo espiritual na medida exata do tempo divino.' },
          { nome: 'Oiá-Tempo', desc: 'Regula a velocidade dos ciclos espirituais, dissolvendo estagnações e fanatismos na fé.' }
        ]
      },
      {
        id: 'oxumare',
        name: 'Oxumaré',
        trono: 'Conciliação',
        greeting: 'Arroboboi',
        colorName: 'Azul Celeste & Turquesa Irisado',
        bgColor: '#0284C7',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(103, 232, 249, 0.42) 0%, rgba(14, 165, 233, 0.25) 55%, transparent 85%), linear-gradient(135deg, #0369A1 0%, #0EA5E9 52%, #14B8A6 100%)',
        isLight: false,
        svgType: 'oxumare',
        fundamento: 'Pai Oxumaré atua no polo cósmico do Amor e da Renovação Contínua. Simbolizado pelo arco-íris e pela serpente sagrada, liga o céu à terra e promove a fluidez constante da vida.',
        caracteristicas: 'Dinamismo, transformação constante, alegria renovadora, prosperidade circulante, flexibilidade diante das mudanças e harmonia entre opostos.',
        atuacao: 'Dilui bloqueios afetivos e emocionais, renova energias estagnadas, favorece mudanças positivas e traz movimento próspero para a vida.',
        elementos: 'Dia: Terça-feira / Sábado • Chakras: Cardíaco (renovação afetiva) e Kundalini (fluxo vital) • Cor: Azul Celeste / Arco-Íris • Vela: Azul Celeste ou Sete Cores • Ponto de força: Encontro das águas com o céu e cachoeiras • Ervas: Erva-de-Santa-Luzia, folha-da-costa, girassol',
        mitologiaEgipcia: 'Mehen e Hapi (Fluidez)',
        mitologiaGrega: 'Íris',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Do Arco-Íris', desc: 'Simboliza a ponte entre o Céu e a Terra, renovando emoções e trazendo prosperidade circulante.' },
          { nome: 'Bessém / Dan', desc: 'Aspectos ligados à serpente sagrada, à continuidade vital, à cura e à transmutação de ciclos.' }
        ]
      },
      {
        id: 'oba',
        name: 'Obá',
        trono: 'Assimilação',
        greeting: 'Akirô Obá Iê',
        colorName: 'Magenta & Fúcsia Vibrante',
        bgColor: '#C026D3',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(244, 114, 182, 0.36) 0%, rgba(192, 38, 211, 0.25) 55%, transparent 85%), linear-gradient(135deg, #701A75 0%, #C026D3 52%, #EC4899 100%)',
        isLight: false,
        svgType: 'oba',
        fundamento: 'Mãe Obá é o Trono Feminino Cósmico do Conhecimento, a senhora da terra firme, da concentração mental e do saber que fixa, estrutura e consolida o aprendizado.',
        caracteristicas: 'Firmeza de propósito, determinação guerreira, foco absoluto, lealdade, senso prático e capacidade de transformar teoria em realização concreta.',
        atuacao: 'Combate a dispersão mental, fortalece a concentração nos estudos e no trabalho, estabiliza emoções turbulentas e ensina o valor do esforço digno.',
        elementos: 'Dia: Quarta-feira • Chakras: Frontal (assimilação e concentração) • Cor: Magenta / Terracota • Vela: Magenta, Rosa Escuro ou Terracota • Ponto de força: Matas fechadas e terra firme • Ervas: Folha de manga, catinga-de-mulata, manjerona',
        mitologiaEgipcia: 'Seshat',
        mitologiaGrega: 'Atena (Sabedoria)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Guerreira', desc: 'Força concentrada que defende o foco, a lealdade e a perseverança diante de obstáculos.' },
          { nome: 'Terra Firme', desc: 'Estabiliza a mente dispersa e ajuda a transformar conhecimento em realizações concretas.' }
        ]
      },
      {
        id: 'ossain',
        name: 'Ossain',
        trono: 'Alquimia Vegetal',
        greeting: 'Ewê Ô! / Ewé Assá!',
        colorName: 'Verde Sálvia, Musgo & Âmbar Botânico',
        bgColor: '#14532D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(163, 230, 53, 0.26) 0%, rgba(20, 83, 45, 0.30) 55%, transparent 85%), linear-gradient(135deg, #052E16 0%, #14532D 52%, #3F6212 100%)',
        isLight: false,
        svgType: 'ossain',
        fundamento: 'Pai Ossain é o Orixá das folhas sagradas, das ervas medicinais e da alquimia vegetal (“Kosi ewé, kosi Orixá” — sem folha não há Orixá). No polo cósmico, atua como o grande absorvedor e transmutador natural que extrai energias densas e restaura o equilíbrio do corpo e do espírito.',
        caracteristicas: 'Sabedoria botânica profunda, discrição, precisão curadora, calma observadora, poder mágico sobre os elementos da flora e respeito rigoroso aos ciclos da natureza.',
        atuacao: 'Absorve miasmas e cargas negativas por meio do poder sagrado das folhas, potencializa banhos, chás e defumações, fecha portais energéticos nocivos e sustenta a cura física e sutil.',
        elementos: 'Dia: Quinta-feira • Chakras: Cardíaco (cura natural) e Plexo Solar (alquimia energética) • Cor: Verde Sálvia e Branco • Vela: Verde ou Branca • Ponto de força: Matas virgens e jardins medicinais • Ervas: Guiné, arruda, alecrim, erva-baleeira, folhas de cura',
        mitologiaEgipcia: 'Imhotep e Nefertum',
        mitologiaGrega: 'Quíron e Asclépio',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Agué / Katendê', desc: 'Correspondências Jeje e Angola ligadas à soberania sobre as plantas sagradas da floresta.' },
          { nome: 'Da Cura', desc: 'Regente das propriedades medicinais das ervas que restauram a saúde física e energética.' },
          { nome: 'Magia Vegetal', desc: 'Guardião dos segredos litúrgicos das folhas que despertam e equilibram o Axé.' }
        ]
      },
      {
        id: 'egunita',
        name: 'Egunitá',
        trono: 'Ponderação',
        greeting: 'Kaliê',
        colorName: 'Laranja Fogo & Terracota Solar',
        bgColor: '#EA580C',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(253, 186, 116, 0.38) 0%, rgba(234, 88, 12, 0.25) 55%, transparent 85%), linear-gradient(135deg, #7C2D12 0%, #EA580C 52%, #F59E0B 100%)',
        isLight: false,
        svgType: 'egunita',
        fundamento: 'Mãe Egunitá é o Trono Feminino Cósmico da Justiça, senhora do fogo purificador cósmico que consome os desequilíbrios, o orgulho e as injustiças ocultas.',
        caracteristicas: 'Intensidade luminosa, coragem purificadora, clareza moral, ardor pela verdade e força transformadora que não admite meias-verdades.',
        atuacao: 'Purifica ambientes e campos áuricos carregados, desfaz injustiças ocultas, reequilibra excessos emocionais e desperta a dignidade espiritual.',
        elementos: 'Dia: Quarta-feira • Chakras: Plexo Solar (purificação) • Cor: Laranja / Dourado Flamejante • Vela: Laranja • Ponto de força: Pedreiras sob o sol e fogueiras sagradas • Ervas: Pitangueira, calêndula, casca de laranja, cravo',
        mitologiaEgipcia: 'Sekhmet (Fogo Purificador)',
        mitologiaGrega: 'Héstia (Fogo Sagrado) e Nêmesis',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Do Fogo Cósmico', desc: 'Consome energias estagnadas, orgulho e desequilíbrios mentais com sua chama purificadora.' },
          { nome: 'Da Justiça Oculta', desc: 'Atua onde a injustiça é silenciosa, restaurando a ponderação e a clareza moral.' }
        ]
      },
      {
        id: 'iansa',
        name: 'Iansã',
        trono: 'Direção',
        greeting: 'Eparrey',
        colorName: 'Amarelo Solar & Ouro Luminoso',
        bgColor: '#FACC15',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(254, 249, 195, 0.85) 0%, rgba(253, 224, 71, 0.45) 55%, transparent 85%), linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%)',
        isLight: true,
        svgType: 'iansa',
        fundamento: 'Mãe Iansã (Oyá) é o Trono Feminino Cósmico da Lei, senhora dos ventos, dos raios e das tempestades que movimentam o ar parado e direcionam os espíritos na lei divina.',
        caracteristicas: 'Coragem destemida, autenticidade, agilidade mental, independência, paixão pela liberdade e poder de varrer qualquer estagnação.',
        atuacao: 'Direciona espíritos desorientados para a luz, dissipa miasmas e energias pesadas com seus ventos, traz coragem para decisões rápidas e protege os caminhos.',
        elementos: 'Dia: Quarta-feira • Chakras: Laríngeo (direção e expressão) • Cor: Amarelo Ouro / Coral • Vela: Amarela ou Vermelha • Ponto de força: Campos abertos, ventanias e bambuzais • Ervas: Espada-de-Santa-Bárbara, bambu, para-raio, folha de louro',
        mitologiaEgipcia: 'Tefnut',
        mitologiaGrega: 'Éolo e Belona',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Oyá Balé', desc: 'Ligada ao domínio sobre os eguns e ao encaminhamento seguro dos espíritos para a luz.' },
          { nome: 'Oyá Mesan / do Tempo', desc: 'Regência sobre os ventos transformadores que varrem a estagnação e mudam rumos.' },
          { nome: 'Oyá Padê / Onira', desc: 'Aspectos dinâmicos e guerreiros, trazem coragem, proteção rápida e movimento.' },
          { nome: 'Oyá Topé', desc: 'Força dos raios e da clareza repentina que ilumina decisões difíceis.' }
        ]
      },
      {
        id: 'nana',
        name: 'Nanã',
        trono: 'Decantação',
        greeting: 'Saluba Nanã',
        colorName: 'Lilás & Lavanda Mística',
        bgColor: '#9333EA',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(233, 213, 255, 0.36) 0%, rgba(168, 85, 247, 0.25) 55%, transparent 85%), linear-gradient(135deg, #4C1D95 0%, #9333EA 52%, #C084FC 100%)',
        isLight: false,
        svgType: 'nana',
        fundamento: 'Mãe Nanã Buruquê é o Trono Feminino Cósmico da Evolução, a mais antiga das Yabás, senhora da lama primordial de onde se molda a vida e das águas paradas da sabedoria.',
        caracteristicas: 'Paciência milenar, serenidade profunda, maturidade emocional, acolhimento ancestral, decantação de mágoas e sabedoria que transcende o tempo.',
        atuacao: 'Decanta traumas e dores antigas da alma, prepara o espírito para novos renascimentos e ciclos evolutivos e traz paz aos idosos e aos que buscam sabedoria.',
        elementos: 'Dia: Segunda-feira / Sábado • Chakras: Frontal (sabedoria ancestral e decantação) • Cor: Lilás • Vela: Lilás • Ponto de força: Lagos serenos, mangues e encontros da água com a terra • Ervas: Quaresmeira, alfazema, cipreste, erva-cidreira',
        mitologiaEgipcia: 'Nunet e Neith (Águas Primordiais)',
        mitologiaGrega: 'Reia e Deméter',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Buruquê', desc: 'A mais antiga das Yabás, decanta dores antigas e molda o renascimento espiritual.' },
          { nome: 'Do Mangue', desc: 'Ligada ao encontro das águas doces, salgadas e da lama primordial onde a vida se transforma.' }
        ]
      },
      {
        id: 'omolu',
        name: 'Omolu',
        trono: 'Transformação',
        greeting: 'Atotô',
        colorName: 'Roxo Profundo & Obsidiana Violeta',
        bgColor: '#581C87',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(168, 85, 247, 0.30) 0%, rgba(88, 28, 135, 0.25) 55%, transparent 85%), linear-gradient(135deg, #1E1035 0%, #4C1D95 52%, #6B21A8 100%)',
        isLight: false,
        svgType: 'omolu',
        fundamento: 'Pai Omolu atua no polo cósmico da Geração e da Sustentação da Vida. Senhor da terra profunda e do mistério da morte e do renascimento, guarda o portal entre o plano físico e o espiritual.',
        caracteristicas: 'Seriedade sagrada, rigor amoroso, proteção contra pestes espirituais, estabilidade telúrica e profundo respeito pelas leis da encarnação e desencarnação.',
        atuacao: 'Protege o corpo físico e o perispírito, estabiliza a saúde energética, guarda os campos santos e sustenta a passagem digna das almas.',
        elementos: 'Dia: Segunda-feira • Chakras: Básico (transmutação telúrica e sustentação) • Cor: Roxo / Preto e Branco • Vela: Roxa ou Preta e Branca • Ponto de força: Terra profunda e calunga • Ervas: Mamona, canela-de-velho, picão-preto, manjericão roxo',
        mitologiaEgipcia: 'Osíris (Renascimento)',
        mitologiaGrega: 'Hades',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Da Calunga', desc: 'Guardião do portal entre o plano físico e o espiritual, assegura a passagem digna das almas.' },
          { nome: 'Da Terra Profunda', desc: 'Sustenta a vitalidade do corpo físico e paralisa processos degenerativos energéticos.' }
        ]
      },
      {
        id: 'eua',
        name: 'Euá (Yewá)',
        trono: 'Mistério e Visão',
        greeting: 'Rirrô Euá!',
        colorName: 'Coral Crepúsculo & Violeta Noturno',
        bgColor: '#9D174D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(251, 146, 60, 0.28) 0%, rgba(157, 23, 77, 0.30) 55%, transparent 85%), linear-gradient(135deg, #2E1065 0%, #831843 52%, #C2410C 100%)',
        isLight: false,
        svgType: 'eua',
        fundamento: 'Mãe Euá é a Orixá do horizonte, do crepúsculo, das fontes ocultas e da visão além do véu físico. Irmã de Oxumaré e muito ligada a Nanã e Obaluaê/Omolu, atua no polo cósmico recolhendo ilusões e revelando o que está escondido.',
        caracteristicas: 'Intuição cristalina, pudor sagrado, introspecção luminosa, firmeza silenciosa, percepção aguçada do invisível e serenidade diante dos mistérios da vida e da morte.',
        atuacao: 'Desperta a visão espiritual e o discernimento intuitivo, protege contra enganos e ilusões, acolhe transições delicadas e sustenta a transformação interior silenciosa.',
        elementos: 'Dia: Sábado / Terça-feira • Chakras: Frontal (visão interior) e Coronário (mistério) • Cor: Rosa Queimado, Coral e Violeta • Vela: Rosa Escuro, Coral ou Lilás • Ponto de força: Fontes escondidas, neblinas e o horizonte ao pôr do sol • Ervas: Artemísia, alfazema, pétalas de rosa, manjericão roxo',
        mitologiaEgipcia: 'Ísis Velada e Néftis',
        mitologiaGrega: 'Hécate e Selene',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Das Fontes Ocultas', desc: 'Protetora do que ainda não foi revelado, dissolve ilusões e fortalece o recolhimento sagrado.' },
          { nome: 'Do Horizonte', desc: 'Regente do crepúsculo e das passagens sutis, traz clareza intuitiva diante do desconhecido.' }
        ]
      },
      {
        id: 'iku',
        name: 'Iku',
        trono: 'Recolhimento',
        greeting: 'Ìbà Iku! (Respeito ao Mistério)',
        colorName: 'Obsidiana, Cinza Chumbo & Prata Sombria',
        bgColor: '#0F172A',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(148, 163, 184, 0.22) 0%, rgba(15, 23, 42, 0.35) 55%, transparent 85%), linear-gradient(135deg, #020617 0%, #0F172A 52%, #334155 100%)',
        isLight: false,
        svgType: 'iku',
        fundamento: 'Iku é a divindade primordial que representa a morte biológica, o encerramento inevitável dos ciclos materiais e a lei cósmica de recolhimento do sopro vital. Não é um espírito desencarnado nem uma força do mal, mas o próprio executor sereno e imparcial do retorno ao Orun.',
        caracteristicas: 'Imparcialidade absoluta, silêncio profundo, rigor cósmico, ausência de vaidade ou apego, respeito supremo às leis do tempo e da finitude.',
        atuacao: 'No campo espiritual, atua no encerramento digno de ciclos, na dissolução de apegos materiais que impedem a evolução e no recolhimento ordenado das almas quando chega a hora determinada por Olorum.',
        elementos: 'Dia: Segunda-feira • Chakras: Estrela da Terra (dissolução) e Coronário (retorno à fonte) • Cor: Preto, Cinza e Branco • Vela: Branca ou Bicolor Preta e Branca (em ritos de respeito e afastamento) • Ponto de força: Calunga e silêncio da noite • Ervas: Cipreste, folhas secas, mamona, arruda',
        mitologiaEgipcia: 'Anúbis (Passagem)',
        mitologiaGrega: 'Tânatos',
        qualidadesLabel: 'Principais Aspectos',
        qualidades: [
          { nome: 'Do Recolhimento', desc: 'Atua na separação serena entre o corpo físico e o sopro espiritual no fim da jornada.' },
          { nome: 'Da Lei da Finitude', desc: 'Ensina o desapego, a humildade diante do tempo e o valor sagrado de cada ciclo vivido.' }
        ]
      },
      {
        id: 'orunmila',
        name: 'Orunmilá / Ifá',
        trono: 'Destino e Oráculo',
        greeting: 'Eleripin! / Ibòrú, Ibòyè, Ibòsísẹ́!',
        colorName: 'Verde Folha, Âmbar Dourado & Marfim',
        bgColor: '#365314',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(250, 204, 21, 0.26) 0%, rgba(54, 83, 20, 0.34) 55%, transparent 85%), linear-gradient(135deg, #1A2E05 0%, #365314 52%, #A16207 100%)',
        isLight: false,
        svgType: 'orunmila',
        fundamento: 'Orunmilá é a divindade primordial da sabedoria, do destino e da testemunha da criação (Eleripin). Presente no momento em que cada espírito escolhe o seu Ori antes de encarnar, revelou à humanidade o sistema oracular de Ifá como mapa de orientação e equilíbrio.',
        caracteristicas: 'Lucidez superior, serenidade analítica, paciência, memória cósmica, ética rigorosa e capacidade de enxergar as causas e consequências de cada escolha.',
        atuacao: 'Orienta o alinhamento do Ori (consciência e destino pessoal), dissolve confusões mentais, esclarece encruzilhadas de vida e ensina a corrigir rotas com sabedoria antes que o desequilíbrio se instale.',
        elementos: 'Dia: Domingo / Quinta-feira • Chakras: Frontal (visão e discernimento) e Coronário (sabedoria) • Cor: Verde e Amarelo / Marrom • Vela: Branca, Verde ou Amarela • Ponto de força: Palmeiras (Ikin), altares de estudo e locais de silêncio • Ervas: Folha-da-costa, akokô, alecrim, alfazema',
        mitologiaEgipcia: 'Thoth (Sabedoria Escrita e Oráculo)',
        mitologiaGrega: 'Apolo (Oráculo de Delfos)',
        qualidadesLabel: 'Principais Aspectos',
        qualidades: [
          { nome: 'Eleripin', desc: 'A testemunha da criação, que conhece o pacto original e o caminho de cada Ori.' },
          { nome: 'Ifá (Oráculo)', desc: 'A sabedoria codificada nos Odùs para guiar decisões justas e restaurar a harmonia.' }
        ]
      },
      {
        id: 'onile',
        name: 'Onilé',
        trono: 'Sustentação da Terra',
        greeting: 'Ìbà Onilé! / Mojubá Ilê!',
        colorName: 'Terracota, Barro Escuro & Verde Musgo',
        bgColor: '#431407',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(217, 119, 6, 0.24) 0%, rgba(67, 20, 7, 0.38) 55%, transparent 85%), linear-gradient(135deg, #1C0A05 0%, #431407 52%, #78350F 100%)',
        isLight: false,
        svgType: 'onile',
        fundamento: 'Onilé é a divindade primordial da própria Terra seca e fecunda (Ilê), a dona do solo sobre o qual caminhamos, plantamos e construímos. Em contraponto ao movimento incessante de Exu Orixá, Onilé representa a firmeza imóvel, a acolhida telúrica e a base material de toda a existência.',
        caracteristicas: 'Estabilidade absoluta, gravidade, silêncio acolhedor, generosidade que sustenta todos os seres sem distinção e respeito aos limites naturais.',
        atuacao: 'Aterra energias dispersas, fortalece o vínculo com o corpo e com a realidade material, abençoa a moradia e o sustento e absorve excessos psíquicos e emocionais para o seio da terra.',
        elementos: 'Dia: Segunda-feira / Quinta-feira • Chakras: Básico e Estrela da Terra (ancoragem total) • Cor: Terracota, Marrom e Preto • Vela: Marrom ou Branca • Ponto de força: Solo virgem, campos e terra seca • Ervas: Folha-da-costa, boldo, manjericão, erva-baleeira',
        mitologiaEgipcia: 'Geb (A Terra)',
        mitologiaGrega: 'Gaia (Terra Primordial)',
        qualidadesLabel: 'Principais Aspectos',
        qualidades: [
          { nome: 'Aiyê / Ilê', desc: 'A própria superfície viva da Terra que acolhe, sustenta e recebe de volta toda forma material.' },
          { nome: 'Da Ancoragem', desc: 'Atua na estabilização do campo energético, trazendo presença, equilíbrio e firmeza prática.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-4',
    shortTitle: 'Linhas e Guardiões',
    fullTitle: 'Base da Pirâmide • Linhas de Trabalho e Guardiões',
    description: 'Os guias espirituais e guardiões que atuam diretamente na caridade, no aconselhamento e na proteção.',
    entities: [
      {
        id: 'caboclos',
        name: 'Caboclos',
        trono: 'Matas',
        greeting: 'Okê Caboclo!',
        colorName: 'Verde Folha & Musgo',
        bgColor: '#15803D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(134, 239, 172, 0.30) 0%, rgba(22, 101, 52, 0.25) 55%, transparent 85%), linear-gradient(135deg, #052E16 0%, #166534 52%, #22C55E 100%)',
        isLight: false,
        svgType: 'caboclo',
        fundamento: 'Os Caboclos são espíritos de elevada luz ligados à irradiação de Oxóssi e Ogum, trazendo a sabedoria ancestral dos povos originários das matas e a força pura da natureza.',
        caracteristicas: 'Altivez, franqueza, simplicidade, conexão com os elementos naturais, firmeza moral e profundo domínio sobre o poder medicinal e energético das ervas.',
        atuacao: 'Realizam passes de limpeza profunda, receitam banhos e chás de ervas, orientam com palavras diretas e elevam o padrão vibratório dos consulentes.',
        elementos: 'Dia: Quinta-feira • Chakras: Cardíaco (cura natural) e Frontal (sabedoria das matas) • Cor: Verde Mata • Vela: Verde • Ponto de força: Matas e cachoeiras • Ervas: Jurema, samambaia, guiné, eucalipto • Elementos: Penas, arco e flecha, água de fonte',
        mitologiaEgipcia: 'Onúris',
        mitologiaGrega: 'Quíron e Pã',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Cobra Coral', desc: 'Profundo conhecedor da magia das matas, ervas curativas e transmutação de venenos energéticos.' },
          { nome: 'Jussara / Jurema', desc: 'Forças femininas das matas ligadas ao acolhimento, à cura emocional e à sabedoria vegetal.' },
          { nome: 'Pena Branca', desc: 'Atua sob a irradiação de Oxalá, trazendo paz, equilíbrio espiritual e cura serena.' },
          { nome: 'Sete Encruzilhadas', desc: 'Um dos grandes mentores da Umbanda, ligado à abertura de caminhos, fé e caridade universal.' },
          { nome: 'Sete Flechas', desc: 'Trabalha com firmeza e precisão na limpeza energética, na saúde e na proteção.' },
          { nome: 'Tupinambá', desc: 'Chefe de falange ligado à coragem, à retidão e à defesa contra demandas.' }
        ]
      },
      {
        id: 'pretos-velhos',
        name: 'Pretos-Velhos',
        trono: 'Humildade',
        greeting: 'Adorei as Almas!',
        colorName: 'Marrom Café & Branco Névoa',
        bgColor: '#334155',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(226, 232, 240, 0.26) 0%, rgba(71, 85, 105, 0.25) 55%, transparent 85%), linear-gradient(135deg, #1E293B 0%, #3E2723 52%, #64748B 100%)',
        isLight: false,
        svgType: 'pretos-velhos',
        fundamento: 'Os Pretos-Velhos e Pretas-Velhas manifestam-se sob a irradiação de Obaluaê, Nanã e Oxalá, representando o triunfo do amor, do perdão e da fé sobre qualquer dor do passado.',
        caracteristicas: 'Humildade genuína, paciência infinita, escuta acolhedora, sabedoria prática de vida, mansidão e força silenciosa na oração.',
        atuacao: 'Aconselham corações aflitos, desmancham demandas com benzimentos, arruda e guiné, trazem consolo familiar e ensinam a resiliência espiritual.',
        elementos: 'Dia: Segunda-feira • Chakras: Coronário (humildade) e Cardíaco (acolhimento) • Cor: Preto e Branco / Cinza • Vela: Branca ou Bicolor Preta e Branca • Ponto de força: Cruzeiro das almas e banquinho de trabalho • Ervas: Arruda, guiné, alecrim, alfazema • Elementos: Terço, cachimbo, café sem açúcar',
        mitologiaEgipcia: 'Ptah-Hotep',
        mitologiaGrega: 'Nestor e Héstia (Acolhimento)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Pai Benedito / Pai José', desc: 'Trabalham com paciência, escuta e benzimentos poderosos para alívio de angústias.' },
          { nome: 'Pai Joaquim de Angola', desc: 'Grande conselheiro de serenidade profunda, desmancha demandas com orações e humildade.' },
          { nome: 'Pretos-Velhos das Almas / da Calunga', desc: 'Atuam na linha de Obaluaê e Omolu, transmutando cargas densas e amparando espíritos.' },
          { nome: 'Vovó Maria Conga', desc: 'Símbolo de acolhimento maternal, cura familiar e firmeza na fé.' }
        ]
      },
      {
        id: 'criancas-eres',
        name: 'Crianças (Erês / Ibejada)',
        trono: 'Inocência',
        greeting: 'Oni Beijada!',
        colorName: 'Rosa Doce & Azul Céu Suave',
        bgColor: '#F9A8D4',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(255, 255, 255, 0.80) 0%, rgba(244, 114, 182, 0.35) 55%, transparent 85%), linear-gradient(135deg, #FCE7F3 0%, #F9A8D4 50%, #BAE6FD 100%)',
        isLight: true,
        svgType: 'eres',
        fundamento: 'A Linha das Crianças (Ibejada e Erês) vibra na irradiação da pureza de Oxalá, Oxum e Iemanjá, trazendo a alegria inocente que renova e desarma as defesas do ego.',
        caracteristicas: 'Espontaneidade, verdade sincera, alegria contagiante, leveza de espírito, criatividade e ausência de rancor.',
        atuacao: 'Limpam tristezas profundas e depressões espirituais, renovam a esperança, protegem a infância e restauram a leveza dentro dos lares.',
        elementos: 'Dia: Sábado / Domingo • Chakras: Sacro (alegria) e Cardíaco (pureza) • Cor: Rosa e Azul Claro • Vela: Rosa, Azul Clara ou Branca • Ponto de força: Jardins, praças e beira de rios • Ervas: Erva-doce, camomila, alfazema, pétalas de rosas • Elementos: Flores, frutas doces, água cristalina, fitas coloridas',
        mitologiaEgipcia: 'Harpócrates (Inocência)',
        mitologiaGrega: 'Castor e Pólux',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Cosme, Damião e Doum', desc: 'Os gêmeos sagrados e seu irmão, símbolos de proteção da infância, saúde e alegria pura.' },
          { nome: 'Marizinha / Rosinha', desc: 'Erês ligados à doçura, ao consolo emocional e à renovação da esperança.' },
          { nome: 'Pedrinho / Joãozinho da Praia', desc: 'Vibração de leveza, coragem inocente e limpeza das tristezas no lar.' }
        ]
      },
      {
        id: 'boiadeiros',
        name: 'Boiadeiros',
        trono: 'Contenção',
        greeting: 'Xetruá!',
        colorName: 'Couro & Ocre Dourado',
        bgColor: '#92400E',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(251, 191, 36, 0.32) 0%, rgba(146, 64, 14, 0.25) 55%, transparent 85%), linear-gradient(135deg, #451A03 0%, #92400E 52%, #D97706 100%)',
        isLight: false,
        svgType: 'boiadeiros',
        fundamento: 'Os Boiadeiros trabalham na irradiação de Ogum, Xangô e Iansã, simbolizando os trabalhadores incansáveis do sertão que conduzem e organizam as energias dispersas.',
        caracteristicas: 'Determinação, coragem, bom humor rústico, senso de dever, lealdade e força para tocar adiante quem está paralisado.',
        atuacao: 'Fazem grandes descarregos energéticos com seu laço, recolhem espíritos perdidos, rompem bloqueios materiais e trazem ânimo para o trabalho.',
        elementos: 'Dia: Terça-feira / Quinta-feira • Chakras: Plexo Solar (força de condução) e Básico (firmeza telúrica) • Cor: Ocre / Couro • Vela: Marrom, Amarela ou Branca • Ponto de força: Campos abertos e estradas de terra • Ervas: Ervas do cerrado, aroeira, carqueja, guiné • Elementos: Chapéu de couro, laço, pemba',
        mitologiaEgipcia: 'Min e Ápis',
        mitologiaGrega: 'Héracles',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'João Boiadeiro / Bento Boiadeiro', desc: 'Trazem ânimo, coragem prática e organização para quem enfrenta fases difíceis.' },
          { nome: 'Navizala / Chapéu de Couro', desc: 'Conduz descarregos profundos e abre caminhos para o trabalho e a prosperidade.' },
          { nome: 'De Oxumaré', desc: 'Une à fluidez renovadora de Oxumaré, destravando ciclos estagnados e trazendo movimento e prosperidade.' },
          { nome: 'Zé do Laço', desc: 'Atua no recolhimento de energias dispersas e espíritos desequilibrados com firmeza.' }
        ]
      },
      {
        id: 'baianos',
        name: 'Baianos',
        trono: 'Reverência',
        greeting: 'Salve a Bahia!',
        colorName: 'Amarelo Ouro & Terracota',
        bgColor: '#D97706',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(253, 224, 71, 0.38) 0%, rgba(217, 119, 6, 0.25) 55%, transparent 85%), linear-gradient(135deg, #78350F 0%, #D97706 52%, #F59E0B 100%)',
        isLight: false,
        svgType: 'baianos',
        fundamento: 'O Povo Baiano atua sob a vibração de Iansã, Xangô e Oxalá, trazendo a sabedoria popular, a fé inabalável e a alegria vibrante que quebra qualquer negatividade.',
        caracteristicas: 'Otimismo contagiante, jogo de cintura diante das adversidades, franqueza bem-humorada, hospitalidade e firmeza espiritual.',
        atuacao: 'Desfazem trabalhos negativos e inveja com rapidez, levantam o astral de pessoas desanimadas, abrem caminhos profissionais e harmonizam ambientes.',
        elementos: 'Dia: Quarta-feira / Sexta-feira • Chakras: Plexo Solar (vitalidade) e Laríngeo (franqueza) • Cor: Amarelo Ouro / Branco • Vela: Amarela ou Branca • Ponto de força: Encruzilhadas abertas e praças • Ervas: Manjericão, folha de louro, arruda, levante • Elementos: Coco, água de coco, fitas do Bonfim, pimenta-da-costa',
        mitologiaEgipcia: 'Bes',
        mitologiaGrega: 'Dioniso',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Maria do Balaio / Baiana Severina', desc: 'Aconselhamento franco, acolhimento caloroso e harmonização de ambientes e famílias.' },
          { nome: 'Zé Baiano / Severino', desc: 'Atuam com jogo de cintura espiritual, abrindo caminhos profissionais e quebrando demandas.' },
          { nome: 'Zé do Coco', desc: 'Desmancha inveja e cargas negativas com rapidez, trazendo vitalidade e proteção.' }
        ]
      },
      {
        id: 'marinheiros',
        name: 'Marinheiros',
        trono: 'Equilíbrio',
        greeting: 'Salve a Marujada!',
        colorName: 'Azul Marinho & Turquesa Oceano',
        bgColor: '#1E3A8A',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(56, 189, 248, 0.34) 0%, rgba(30, 58, 138, 0.25) 55%, transparent 85%), linear-gradient(135deg, #0F172A 0%, #1E3A8A 52%, #0284C7 100%)',
        isLight: false,
        svgType: 'marinheiros',
        fundamento: 'Os Marinheiros trabalham sob a irradiação de Iemanjá e Oxum, simbolizando aqueles que atravessaram tempestades nos mares da vida e aprenderam a manter o rumo firme.',
        caracteristicas: 'Equilíbrio emocional em meio às ondas da vida, camaradagem, simplicidade, sinceridade e capacidade de navegar por situações turbulentas.',
        atuacao: 'Acalmam tempestades emocionais e familiares, levam embora cargas negativas para o fundo do mar e orientam quem se sente sem bússola na vida.',
        elementos: 'Dia: Sábado • Chakras: Sacro (fluidez emocional) e Cardíaco (equilíbrio) • Cor: Azul Marinho e Branco • Vela: Azul ou Branca • Ponto de força: Praias, cais e ondas do mar • Ervas: Alfazema, alecrim, rosas brancas • Elementos: Âncora, água do mar, conchas',
        mitologiaEgipcia: 'Hapi (Águas)',
        mitologiaGrega: 'Poseidon e Odisseu',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Da Calunga Grande', desc: 'Atuam em alto-mar espiritual descarregando miasmas e renovando o equilíbrio emocional.' },
          { nome: 'Seu Martim Pescador', desc: 'Orienta quem se sente perdido, trazendo direção, simplicidade e calma nas tempestades.' },
          { nome: 'Seu Zé do Mar / Marujo João', desc: 'Lava cargas emocionais pesadas e fortalece a estabilidade interior.' }
        ]
      },
      {
        id: 'ciganos',
        name: 'Ciganos',
        trono: 'Prosperidade',
        greeting: 'Optchá!',
        colorName: 'Carmesim, Dourado & Violeta',
        bgColor: '#B91C1C',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(251, 191, 36, 0.34) 0%, rgba(185, 28, 28, 0.25) 55%, transparent 85%), linear-gradient(135deg, #4C1D95 0%, #B91C1C 52%, #D97706 100%)',
        isLight: false,
        svgType: 'ciganos',
        fundamento: 'O Povo Cigano vibra na liberdade dos ventos de Iansã, na abundância de Oxum e no movimento de Oxumaré, celebrando a vida, a arte, a intuição e a fraternidade universal.',
        caracteristicas: 'Liberdade de espírito, intuição aguçada, alegria celebrativa, desapego do supérfluo, generosidade e respeito à natureza.',
        atuacao: 'Destravam caminhos financeiros e profissionais, despertam a intuição e a alegria de viver, harmonizam o amor e ensinam a prosperar com gratidão.',
        elementos: 'Dia: Quarta-feira / Sábado • Chakras: Frontal (intuição) e Sacro (prosperidade e alegria) • Cor: Multicolorido / Rubi e Dourado • Vela: Colorida, Dourada ou Amarela • Ponto de força: Estradas abertas, campos e fogueiras • Ervas: Canela, cravo, girassol, louro, pétalas de rosa • Elementos: Taça com água, frutas, moedas, incensos, lenços',
        mitologiaEgipcia: 'Bastet',
        mitologiaGrega: 'Hermes (Caminhos) e Tique',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Carmencita', desc: 'Força de alegria, autoestima e movimento próspero para projetos e relacionamentos.' },
          { nome: 'Esmeralda', desc: 'Atua na intuição, na prosperidade afetiva e na abertura de caminhos com leveza.' },
          { nome: 'Wladimir / Ramirez', desc: 'Destravam caminhos financeiros, protegem viagens e trazem clareza estratégica.' }
        ]
      },
      {
        id: 'malandros',
        name: 'Malandros',
        trono: 'Diplomacia',
        greeting: 'Salve a Malandragem!',
        colorName: 'Vermelho Rubi, Branco & Preto Suave',
        bgColor: '#991B1B',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(248, 250, 252, 0.24) 0%, rgba(153, 27, 27, 0.25) 55%, transparent 85%), linear-gradient(135deg, #18181B 0%, #991B1B 54%, #DC2626 100%)',
        isLight: false,
        svgType: 'malandros',
        fundamento: 'Liderados por Seu Zé Pelintra, os Malandros atuam na transição entre a direita e a esquerda da Umbanda, conhecendo profundamente a alma humana, as ruas e os desafios sociais.',
        caracteristicas: 'Diplomacia, inteligência estratégica, elegância, compaixão pelos marginalizados, sagacidade contra armadilhas e senso de justiça prática.',
        atuacao: 'Protegem nas ruas e viagens, livram de ciladas, golpes e más companhias, ajudam em causas difíceis e ensinam a caminhar com sabedoria e respeito.',
        elementos: 'Dia: Terça-feira / Sexta-feira • Chakras: Laríngeo (diplomacia) e Plexo Solar (estratégia) • Cor: Branco e Vermelho • Vela: Bicolor Branca e Vermelha • Ponto de força: Encruzilhadas, subidas de morro e ruas • Ervas: Abre-caminho, cravo branco, manjericão, arruda • Elementos: Chapéu panamá, terno branco, gravata vermelha',
        mitologiaEgipcia: 'Thoth (Astúcia)',
        mitologiaGrega: 'Hermes (Diplomacia)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Maria Navalha', desc: 'Força feminina de coragem, respeito e corte de injustiças e ciladas.' },
          { nome: 'Seu Zé Pelintra', desc: 'Grande líder da linha, mestre da diplomacia, proteção nas ruas e justiça prática.' },
          { nome: 'Seu Zé Pretinho / Camisa Listrada', desc: 'Atuam com sagacidade, livrando de golpes, falsidades e más influências.' }
        ]
      },
      {
        id: 'exus',
        name: 'Exus',
        trono: 'Consolidação',
        greeting: 'Laroyê Exu! Exu é Mojubá!',
        colorName: 'Preto Carvão & Vermelho Escarlate',
        bgColor: '#7F1D1D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(239, 68, 68, 0.30) 0%, rgba(127, 29, 29, 0.25) 55%, transparent 85%), linear-gradient(135deg, #09090B 0%, #450A0A 48%, #991B1B 100%)',
        isLight: false,
        svgType: 'exus',
        fundamento: 'Na Umbanda, os Exus são guardiões executores da Lei Divina sob o comando de Ogum e Xangô. Atuam nas zonas mais densas para proteger os espaços e manter a ordem cósmica.',
        caracteristicas: 'Vigilância incansável, objetividade, lealdade, coragem diante das trevas, dinamismo comunicador e rigor na aplicação da lei de causa e efeito.',
        atuacao: 'Guardam as porteiras espirituais, desmancham magias negativas e demandas, abrem caminhos obstruídos e protegem os trabalhadores do bem. Sua guarnição vai desde as dimensões sutis até a própria matéria, onde Exu garante que seu tutelado nunca se esqueça de honrar o corpo físico que habita.',
        elementos: 'Dia: Segunda-feira / Sexta-feira • Chakras: Básico (aterramento e proteção) e Laríngeo (comunicação) • Cor: Vermelho e Preto • Vela: Bicolor Vermelha e Preta • Ponto de força: Encruzilhadas em cruz e porteiras • Ervas: Aroeira, mamona, picão-preto, comigo-ninguém-pode • Elementos: Tridente masculino, pemba, marafo ritualístico',
        mitologiaEgipcia: 'Seth e Upuaut',
        mitologiaGrega: 'Hermes (Mensageiro) e Hécate',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Caveira', desc: 'Atua na calunga (cemitério) e na transmutação de cargas pesadas ligadas ao fim de ciclos.' },
          { nome: 'Cobra Caveira', desc: 'Guardião da calunga que une a sabedoria transmutadora da serpente ao rigor de Caveira, desfazendo magias ocultas e encerrando ciclos negativos.' },
          { nome: 'Marabô', desc: 'Guardião estrategista, ligado à diplomacia espiritual e à proteção dos caminhos profissionais.' },
          { nome: 'Sete Encruzilhadas', desc: 'Chefe de falange ligado à abertura de rumos, decisões e equilíbrio entre os quatro cantos do mundo.' },
          { nome: 'Tiriri', desc: 'Força de movimento, clareza e desmanche rápido de injustiças e feitiços.' },
          { nome: 'Tranca Rua', desc: 'Guardião das porteiras, desobstrui caminhos e protege contra demandas nas encruzilhadas.' },
          { nome: 'Sapo', desc: 'Atua nas águas paradas, mangues e áreas alagadas, absorvendo e transmutando cargas densas, miasmas e demandas pesadas.' },
          { nome: 'Veludo', desc: 'Atua no refinamento energético, na proteção contra ataques sutis e no equilíbrio emocional.' }
        ]
      },
      {
        id: 'pombagiras',
        name: 'Pombagiras',
        trono: 'Amor Próprio',
        greeting: 'Laroyê Pombagira!',
        colorName: 'Carmesim, Rosa Escuro & Dourado',
        bgColor: '#881337',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(251, 113, 133, 0.32) 0%, rgba(136, 19, 55, 0.25) 55%, transparent 85%), linear-gradient(135deg, #1F0710 0%, #881337 52%, #BE123C 100%)',
        isLight: false,
        svgType: 'pombagiras',
        fundamento: 'As Pombagiras são guardiãs femininas da Lei e da Transmutação emocional, atuando na irradiação cósmica para dissolver paixões destrutivas, carências e amarras afetivas.',
        caracteristicas: 'Força feminina, autenticidade, magnetismo, empoderamento consciente, clareza emocional e coragem para romper ciclos tóxicos.',
        atuacao: 'Trabalham diretamente no Chakra Plexo Solar, restaurando a autoestima e o amor-próprio, cortando demandas afetivas e obsessões emocionais, protegendo o feminino e ensinando o equilíbrio nos relacionamentos.',
        elementos: 'Dia: Sexta-feira • Chakras: Plexo Solar (amor-próprio e magnetismo) e Sacro (desejo e vitalidade) • Cor: Vermelho Carmim / Preto e Dourado • Vela: Vermelha ou Bicolor Vermelha e Preta • Ponto de força: Encruzilhadas em T e jardins noturnos • Ervas: Rosa vermelha, hibisco, canela, artemísia • Elementos: Taça, tridente curvo, perfume',
        mitologiaEgipcia: 'Hathor (Magnetismo) e Sekhmet (Transmutação)',
        mitologiaGrega: 'Perséfone e Afrodite (Magnetismo)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Cigana', desc: 'Une a força da esquerda à prosperidade, intuição e liberdade dos caminhos afetivos e materiais.' },
          { nome: 'Dama da Noite', desc: 'Guardiã sutil dos mistérios noturnos, proteção espiritual e discernimento do que está oculto.' },
          { nome: 'Maria Mulambo', desc: 'Atuação acolhedora e transformadora, ajuda a transmutar dores emocionais, carências e perdas.' },
          { nome: 'Maria Padilha', desc: 'Regente de falange ligada ao magnetismo, liderança feminina, amor-próprio e abertura de caminhos.' },
          { nome: 'Da Praia', desc: 'Atua nas areias e no encontro do mar com a terra, limpando dores emocionais, fortalecendo o amor-próprio e abrindo caminhos com fluidez.' },
          { nome: 'Rosa Caveira', desc: 'Força da calunga que corta laços tóxicos, obsessões e demandas ocultas com rigor e clareza.' },
          { nome: 'Sete Saias', desc: 'Vibração dinâmica de renovação, autoestima, movimento e alegria de viver.' }
        ]
      },
      {
        id: 'exus-mirins',
        name: 'Exus Mirins',
        trono: 'Sagacidade',
        greeting: 'Laroyê Exu Mirim!',
        colorName: 'Preto, Roxo Elétrico & Vermelho',
        bgColor: '#3B0764',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(168, 85, 247, 0.34) 0%, rgba(59, 7, 100, 0.25) 55%, transparent 85%), linear-gradient(135deg, #09090B 0%, #3B0764 52%, #7F1D1D 100%)',
        isLight: false,
        svgType: 'exus-mirins',
        fundamento: 'Os Exus Mirins são guardiões sutis e ágeis da esquerda umbandista que atuam nas camadas mais ocultas e inconscientes, desfazendo nós energéticos escondidos.',
        caracteristicas: 'Rapidez impressionante, perspicácia, irreverência bem-intencionada, capacidade de enxergar o que está oculto e leveza transformadora.',
        atuacao: 'Cortam larvas astrais, pensamentos obsessivos, medos ocultos e armadilhas sutis que passam despercebidas, trazendo alívio imediato e proteção.',
        elementos: 'Dia: Segunda-feira / Sexta-feira • Chakras: Frontal (perspicácia oculta) e Básico (agilidade) • Cor: Roxo / Preto e Vermelho • Vela: Bicolor Preta e Vermelha ou Roxa • Ponto de força: Encruzilhadas, becos e trilhas • Ervas: Picão-preto, arruda, guiné, casca de alho • Elementos: Pião, pembas coloridas',
        mitologiaEgipcia: 'Harpócrates (Oculto)',
        mitologiaGrega: 'Hermes (Sagacidade)',
        qualidadesLabel: 'Principais Falanges',
        qualidades: [
          { nome: 'Faisquinha', desc: 'Desfaz nós energéticos escondidos com agilidade e leveza.' },
          { nome: 'Sete Porteirinhas', desc: 'Guardião sutil de passagens e becos energéticos, protegendo contra armadilhas ocultas.' },
          { nome: 'Toquinho', desc: 'Atua na limpeza rápida de larvas astrais e pensamentos obsessivos.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-5',
    shortTitle: 'Advertência',
    fullTitle: 'Espiritualidade Inferior',
    description: 'Aviso sobre espíritos desencarnados (Eguns) que podem se passar por Orixás.',
    entities: [
      {
        id: 'egum',
        name: 'Egum',
        trono: 'Não é Orixá',
        greeting: 'Cuidado e Discernimento',
        colorName: 'Vermelho Alerta, Cinza Fumaça & Preto',
        bgColor: '#1C1917',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(220, 38, 38, 0.22) 0%, rgba(28, 25, 23, 0.45) 55%, transparent 85%), linear-gradient(135deg, #09090B 0%, #1C1917 52%, #450A0A 100%)',
        isLight: false,
        isWarningCard: true,
        svgType: 'egum',
        fundamento: 'Egum não é um Orixá, nem uma divindade da natureza. Trata-se de um espírito desencarnado - frequentemente desorientado, preso a paixões materiais, mágoas ou desequilíbrios. Este card foi inserido em oposição direta aos Orixás Funfuns e à Mãe Divina exclusivamente como uma nota de advertência e proteção espiritual.',
        caracteristicas: 'Em ambientes ou práticas sem fundamento, estudo e vigilância, Eguns e espíritos mistificadores podem se passar por Orixás, guias ou guardiões para obter atenção, alimento energético ou controle sobre o médium e os consulentes. Costumam incentivar vaidade, medo, divisão, dependência emocional ou atitudes contrárias à caridade.',
        atuacao: 'A verdadeira atuação espiritual de um Orixá ou guia de luz sempre promove equilíbrio, lucidez, humildade e liberdade de consciência. Diante de qualquer manifestação que gere ameaça, ego inflamado, confusão mental ou promessas ilusórias, o recomendado é o recolhimento, a oração, o estudo sério e o afastamento da prática até que haja discernimento.',
        elementos: '',
        mitologiaEgipcia: '',
        mitologiaGrega: '',
        qualidadesLabel: '',
        qualidades: []
      }
    ]
  }
];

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
    `
  };

  return commonWrapperStart + (shapes[type] || shapes['apex-crown']) + commonWrapperEnd;
}
const savedAmbient = readLocalStorage(STORAGE_KEY_AMBIENT);
const state = {
  activeLevelIndex: 0,
  activeEntityIndexByLevel: PYRAMID_LEVELS.map(() => 0),
  currentEntity: PYRAMID_LEVELS[0].entities[0],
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

function renderPyramid() {
  if (!verticalContainer) return;
  verticalContainer.innerHTML = '';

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
      if (levelIdx === 0 && entityIdx === 0) {
        slide.classList.add('is-active');
      }
      slide.dataset.levelIndex = String(levelIdx);
      slide.dataset.entityIndex = String(entityIdx);
      slide.dataset.entityId = entity.id;

      const safeLevelTitle = escapeHtml(level.shortTitle);
      const safeTrono = escapeHtml(entity.trono);
      const safeName = escapeHtml(entity.name);
      const safeGreeting = escapeHtml(entity.greeting);
      const safeId = escapeHtml(entity.id);

      slide.innerHTML = `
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
            renderMinimap();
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

  if (document.body) {
    if (entity.isLight) {
      document.body.classList.remove('theme-dark');
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
      document.body.classList.add('theme-dark');
    }
  }

  document.querySelectorAll('.entity-slide').forEach((slide) => {
    const sLevel = Number(slide.dataset.levelIndex);
    const sEntity = Number(slide.dataset.entityIndex);
    slide.classList.toggle('is-active', sLevel === levelIdx && sEntity === entityIdx);
  });

  renderMinimap();
}

function renderMinimap() {
  if (!minimapEl) return;

  const activeLevelIdx = state.activeLevelIndex;
  const activeEntityIdx = state.activeEntityIndexByLevel[activeLevelIdx] || 0;
  const activeLevel = PYRAMID_LEVELS[activeLevelIdx];
  const activeEntity = activeLevel.entities[activeEntityIdx];

  minimapEl.innerHTML = '';

  PYRAMID_LEVELS.forEach((level, lIdx) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-center gap-1';

    level.entities.forEach((entity, eIdx) => {
      const isCurrent = lIdx === activeLevelIdx && eIdx === activeEntityIdx;
      const isLevelSaved = lIdx !== activeLevelIdx && state.activeEntityIndexByLevel[lIdx] === eIdx;

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.draggable = false;
      dot.title = `${level.shortTitle}: ${entity.name}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `${level.shortTitle}: ${entity.name}`);
      dot.setAttribute('aria-selected', String(isCurrent));
      dot.className = `rounded-full transition-all duration-200 cursor-pointer ${
        isCurrent
          ? 'w-3.5 h-1.5 sm:w-4 sm:h-1.5 opacity-100 scale-110'
          : isLevelSaved
            ? 'w-2 h-1.5 opacity-60 hover:opacity-95'
            : 'w-1.5 h-1.5 opacity-30 hover:opacity-80'
      }`;
      dot.style.backgroundColor = 'currentColor';
      dot.addEventListener('dragstart', (e) => e.preventDefault());
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigateTo(lIdx, eIdx);
      });

      row.appendChild(dot);
    });

    minimapEl.appendChild(row);
  });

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

function drawAmbientSymbol(ctx, p, isLightTheme) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  const strokeColor = isLightTheme
    ? `rgba(146, 102, 24, ${p.alpha})`
    : `rgba(255, 255, 255, ${p.alpha})`;

  const glowInner = isLightTheme
    ? `rgba(245, 158, 11, ${Math.min(0.24, p.alpha + 0.07)})`
    : `rgba(255, 255, 255, ${Math.min(0.28, p.alpha + 0.09)})`;

  const glowOuter = isLightTheme
    ? 'rgba(245, 158, 11, 0)'
    : 'rgba(255, 255, 255, 0)';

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
  const isLightTheme = state.currentEntity ? state.currentEntity.isLight : true;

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

    drawAmbientSymbol(ambientCtx, p, isLightTheme);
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

  const bgQualidades = entity.isLight
    ? 'rgba(23, 23, 23, 0.16)'
    : 'rgba(255, 255, 255, 0.24)';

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

function initAppOrixas() {
  if (appOrixasInitialized) return;
  appOrixasInitialized = true;

  renderPyramid();
  setupObservers();
  applyActiveEntity(0, 0);
  initAmbientParticles();
  updateAmbientToggleUI();
  startAmbientAnimation();
  bindEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAppOrixas);
} else {
  initAppOrixas();
}
