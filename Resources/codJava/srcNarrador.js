(function () {
  'use strict';

  const DICIONARIO_FONETICO_PADRAO = {
    "Comunidade Atman": "Comunidade Átman",
    "Èṣù má ṣe mí, ọmọ ẹlòmíràn ni kí o ṣe": "Echú má xê mí, omó elômirã ni kí ô xê",
    "Ó sùn ní ìta, ó nà ẹsẹ̀ gbà gbogbo ọjà": "Ó sum ní itá, ó ná ecé gbá gbogbô odjá",
    "Ó sùn ní ilé, kò rí ibi nà ẹsẹ̀ sí": "Ó sum ní ilé, cô rí ibi ná ecé sí",
    "Lóògùn òrùlé, ó sùn ní ìta": "Lôôgum orulê, ó sum ní itá",
    "A-bá-ni-wá-ọ̀ràn-bá-ò-rí-dá": "A bá ni uá orã bá ô rí dá",
    "Ó fi òkúta dípò iyọ̀": "Ó fi ocutá dipô ió",
    "ọkùnrin oríta": "ocumrim oritá",
    "Èṣù Ọ̀dàrà": "Echú Odará",
    "Laróyè Èṣù": "Larôiê Echú",
    "Èṣù Elégbára": "Echú Elegbará",
    "Èṣù Ọ̀nà": "Echú Onã",
    "Èṣù Enúgbáríjọ": "Echú Enugbarijô",
    "Èṣù Agbèrú": "Echú Agberú",
    "Èṣù Lálú": "Echú Lalu",
    "Atman": "Átman",
    "Èṣù": "Echú",
    "Exu": "Echú",
    "Àrìdan": "Aridã",
    "Oríkì": "Orikí",
    "Òrìṣà": "Orixá",
    "Àṣẹ": "Axé",
    "Ẹbọ": "Ebó",
    "Ọ̀run": "Orum",
    "Àiyé": "Aiê",
    "Ojúbọ": "Ojubó",
    "Yangí": "Iangui",
    "Babaláwo": "Babalauô",
    "Elegun": "Elegum",
    "Ofò": "Ofô",
    "Ataré": "Atarê",
    "Obì": "Obí",
    "Orógbó": "Orogbô",
    "Àdín": "Adim",
    "Orí": "Orí",
    "Ogó": "Ogô",
    "Ogo": "Ogô"
  };

  const OPCOES_PADRAO = {
    lang: 'pt-BR',
    rate: 1.0,
    pausaEntreBlocosMs: 500,
    permitirPausa: true,
    usarWakeLock: true,
    dicionarioExtra: null,
    onEstadoChange: null,
    onIndisponivel: null
  };

  let executandoAudio = false;
  let audioPausado = false;
  let filaLeitura = [];
  let indiceLeitura = 0;
  let timerPausa = null;
  let tokenExecucao = 0;
  let configAtual = { ...OPCOES_PADRAO };

  let wakeLockNarrador = null;
  let solicitandoWakeLock = false;

  function notificarEstado(estado) {
    if (typeof configAtual.onEstadoChange === 'function') {
      configAtual.onEstadoChange(estado);
    }
  }

  function suportaFala() {
    return 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  }

  async function solicitarTelaAtiva() {
    if (!('wakeLock' in navigator) || !configAtual.usarWakeLock) return;
    if (!executandoAudio || audioPausado) return;
    if (document.visibilityState !== 'visible') return;
    if (wakeLockNarrador || solicitandoWakeLock) return;

    solicitandoWakeLock = true;
    try {
      const sentinel = await navigator.wakeLock.request('screen');

      if (!executandoAudio || audioPausado || document.visibilityState !== 'visible' || !configAtual.usarWakeLock) {
        await sentinel.release();
        return;
      }

      wakeLockNarrador = sentinel;
      sentinel.addEventListener('release', () => {
        if (wakeLockNarrador === sentinel) {
          wakeLockNarrador = null;
        }
      });
    } catch (erro) {
      console.warn('Não foi possível manter a tela ativa:', erro.message);
    } finally {
      solicitandoWakeLock = false;
    }
  }

  async function liberarTelaAtiva() {
    if (!wakeLockNarrador) return;

    const sentinel = wakeLockNarrador;
    wakeLockNarrador = null;
    try {
      await sentinel.release();
    } catch (erro) {
      console.warn('Não foi possível liberar o bloqueio de tela:', erro.message);
    }
  }

  const SUPORTE_LOOKBEHIND = (() => {
    try {
      new RegExp('(?<!\\p{L})a(?!\\p{L})', 'u');
      return true;
    } catch (_) {
      return false;
    }
  })();

  const cacheRegrasFoneticas = new WeakMap();
  let decodificadorHtml = null;

  const REGEX_DIACRITICOS_ESPECIAIS = /[ṣṢẹẸọỌ\u0323\u0300]/g;
  const MAPA_DIACRITICOS_ESPECIAIS = {
    'ṣ': 'x',
    'Ṣ': 'X',
    'ẹ': 'e',
    'Ẹ': 'E',
    'ọ': 'o',
    'Ọ': 'O'
  };

  function escaparRegex(texto) {
    return String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function compilarRegrasFoneticas(dicionario) {
    const entradas = Object.entries(dicionario)
      .filter(([termo, pronuncia]) => Boolean(termo) && typeof pronuncia === 'string')
      .map(([termo, pronuncia]) => [termo.normalize('NFC'), pronuncia])
      .sort((a, b) => b[0].length - a[0].length);

    if (entradas.length === 0) {
      return { mapa: new Map(), regex: null };
    }

    const mapa = new Map();
    const padroes = [];

    for (const [termo, pronuncia] of entradas) {
      const chave = termo.toLowerCase();
      if (!mapa.has(chave)) {
        mapa.set(chave, pronuncia);
      }

      const escapado = escaparRegex(termo);
      if (SUPORTE_LOOKBEHIND) {
        const prefixo = /^\p{L}/u.test(termo) ? '(?<!\\p{L})' : '';
        const sufixo = /\p{L}$/u.test(termo) ? '(?!\\p{L})' : '';
        padroes.push(`${prefixo}${escapado}${sufixo}`);
      } else {
        const asciiPalavra = /^[A-Za-z0-9_]+$/.test(termo);
        padroes.push(asciiPalavra ? `\\b${escapado}\\b` : escapado);
      }
    }

    return {
      mapa,
      regex: new RegExp(padroes.join('|'), 'giu')
    };
  }

  const regrasPadraoCompiladas = compilarRegrasFoneticas(DICIONARIO_FONETICO_PADRAO);

  function obterRegrasFoneticas(dicionarioExtra) {
    if (!dicionarioExtra) {
      return regrasPadraoCompiladas;
    }

    if (cacheRegrasFoneticas.has(dicionarioExtra)) {
      return cacheRegrasFoneticas.get(dicionarioExtra);
    }

    const dicionarioMesclado = { ...DICIONARIO_FONETICO_PADRAO, ...dicionarioExtra };
    const compilado = compilarRegrasFoneticas(dicionarioMesclado);
    cacheRegrasFoneticas.set(dicionarioExtra, compilado);
    return compilado;
  }

  function ajustarPronuncia(textoOriginal, dicionarioExtra) {
    const texto = String(textoOriginal || '').normalize('NFC');
    const compilado = obterRegrasFoneticas(dicionarioExtra);

    const ajustado = compilado && compilado.regex
      ? texto.replace(compilado.regex, (match) => compilado.mapa.get(match.toLowerCase()) ?? match)
      : texto;

    return ajustado.replace(
      REGEX_DIACRITICOS_ESPECIAIS,
      (ch) => MAPA_DIACRITICOS_ESPECIAIS[ch] ?? ''
    );
  }

  function limparTexto(textoHtml, dicionarioExtra) {
    const semTags = String(textoHtml || '')
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<[^>]*>/g, ' ');

    if (!decodificadorHtml) {
      decodificadorHtml = document.createElement('textarea');
    }
    decodificadorHtml.innerHTML = semTags;

    const textoLimpo = decodificadorHtml.value
      .replace(/\s*•\s*/g, '. ')
      .replace(/["“”«»]/g, '')
      .replace(/\(\s*/g, ', ')
      .replace(/\s*\)/g, ', ')
      .replace(/\s+[-–—]\s+/g, ', ')
      .replace(/,\s*([.,;:!?])/g, '$1')
      .replace(/\s+,/g, ',')
      .replace(/,\s*,/g, ',')
      .replace(/\.(\s*\.)+/g, '.')
      .replace(/^\.\s*/, '')
      .replace(/,\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();

    return ajustarPronuncia(textoLimpo, dicionarioExtra);
  }

  function extrairBlocosDeModal(seletorTitulo = '#modal-titulo', seletorCorpo = '#modal-texto') {
    const blocos = [];
    const tituloEl = document.querySelector(seletorTitulo);
    const corpoEl = document.querySelector(seletorCorpo);

    if (tituloEl && tituloEl.innerText.trim()) {
      blocos.push(tituloEl.innerText.trim());
    }

    if (corpoEl) {
      const clone = corpoEl.cloneNode(true);
      clone.querySelectorAll('script, style, button, input, select, textarea, [data-narrador-ignorar]').forEach(el => el.remove());

      const htmlComMarcadores = clone.innerHTML
        .replace(/<\/(p|div|li|blockquote|h[1-6]|label|legend)>/gi, '||BLOCO||')
        .replace(/<hr\s*\/?>/gi, '||BLOCO||');

      htmlComMarcadores.split('||BLOCO||').forEach(parte => {
        if (parte && parte.trim()) {
          blocos.push(parte);
        }
      });
    }

    return blocos;
  }

  function pararInterno(notificar = true) {
    tokenExecucao++;

    if (timerPausa) {
      clearTimeout(timerPausa);
      timerPausa = null;
    }

    if (suportaFala()) {
      window.speechSynthesis.cancel();
    }

    filaLeitura = [];
    indiceLeitura = 0;
    executandoAudio = false;
    audioPausado = false;
    liberarTelaAtiva();

    if (notificar) {
      notificarEstado('parado');
    }
  }

  function falarProximoBloco() {
    const meuToken = tokenExecucao;

    if (!executandoAudio || audioPausado || indiceLeitura >= filaLeitura.length) {
      if (indiceLeitura >= filaLeitura.length) {
        pararInterno(true);
      }
      return;
    }

    const fala = new SpeechSynthesisUtterance(filaLeitura[indiceLeitura]);
    fala.lang = configAtual.lang;
    fala.rate = configAtual.rate;

    fala.onend = () => {
      if (meuToken !== tokenExecucao || !executandoAudio) return;
      indiceLeitura++;

      if (indiceLeitura >= filaLeitura.length) {
        pararInterno(true);
        return;
      }

      if (audioPausado) return;

      timerPausa = setTimeout(() => {
        timerPausa = null;
        if (meuToken === tokenExecucao && executandoAudio && !audioPausado) {
          falarProximoBloco();
        }
      }, configAtual.pausaEntreBlocosMs);
    };

    fala.onerror = (evento) => {
      if (meuToken !== tokenExecucao) return;
      if (evento && (evento.error === 'canceled' || evento.error === 'interrupted')) return;
      pararInterno(true);
    };

    window.speechSynthesis.speak(fala);
  }

  function iniciar(blocos, opcoes = {}) {
    const proximaConfig = { ...OPCOES_PADRAO, ...opcoes };

    if (!suportaFala()) {
      configAtual = proximaConfig;
      if (typeof proximaConfig.onIndisponivel === 'function') {
        proximaConfig.onIndisponivel();
      } else {
        notificarEstado('indisponivel');
      }
      return;
    }

    pararInterno(false);
    configAtual = proximaConfig;

    const lista = Array.isArray(blocos) ? blocos : [blocos];
    filaLeitura = lista
      .map(item => limparTexto(item, configAtual.dicionarioExtra))
      .filter(Boolean);

    if (filaLeitura.length === 0) {
      notificarEstado('parado');
      return;
    }

    indiceLeitura = 0;
    executandoAudio = true;
    audioPausado = false;
    notificarEstado('tocando');
    solicitarTelaAtiva();
    falarProximoBloco();
  }

  function alternar(obterBlocos, opcoes = {}) {
    const proximaConfig = { ...OPCOES_PADRAO, ...opcoes };

    if (!suportaFala()) {
      configAtual = proximaConfig;
      if (typeof proximaConfig.onIndisponivel === 'function') {
        proximaConfig.onIndisponivel();
      } else {
        notificarEstado('indisponivel');
      }
      return;
    }

    if (executandoAudio) {
      configAtual = { ...configAtual, ...opcoes };

      if (!configAtual.permitirPausa) {
        pararInterno(true);
        return;
      }

      if (!audioPausado) {
        if (timerPausa) {
          clearTimeout(timerPausa);
          timerPausa = null;
        } else if ((window.speechSynthesis.speaking || window.speechSynthesis.pending) && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
        }
        audioPausado = true;
        liberarTelaAtiva();
        notificarEstado('pausado');
        return;
      }

      audioPausado = false;
      notificarEstado('tocando');
      solicitarTelaAtiva();

      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
        falarProximoBloco();
      }
      return;
    }

    const blocos = typeof obterBlocos === 'function' ? obterBlocos() : obterBlocos;
    iniciar(blocos, proximaConfig);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && executandoAudio && !audioPausado) {
      solicitarTelaAtiva();
    }
  });

  window.addEventListener('beforeunload', () => pararInterno(false));
  window.addEventListener('pagehide', () => pararInterno(false));

  window.AtmanNarrador = {
    iniciar,
    alternar,
    parar: () => pararInterno(true),
    extrairBlocosDeModal,
    limparTexto,
    estaAtivo: () => executandoAudio,
    estaPausado: () => audioPausado
  };
})();