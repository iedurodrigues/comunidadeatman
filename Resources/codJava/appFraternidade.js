let ultimaCorAplicada = '';
let isProgrammaticScroll = false;
let programmaticScrollToken = 0;
let openModalTimer = null;
let appFraternidadeInitialized = false;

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

const PYRAMID_LEVELS = [
  {
    id: 'nivel-1',
    shortTitle: 'Ápice',
    fullTitle: 'Ápice da Pirâmide • A Fonte Primordial',
    description: 'A Presença Divina EU SOU e a Chama Trina unificada que sustenta toda a criação.',
    entities: [
      {
        id: 'presenca-eu-sou',
        name: 'EU SOU & Chama Trina',
        trono: 'Unidade Primordial',
        greeting: 'Eu Sou a Luz do Mundo em ação.',
        colorName: 'Branco Cristalino, Azul, Dourado & Rosa',
        bgColor: '#F8FAFC',
        bgGradient: 'radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.96) 0%, rgba(254, 249, 195, 0.34) 48%, transparent 82%), linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #FCE7F3 100%)',
        isLight: true,
        svgType: 'chama-trina',
        fundamento: 'No ápice da hierarquia da Grande Fraternidade Branca reside a Presença EU SOU (o Cristo Pessoal e a Centelha Divina individualizada em cada ser). Sua manifestação no coração humano ocorre através da Chama Trina - o equilíbrio perfeito entre o Poder Divino (Azul), a Sabedoria (Dourado) e o Amor Incondicional (Rosa).',
        caracteristicas: 'Representa a síntese absoluta de todos os Sete Raios antes de qualquer desdobramento vibracional. É a fonte de soberania espiritual, discernimento, amor universal e vontade divina que habita o centro silencioso da consciência.',
        atuacao: 'Irradia clareza, alinhamento interior e conexão direta com a Fonte Criadora. Quando equilibrada, a Chama Trina dissolve a ilusão de separação e guia cada escolha com retidão, compaixão e lucidez.',
        vibracoes: 'Dia: Todos os dias • Chakra: Cardíaco (Câmara Secreta do Coração) • Cor: Branco Cristalino (Síntese Azul, Dourado e Rosa) • Símbolo: Chama Trina e Círculo Infinito • Templo Etérico: O próprio coração humano em estado de presença',
        oracao: 'Amada Presença EU SOU, eu vos reverencio em meu coração. Selai minha mente, minhas emoções e meu corpo na Luz da Chama Trina. Que o Poder Azul, a Sabedoria Dourada e o Amor Rosa atuem em perfeito equilíbrio através de mim, agora e sempre. Assim é.',
        hierarquiaLabel: 'Hierarquia & Aspectos da Unidade',
        hierarquia: [
          { nome: 'Alfa e Ômega (O Todo)', desc: 'A polaridade cósmica primordial de onde emanam todos os raios e hierarquias de luz.' },
          { nome: 'Presença EU SOU', desc: 'A identidade divina individualizada, sempre pura e intacta além das experiências da matéria.' },
          { nome: 'Santo Cristo Pessoal', desc: 'O mediador interno entre a Presença EU SOU e a personalidade humana encarnada.' },
          { nome: 'Chama Trina', desc: 'Pluma Azul (Poder/Fé), Pluma Dourada (Sabedoria) e Pluma Rosa (Amor) atuando em unidade.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-2',
    shortTitle: 'Os Sete Raios',
    fullTitle: 'Os Sete Raios • As Sete Chamas da Criação',
    description: 'As sete grandes emanações vibracionais da Grande Fraternidade Branca e suas hierarquias de luz.',
    entities: [
      {
        id: 'raio-azul',
        name: '1º Raio • Azul',
        trono: 'Vontade, Fé & Proteção',
        greeting: 'Em nome da Amada Presença EU SOU, que a Vontade Divina se faça em mim.',
        colorName: 'Azul Safira & Prata Celeste',
        bgColor: '#1E3A8A',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(96, 165, 250, 0.34) 0%, rgba(30, 58, 138, 0.28) 55%, transparent 85%), linear-gradient(135deg, #0F172A 0%, #1E3A8A 52%, #2563EB 100%)',
        isLight: false,
        svgType: 'raio-azul',
        fundamento: 'O 1º Raio irradia a Vontade Divina, o poder espiritual construtivo, a fé inabalável e a proteção da integridade da alma. É a chama que dá direção, coragem e firmeza para que os propósitos elevados se manifestem no mundo físico.',
        caracteristicas: 'Liderança justa, determinação, lealdade, obediência à lei espiritual, discernimento e proteção contra influências dissonantes. Transmuta o medo, a indecisão, o autoritarismo e o apego ao controle pessoal.',
        atuacao: 'Fortalece o propósito de vida, corta laços energéticos nocivos através da Espada Flamejante, ampara momentos de crise com coragem e inspira decisões firmes baseadas na verdade.',
        vibracoes: 'Dia: Domingo • Chakra: Laríngeo (Poder da Palavra e da Vontade) • Cor: Azul Safira • Símbolo: Espada de Luz Azul e Escudo • Templo Etérico: Darjeeling (Índia) e Banff (Canadá)',
        oracao: 'Em nome da Amada Presença Divina EU SOU em mim, invoco o Raio Azul do Poder e da Vontade de Deus. Amado Mestre El Morya e Arcanjo Miguel, envolvam-me em seu manto de luz azul safira. Cortem e libertem com a espada flamejante tudo o que não pertence à Luz. EU SOU a fé em ação, EU SOU a proteção invencível aqui e agora. Assim é, está feito!',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Azul',
        hierarquia: [
          { nome: 'Elohim: Hércules e Amazônia', desc: 'Arquitetos cósmicos da força divina, da decisão e da determinação criadora.' },
          { nome: 'Arcanjo e Arquia: Miguel e Fé', desc: 'Defensores da luz, senhores da Espada Flamejante que secciona ilusões e protege os caminhos.' },
          { nome: 'Chohan (Mestre): El Morya', desc: 'Grande mentor da Vontade Divina, da fé disciplinada e da liderança ética na Terra.' },
          { nome: 'Portadores Humanos: Abraão e Sir Thomas More', desc: 'Exemplos históricos de firmeza de consciência, integridade moral e lealdade aos princípios elevados.' }
        ]
      },
      {
        id: 'raio-dourado',
        name: '2º Raio • Dourado',
        trono: 'Sabedoria & Iluminação',
        greeting: 'Eu Sou a Sabedoria e a Iluminação Divina em ação.',
        colorName: 'Amarelo Ouro & Âmbar Solar',
        bgColor: '#B45309',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(254, 240, 138, 0.42) 0%, rgba(217, 119, 6, 0.25) 55%, transparent 85%), linear-gradient(135deg, #451A03 0%, #B45309 52%, #EAB308 100%)',
        isLight: false,
        svgType: 'raio-dourado',
        fundamento: 'O 2º Raio rege a Sabedoria Divina, a iluminação mental, o discernimento e o verdadeiro conhecimento que transcende a mera acumulação intelectual. É a chama dos grandes instrutores e educadores da humanidade.',
        caracteristicas: 'Lucidez, paciência, compreensão profunda, foco nos estudos, serenidade analítica e abertura à verdade. Transmuta a ignorância, a vaidade intelectual, a confusão mental e o orgulho.',
        atuacao: 'Clareia decisões complexas, auxilia estudantes, pesquisadores e terapeutas, expande a percepção intuitiva e ajuda a transformar conhecimento em sabedoria prática.',
        vibracoes: 'Dia: Segunda-feira • Chakra: Coronário (Iluminação e Conexão Superior) • Cor: Amarelo Dourado • Símbolo: Lótus de Mil Pétalas e Chama Solar • Templo Etérico: Royal Teton (EUA)',
        oracao: 'EU SOU a constância na procura da perfeição. EU SOU a sabedoria que revela o poder e o amor do Pai. Amados Mestres Lanto e Kuthumi, e Arcanjo Jofiel, derramem a Chama Dourada da iluminação sobre a minha mente. EU SOU o discernimento perfeito, a clareza e a inteligência divina em ação na minha vida.',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Dourado',
        hierarquia: [
          { nome: 'Elohim: Cassiopeia e Minerva', desc: 'Soberanos da percepção cósmica e da luz que dissolve as sombras da ignorância.' },
          { nome: 'Arcanjo e Arquia: Jofiel e Constância', desc: 'Irradiam iluminação, clareza de pensamento e perseverança na busca da verdade.' },
          { nome: 'Chohan (Mestre): Lanto', desc: 'Mestre da sabedoria serena, do respeito à vida e da reverência pela instrução sagrada.' },
          { nome: 'Portadores Humanos: Confúcio e Pitágoras', desc: 'Pensadores e mestres que traduziram leis cósmicas em ética, filosofia e harmonia matemática.' }
        ]
      },
      {
        id: 'raio-rosa',
        name: '3º Raio • Rosa',
        trono: 'Amor & Compaixão',
        greeting: 'Eu Sou o Amor Divino em plena manifestação.',
        colorName: 'Rosa Quartzo & Dourado Rosé',
        bgColor: '#BE185D',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(251, 207, 232, 0.42) 0%, rgba(190, 24, 93, 0.28) 55%, transparent 85%), linear-gradient(135deg, #500724 0%, #BE185D 52%, #F472B6 100%)',
        isLight: false,
        svgType: 'raio-rosa',
        fundamento: 'O 3º Raio manifesta o Amor Incondicional, a adoração, a gratidão, a beleza e a coesão que mantém o universo unido. É a chama que cura a separação, o julgamento e a dureza emocional.',
        caracteristicas: 'Ternura, diplomacia, empatia, perdão genuíno, apreço artístico e sensibilidade criadora. Transmuta a mágoa, o ciúme, o egoísmo, a carência afetiva e a intolerância.',
        atuacao: 'Harmoniza relacionamentos e ambientes familiares, cultiva o amor-próprio saudável, inspira a arte elevada e dissolve conflitos através da escuta e da compaixão.',
        vibracoes: 'Dia: Terça-feira • Chakra: Cardíaco (Centro do Amor Universal) • Cor: Rosa • Símbolo: Rosa Dourada e Estrela de Seis Pontas • Templo Etérico: Château de Liberté (França)',
        oracao: 'Bem-amada Presença Divina EU SOU em mim, bem-amada Mestra Rowena e Arcanjo Samuel, acendam em meu coração a Chama Rosa do Amor Incondicional. Que o Amor Divino dissolva toda mágoa, julgamento e desarmonia. EU SOU o amor, a compaixão e a gratidão manifestados em cada pensamento, palavra e atitude.',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Rosa',
        hierarquia: [
          { nome: 'Elohim: Órion e Angélica', desc: 'Guardiões do amor cósmico e da atração magnética que sustenta a harmonia entre os mundos.' },
          { nome: 'Arcanjo e Arquia: Chamuel e Caridade', desc: 'Mensageiros do conforto afetivo, da gratidão e da restauração dos vínculos de paz.' },
          { nome: 'Chohan (Mestre): Rowena', desc: 'Mestra da beleza, da cultura, da criatividade elevada e da união fraterna.' },
          { nome: 'Portadores Humanos: Bernardo de Claraval e Joana d’Arc (aspecto devocional)', desc: 'Almas cuja devoção e compaixão impulsionaram a fraternidade e o serviço desinteressado.' }
        ]
      },
      {
        id: 'raio-branco',
        name: '4º Raio • Branco',
        trono: 'Arte & Ascensão',
        greeting: 'Eu Sou a Pureza e a Luz da Ressurreição.',
        colorName: 'Branco Cristalino & Prata Luminescente',
        bgColor: '#E2E8F0',
        bgGradient: 'radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.96) 0%, rgba(226, 232, 240, 0.55) 52%, transparent 84%), linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 52%, #F1F5F9 100%)',
        isLight: true,
        svgType: 'raio-branco',
        fundamento: 'O 4º Raio é a chama da Pureza, da disciplina espiritual, da beleza arquitetônica e da Ascensão. Atua como a ponte central entre os três primeiros raios (superiores) e os três últimos (de manifestação prática).',
        caracteristicas: 'Integridade, simplicidade, ordem, inspiração artística, elevação estética e clareza de intenções. Transmuta a estagnação, a desordem mental, o desânimo e a impureza emocional.',
        atuacao: 'Auxilia na purificação de hábitos e pensamentos, inspira arquitetos, músicos e criadores, traz disciplina leve para o cotidiano e prepara a consciência para saltos evolutivos.',
        vibracoes: 'Dia: Quarta-feira • Chakra: Básico (A Base da Ascensão da Luz) • Cor: Branco Cristal • Símbolo: Pirâmide de Luz e Lírio Branco • Templo Etérico: Luxor (Egito)',
        oracao: 'Em nome da Presença EU SOU, invoco o Mestre Seraphis Bey, o Arcanjo Gabriel e os Elohim Astrea e Pureza. Derramem a Chama Branco-Cristal da Ascensão sobre todo o meu ser. Purifiquem meus corpos físico, mental e emocional, elevando a minha vibração ao padrão da perfeição divina. EU SOU a pureza e a luz da ressurreição.',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Branco',
        hierarquia: [
          { nome: 'Elohim: Claire e Astréa', desc: 'Sustentam a pureza original do plano divino e o círculo cósmico que dissolve densidades.' },
          { nome: 'Arcanjo e Arquia: Gabriel e Esperança', desc: 'Anunciadores da renovação, da disciplina sagrada e da clareza do propósito da alma.' },
          { nome: 'Chohan (Mestre): Serapis Bey', desc: 'Mestre da disciplina da Ascensão, da arquitetura sagrada e da firmeza luminosa.' },
          { nome: 'Portadores Humanos: Leonardo da Vinci e Mozart', desc: 'Gênios que canalizaram a proporção, a beleza e a harmonia celestial na arte humana.' }
        ]
      },
      {
        id: 'raio-verde',
        name: '5º Raio • Verde',
        trono: 'Cura, Verdade & Ciência',
        greeting: 'Eu Sou a Verdade e a Cura Perfeita em manifestação.',
        colorName: 'Verde Esmeralda & Jade Luminoso',
        bgColor: '#047857',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(52, 211, 153, 0.36) 0%, rgba(4, 120, 87, 0.28) 55%, transparent 85%), linear-gradient(135deg, #022C22 0%, #047857 52%, #10B981 100%)',
        isLight: false,
        svgType: 'raio-verde',
        fundamento: 'O 5º Raio irradia a Verdade, a cura integral, a consagração, a ciência e a prosperidade equilibrada. É a chama que restaura a matriz original de saúde no corpo, na mente e nas emoções.',
        caracteristicas: 'Objetividade científica aliada à espiritualidade, rigor ético, poder de concentração, franqueza e capacidade curadora. Transmuta a ilusão, a desonestidade, a doença e a escassez.',
        atuacao: 'Apoia médicos, terapeutas e cientistas, ilumina diagnósticos e buscas pela verdade, equilibra a saúde energética e manifesta abundância com propósito.',
        vibracoes: 'Dia: Quinta-feira • Chakra: Frontal (Visão da Verdade e Consagração) • Cor: Verde Esmeralda • Símbolo: Caduceu de Luz e Esmeralda • Templo Etérico: Ilha de Creta (Grécia)',
        oracao: 'Amada Presença EU SOU, invoco a Chama Verde da Cura e da Verdade. Amado Mestre Hilarion e Arcanjo Rafael, envolvam cada célula, órgão e átomo do meu corpo físico com a luz verde-esmeralda. Que toda doença, dor ou ilusão seja dissolvida agora. EU SOU a saúde perfeita, a verdade e o equilíbrio divino.',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Verde',
        hierarquia: [
          { nome: 'Elohim: Vista (Ciclope) e Cristal', desc: 'Soberanos da visão concentrada, da música das esferas e da verdade imaculada.' },
          { nome: 'Arcanjo e Arquia: Rafael e Mãe Maria', desc: 'Grandes sustentadores da cura física e emocional, da consagração e do amparo maternal.' },
          { nome: 'Chohan (Mestre): Hilarion', desc: 'Mestre da ciência sagrada, da cura holística e da busca sincera pela verdade.' },
          { nome: 'Portadores Humanos: Hipócrates e Nicolau Copérnico', desc: 'Pioneiros que dedicaram suas vidas à cura ética e ao desvendar das leis da natureza.' }
        ]
      },
      {
        id: 'raio-rubi',
        name: '6º Raio • Rubi-Dourado',
        trono: 'Paz, Devoção & Serviço',
        greeting: 'Eu Sou a Paz e o Serviço Amoroso em ação.',
        colorName: 'Rubi, Púrpura Solar & Ouro',
        bgColor: '#9A3412',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(251, 146, 60, 0.36) 0%, rgba(154, 52, 18, 0.30) 55%, transparent 85%), linear-gradient(135deg, #431407 0%, #9A3412 52%, #EA580C 100%)',
        isLight: false,
        svgType: 'raio-rubi',
        fundamento: 'O 6º Raio manifesta a Paz interior, a graça, o serviço desinteressado (ministração) e a devoção sincera. É a chama que ensina a servir ao bem comum com humildade e constância.',
        caracteristicas: 'Altruísmo, serenidade em meio ao caos, empatia prática, doação silenciosa e equilíbrio emocional. Transmuta a ansiedade, a agitação, o fanatismo religioso e o ressentimento.',
        atuacao: 'Traz calma para situações de conflito, apoia trabalhadores sociais e cuidadores, dissolve tensões nervosas e ancora a paz verdadeira no cotidiano.',
        vibracoes: 'Dia: Sexta-feira • Chakra: Plexo Solar (Paz Emocional e Serviço) • Cor: Rubi com Dourado • Símbolo: Pomba da Paz e Cálice Dourado • Templo Etérico: Monte das Oliveiras / Arábia',
        oracao: 'Em nome do EU SOU O QUE EU SOU, invoco a Chama Rubi-Dourada da Paz e da Devoção. Amada Mestra Nada, Mestre Jesus e Arcanjo Uriel, preencham meu ser e meu lar com a serenidade suprema. Que eu seja um instrumento da paz, do perdão e do serviço desinteressado à humanidade.',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Rubi-Dourado',
        hierarquia: [
          { nome: 'Elohim: Tranquilino e Pacífica', desc: 'Irradiam a serenidade cósmica que acalma tempestades emocionais e mentais.' },
          { nome: 'Arcanjo e Arquia: Uriel e Aurora', desc: 'Guardiões da paz, do serviço fraterno e do amparo espiritual nas horas difíceis.' },
          { nome: 'Chohan (Mestra): Nada', desc: 'Mestra da ministração, da paz interior e da escuta compassiva junto aos que sofrem.' },
          { nome: 'Portadores Humanos: São Francisco de Assis e Madre Teresa', desc: 'Exemplos vivos de paz ativa, humildade e serviço amoroso à humanidade.' }
        ]
      },
      {
        id: 'raio-violeta',
        name: '7º Raio • Violeta',
        trono: 'Transmutação & Perdão',
        greeting: 'Eu Sou um ser de Fogo Violeta, Eu Sou a pureza que Deus deseja.',
        colorName: 'Violeta Ametista & Lavanda Real',
        bgColor: '#6D28D9',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(196, 181, 253, 0.36) 0%, rgba(109, 40, 217, 0.28) 55%, transparent 85%), linear-gradient(135deg, #2E1065 0%, #6D28D9 52%, #9333EA 100%)',
        isLight: false,
        svgType: 'raio-violeta',
        fundamento: 'O 7º Raio é a chama regente da Nova Era de Aquário: a energia alquímica da Transmutação, do perdão, da misericórdia e da liberdade espiritual. Dissolve registros cármicos densos sem dor, transformando-os em luz.',
        caracteristicas: 'Renovação, elegância espiritual, desapego, senso de justiça restauradora, capacidade de perdoar e diplomacia. Transmuta ressentimentos antigos, culpa, rigidez e padrões repetitivos.',
        atuacao: 'Limpa memórias emocionais dolorosas, acelera a liberação de carmas pesados, renova ambientes carregados e abre caminho para a liberdade de consciência.',
        vibracoes: 'Dia: Sábado • Chakra: Sacro / Esplênico (Transmutação e Renovação) • Cor: Violeta Ametista • Símbolo: Cruz de Malta Violeta e Chama Transmutadora • Templo Etérico: Caverna dos Símbolos (EUA) e Transilvânia',
        oracao: 'EU SOU um ser de Fogo Violeta, EU SOU a pureza que Deus deseja. Amado Mestre Saint Germain e Arcanjo Ezequiel, envolvam-me num pilar de Chama Violeta transmutadora. Consumam e dissolvam toda energia mal qualificada, carma negativo e limitação do passado, presente e futuro, transformando tudo em luz e liberdade.',
        hierarquiaLabel: 'Hierarquia & Portadores do Raio Violeta',
        hierarquia: [
          { nome: 'Elohim: Arcturus e Vitória', desc: 'Arquitetos do ritmo cósmico, da inovação e da liberdade evolutiva.' },
          { nome: 'Arcanjo e Arquia: Zadkiel e Ametista', desc: 'Senhores da invocação do Fogo Violeta, da misericórdia e do perdão liberador.' },
          { nome: 'Chohan (Mestre): Saint Germain', desc: 'O grande alquimista da Nova Era, mestre da liberdade, da diplomacia e da transmutação.' },
          { nome: 'Portadores Humanos: Francis Bacon e Cristóvão Colombo', desc: 'Nomes associados à expansão de horizontes, à filosofia renovadora e à abertura de novos ciclos.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-3',
    shortTitle: 'Conselho Cármico',
    fullTitle: 'Conselho Cármico & Hierarquia Planetária',
    description: 'Os grandes mentores e sustentadores da evolução planetária na Grande Fraternidade Branca.',
    entities: [
      {
        id: 'sanat-kumara',
        name: 'Sanat Kumara',
        trono: 'Sustentação Planetária',
        greeting: 'Salve a Chama da Vida que sustenta a Terra.',
        colorName: 'Branco Dourado & Azul Cósmico',
        bgColor: '#0F172A',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(253, 224, 71, 0.28) 0%, rgba(15, 23, 42, 0.35) 55%, transparent 85%), linear-gradient(135deg, #020617 0%, #0F172A 52%, #1E3A8A 100%)',
        isLight: false,
        svgType: 'sanat-kumara',
        fundamento: 'Conhecido como o Ancião dos Dias, Sanat Kumara é o grande regente espiritual que manteve acesa a Chama Trina da Terra nos momentos mais densos da evolução humana, ancorando o plano divino em Shambala.',
        caracteristicas: 'Compaixão planetária, paciência milenar, firmeza inabalável, visão panorâmica da evolução e sacrifício amoroso pelo despertar da humanidade.',
        atuacao: 'Inspira os grandes ciclos de renovação coletiva, sustenta os conselhos de luz da Terra e coordena a atuação integrada dos Sete Raios.',
        vibracoes: 'Dia: Todos os ciclos sagrados • Chakra: Estrela da Alma • Cor: Dourado e Branco Estelar • Símbolo: Sol Alado e Chama de Shambala • Templo Etérico: Shambala (Deserto de Gobi)',
        oracao: 'Grande Ancião dos Dias, Sanat Kumara, sustentai a Chama da Vida na Terra e em meu coração. Que a luz de Shambala inspire sabedoria, coragem e amor em toda a humanidade neste ciclo de renovação. Assim é.',
        hierarquiaLabel: 'Conselho & Sustentadores',
        hierarquia: [
          { nome: 'Sanat Kumara', desc: 'Regente primordial da Hierarquia Espiritual da Terra e guardião da Chama de Shambala.' },
          { nome: 'Senhor Gautama (Buda)', desc: 'Atual Senhor do Mundo, irradiando o equilíbrio sereno do Caminho do Meio.' },
          { nome: 'Mestre Maitreya e Mestre Jesus', desc: 'Instrutores Mundiais que sustentam a consciência crística e a fraternidade universal.' },
          { nome: 'Kwan Yin e Pórtia', desc: 'Membros do Conselho Cármico ligados à Misericórdia e à Justiça Divina.' }
        ]
      },
      {
        id: 'senhores-carma',
        name: 'Conselho Cármico',
        trono: 'Misericórdia',
        greeting: 'Que toda ação encontre equilíbrio, aprendizado e luz.',
        colorName: 'Púrpura Profundo & Prata',
        bgColor: '#3B0764',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(216, 180, 254, 0.28) 0%, rgba(59, 7, 100, 0.35) 55%, transparent 85%), linear-gradient(135deg, #1E1B4B 0%, #3B0764 52%, #581C87 100%)',
        isLight: false,
        svgType: 'carma',
        fundamento: 'O Conselho Cármico é o tribunal de sabedoria e misericórdia que acompanha a lei de causa e efeito para a humanidade. Não atua para punir, mas para oferecer oportunidades justas de aprendizado e reequilíbrio.',
        caracteristicas: 'Imparcialidade amorosa, lucidez cósmica, memória dos ciclos da alma e equidade absoluta entre rigor e compaixão.',
        atuacao: 'Avalia os pedidos de dispensação espiritual, auxilia almas no planejamento de suas encarnações e harmoniza o saldo energético coletivo.',
        vibracoes: 'Dia: Solstícios e ciclos anuais • Chakra: Frontal e Coronário • Cor: Púrpura, Dourado e Branco • Símbolo: Balança de Luz e Roda do Tempo • Templo Etérico: Royal Teton',
        oracao: 'Amado Conselho Cármico, peço humildemente sabedoria e misericórdia para aprender com cada experiência da minha jornada. Que toda dívida ou desequilíbrio seja transmutado em consciência, paz e serviço ao bem comum. Assim é.',
        hierarquiaLabel: 'Principais Representantes',
        hierarquia: [
          { nome: 'Pórtia (Deusa da Justiça)', desc: 'Sustenta a balança entre a lei cósmica e a oportunidade de redenção.' },
          { nome: 'Kwan Yin (Deusa da Misericórdia)', desc: 'Irradia a compaixão infinita que suaviza o rigor da lei.' },
          { nome: 'Nada e Pallas Atena', desc: 'Atuam respectivamente na verdade emocional e na verdade divina imparcial.' },
          { nome: 'Grande Diretor Divino', desc: 'Zela pela pureza dos registros da alma e pela evolução das civilizações.' }
        ]
      }
    ]
  },
  {
    id: 'nivel-4',
    shortTitle: 'Discernimento',
    fullTitle: 'Nota de Discernimento • Vigilância Interior',
    description: 'Alerta sobre o ego espiritual e a mistificação no caminho da luz.',
    entities: [
      {
        id: 'ego-espiritual',
        name: 'Ego Espiritual',
        trono: 'Não é Hierarquia de Luz',
        greeting: 'Vigilância, Humildade e Lucidez',
        colorName: 'Vermelho Alerta, Cinza Chumbo & Preto',
        bgColor: '#1C1917',
        bgGradient: 'radial-gradient(circle at 50% 32%, rgba(220, 38, 38, 0.22) 0%, rgba(28, 25, 23, 0.45) 55%, transparent 85%), linear-gradient(135deg, #09090B 0%, #1C1917 52%, #450A0A 100%)',
        isLight: false,
        isWarningCard: true,
        svgType: 'alerta',
        fundamento: 'O ego espiritual não faz parte dos Sete Raios nem da Grande Fraternidade Branca. Trata-se da apropriação da linguagem sagrada pela vaidade, pelo desejo de poder ou pela necessidade de se sentir superior aos demais. Este card atua como nota de proteção e discernimento.',
        caracteristicas: 'Costuma se manifestar através de promessas grandiosas, títulos autoimpostos, exclusividade espiritual, medo, dependência de gurus ou desprezo pela vida simples e prática.',
        atuacao: 'A verdadeira atuação dos Mestres e dos Raios sempre promove simplicidade, responsabilidade pessoal, paz, senso crítico e liberdade de consciência. Diante de qualquer ensinamento que gere vaidade, medo ou isolamento, o caminho seguro é o recolhimento, o estudo sério e o retorno à humildade.',
        vibracoes: '',
        oracao: '',
        hierarquiaLabel: '',
        hierarquia: []
      }
    ]
  }
];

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
  activeEntityIndexByLevel: PYRAMID_LEVELS.map(() => 0),
  currentEntity: PYRAMID_LEVELS[0].entities[0],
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

function isAnyOverlayOpen() {
  return (
    !detailModal.classList.contains('hidden') ||
    !searchOverlay.classList.contains('hidden')
  );
}

function syncOverlayLockState() {
  document.body.classList.toggle('is-overlay-open', isAnyOverlayOpen());
}

function renderPyramid() {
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
  state.activeLevelIndex = levelIdx;
  state.activeEntityIndexByLevel[levelIdx] = entityIdx;

  const entity = PYRAMID_LEVELS[levelIdx].entities[entityIdx];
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

  if (entity.isLight) {
    document.body.classList.remove('theme-dark');
    document.body.classList.add('theme-light');
  } else {
    document.body.classList.remove('theme-light');
    document.body.classList.add('theme-dark');
  }

  document.querySelectorAll('.entity-slide').forEach((slide) => {
    const sLevel = Number(slide.dataset.levelIndex);
    const sEntity = Number(slide.dataset.entityIndex);
    if (sLevel === levelIdx && sEntity === entityIdx) {
      slide.classList.add('is-active');
    } else {
      slide.classList.remove('is-active');
    }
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

const ambientCanvas = document.getElementById('ambient-canvas');
const ambientCtx = ambientCanvas.getContext('2d');
const SYMBOL_TYPES = ['orb', 'orb', 'orb', 'star', 'crescent', 'triangle', 'cross-dot'];
let particles = [];
let ambientRafId = null;
let canvasWidth = 0;
let canvasHeight = 0;

function resizeAmbientCanvas() {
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
  if (!state.ambientEnabled || document.hidden) {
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
  if (!state.ambientEnabled || document.hidden) return;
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

  const bgOracao = entity.isLight
    ? 'rgba(23, 23, 23, 0.14)'
    : 'rgba(255, 255, 255, 0.20)';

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
      ambientCtx.clearRect(0, 0, canvasWidth, canvasHeight);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAmbientAnimation();
    else startAmbientAnimation();
  });

  window.addEventListener('resize', resizeAmbientCanvas, { passive: true });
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

function initAppFraternidade() {
  if (appFraternidadeInitialized) return;
  appFraternidadeInitialized = true;

  renderPyramid();
  setupObservers();
  applyActiveEntity(0, 0);
  initAmbientParticles();
  updateAmbientToggleUI();
  startAmbientAnimation();
  bindEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAppFraternidade);
} else {
  initAppFraternidade();
}