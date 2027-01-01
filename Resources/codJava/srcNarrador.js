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

    function ajustarPronuncia(textoOriginal, dicionarioExtra) {
        let texto = String(textoOriginal || '').normalize('NFC');
        const dicionario = dicionarioExtra
            ? { ...DICIONARIO_FONETICO_PADRAO, ...dicionarioExtra }
            : DICIONARIO_FONETICO_PADRAO;

        const entradas = Object.entries(dicionario).sort((a, b) => b[0].length - a[0].length);

        for (const [termo, pronuncia] of entradas) {
            const termoEscapado = termo
                .normalize('NFC')
                .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`(?<!\\p{L})${termoEscapado}(?!\\p{L})`, 'giu');
            texto = texto.replace(regex, pronuncia);
        }

        return texto
            .replace(/ṣ/g, 'x')
            .replace(/Ṣ/g, 'X')
            .replace(/ẹ/g, 'e')
            .replace(/Ẹ/g, 'E')
            .replace(/ọ/g, 'o')
            .replace(/Ọ/g, 'O')
            .replace(/[\u0323\u0300]/g, '');
    }

    function limparTexto(textoHtml, dicionarioExtra) {
        const semTags = String(textoHtml || '')
            .replace(/<br\s*\/?>/gi, '. ')
            .replace(/<[^>]*>/g, ' ');

        const decodificador = document.createElement('textarea');
        decodificador.innerHTML = semTags;

        const textoLimpo = decodificador.value
            .replace(/\s*•\s*/g, '. ')
            .replace(/["“”«»]/g, '')
            .replace(/\(\s*/g, ', ')
            .replace(/\s*\)/g, ', ')
            .replace(/\s+[-–—]\s+/g, ', ')
            .replace(/,\s*([.,;:!?])/g, '$1')
            .replace(/\s+,/g, ',')
            .replace(/,\s*,/g, ',')
            .replace(/\.\s*\./g, '.')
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
                } else {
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
            } else {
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
