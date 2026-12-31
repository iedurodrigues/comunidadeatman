const GITHUB_USER = 'iedurodrigues';
const GITHUB_REPO = 'comunidadeatman';

const CACHE_GITHUB_TTL_MS = 30 * 60 * 1000;

function lerCacheSessionStorage(chave) {
    try {
        const bruto = sessionStorage.getItem(chave);
        if (!bruto) return null;

        const parsed = JSON.parse(bruto);
        if (!parsed || !Array.isArray(parsed.dados) || typeof parsed.salvoEm !== 'number') {
            return null;
        }

        return parsed;
    } catch (erro) {
        console.warn('Não foi possível ler o cache do sessionStorage:', erro);
        return null;
    }
}

function salvarCacheSessionStorage(chave, dados) {
    try {
        const payload = {
            salvoEm: Date.now(),
            dados: dados
        };
        sessionStorage.setItem(chave, JSON.stringify(payload));
    } catch (erro) {
        console.warn('Não foi possível salvar o cache no sessionStorage:', erro);
    }
}

async function buscarListagemGitHubComCache(origem, path, ttlMs = CACHE_GITHUB_TTL_MS) {
    const chaveCache = `atman_gh_lista_${origem}`;
    const cache = lerCacheSessionStorage(chaveCache);

    if (cache && (Date.now() - cache.salvoEm) < ttlMs) {
        if (typeof window.limparLimiteGitHub === 'function') {
            window.limparLimiteGitHub(origem);
        }
        return { ok: true, dados: cache.dados, doCache: true };
    }

    const urlAPI = `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/${path}`;
    const response = await fetch(urlAPI);

    if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
            if (typeof window.registrarLimiteGitHub === 'function') {
                window.registrarLimiteGitHub(origem, response.headers.get('X-RateLimit-Reset'));
            }
            if (cache) {
                return { ok: true, dados: cache.dados, doCache: true, limiteAtingido: true };
            }
        }
        return { ok: false, status: response.status };
    }

    const dados = await response.json();

    if (!Array.isArray(dados)) {
        return { ok: false, status: response.status };
    }

    if (typeof window.limparLimiteGitHub === 'function') {
        window.limparLimiteGitHub(origem);
    }

    const dadosCompactos = dados
        .filter(item => item && item.name && item.download_url)
        .map(item => ({
            name: item.name,
            download_url: item.download_url
        }));

    salvarCacheSessionStorage(chaveCache, dadosCompactos);

    return { ok: true, dados: dadosCompactos, doCache: false };
}

let globalRevealObserver;
let executandoAudio = false;
let audioPausado = false;
let filaLeituraAudio = [];
let indiceLeituraAudio = 0;
let timerPausaAudio = null;
let wakeLockNarrador = null;
let solicitandoWakeLock = false;

let dadosFotosGaleria = [];
let indexFotoAtual = -1;
let touchStartX = 0;

let estudosCarregados = [];
let paginaAtualEstudos = 0;
const ITENS_POR_PAGINA_ESTUDOS = 3;

let profissionaisData = [];
let paginaAtualProfissionais = 0;
const ITENS_POR_PAGINA_PROF = 3;

let historicoPrevisoes = [];
let indiceMesPrevisao = 0;

let estaRealmenteOnline = navigator.onLine;

function observarElementoScroll(el) {
    if (globalRevealObserver) globalRevealObserver.observe(el);
    else el.classList.add('revelado-scroll');
}

function formatarDataHora(isoString) {
    const data = new Date(isoString);
    if (isNaN(data.getTime())) return '';
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const hora = String(data.getHours()).padStart(2, '0');
    const min = String(data.getMinutes()).padStart(2, '0');
    return `${dia}/${mes} às ${hora}:${min}`;
}

function rgbParaHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

function extrairPaletaEscura(img) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const tamanho = 40;
    canvas.width = tamanho;
    canvas.height = tamanho;

    ctx.drawImage(img, 0, 0, tamanho, tamanho);
    const { data } = ctx.getImageData(0, 0, tamanho, tamanho);

    const contagemCores = new Map();

    for (let i = 0; i < data.length; i += 4) {
        const alpha = data[i + 3];
        if (alpha < 128) continue;

        const r = Math.round(data[i] / 24) * 24;
        const g = Math.round(data[i + 1] / 24) * 24;
        const b = Math.round(data[i + 2] / 24) * 24;

        const brilho = (r + g + b) / 3;
        if (brilho < 18 || brilho > 240) continue;

        const chave = `${r},${g},${b}`;
        contagemCores.set(chave, (contagemCores.get(chave) || 0) + 1);
    }

    const ordenadas = [...contagemCores.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([chave]) => chave.split(',').map(Number));

    const selecionadas = [];
    for (const cor of ordenadas) {
        const ehDistinta = selecionadas.every(([r2, g2, b2]) => {
            const dist = Math.hypot(cor[0] - r2, cor[1] - g2, cor[2] - b2);
            return dist > 55;
        });

        if (ehDistinta) selecionadas.push(cor);
        if (selecionadas.length === 3) break;
    }

    while (selecionadas.length < 3) {
        selecionadas.push(selecionadas[0] || [9, 23, 61]);
    }

    return selecionadas.map(([r, g, b], idx) => {
        const { h, s } = rgbParaHsl(r, g, b);
        const saturacaoAjustada = Math.min(Math.max(s, 45), 75);
        const luminosidadeAjustada = idx === 1 ? 22 : 14;
        return `hsl(${h}, ${saturacaoAjustada}%, ${luminosidadeAjustada}%)`;
    });
}

function aplicarCoresDoBannerAyahuasca() {
    const card = document.getElementById('card-ayahuasca');
    const banner = document.getElementById('ayahuasca-banner');
    if (!card || !banner) return;

    const bgImage = window.getComputedStyle(banner).backgroundImage;
    const match = bgImage && bgImage.match(/url\(["']?(.*?)["']?\)/);
    if (!match || !match[1]) return;

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = match[1];

    img.onload = () => {
        try {
            const [cor1, cor2, cor3] = extrairPaletaEscura(img);
            card.style.setProperty('--aya-cor-1', cor1);
            card.style.setProperty('--aya-cor-2', cor2);
            card.style.setProperty('--aya-cor-3', cor3);
        } catch (erro) {
            console.warn('Não foi possível extrair cores do banner; mantendo paleta padrão.', erro);
        }
    };
}

async function carregarPrevisoes() {
    const container = document.getElementById('container-previsoes');
    if (!container) return;

    try {
        const res = await fetch(`Resources/codJson/previsoes.json?t=${Date.now()}`);
        if (!res.ok) throw new Error('Arquivo previsoes.json não encontrado');
        const dados = await res.json();

        historicoPrevisoes = Array.isArray(dados) ? dados : [dados];
        indiceMesPrevisao = 0;

        renderizarPrevisaoSelecionada(0, false);
    } catch (error) {
        console.error("Previsões:", error);
        container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Tivemos um problema para carregar as previsões. Por favor, tente novamente mais tarde.</p>';
    }
}

function renderizarPrevisaoSelecionada(index, rolarParaSecao = true) {
    const mes = historicoPrevisoes[index];
    if (!mes) return;

    indiceMesPrevisao = index;
    const container = document.getElementById('container-previsoes');
    const subtitulo = document.getElementById('previsoes-subtitulo');
    if (!container || !subtitulo) return;

    const estilosTema = {
        amber: { bgIcon: 'bg-amber-50 text-amber-700', btn: 'text-amber-700 hover:text-amber-900 hover:bg-amber-100/70' },
        emerald: { bgIcon: 'bg-emerald-50 text-emerald-700', btn: 'text-emerald-700 hover:text-emerald-900 hover:bg-emerald-100/70' },
        purple: { bgIcon: 'bg-purple-50 text-purple-700', btn: 'text-purple-700 hover:text-purple-900 hover:bg-purple-100/70' }
    };

    subtitulo.innerHTML = `
        ${mes.mesTitulo}
        <br><span class="text-[13px]"><b>Tônica:</b> ${mes.tonica}</span>
    `;

    container.innerHTML = '';

    (mes.cards || []).forEach((card, cardIdx) => {
        const estilo = estilosTema[card.tema] || estilosTema.amber;
        const div = document.createElement('div');
        div.className = "bg-white/75 p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-[#2D3A27]/20 fade-in";
        div.innerHTML = `
            <div>
                <div class="w-12 h-12 ${estilo.bgIcon} rounded-full flex items-center justify-center text-xl mb-6">${card.icone}</div>
                <h3 class="text-xl font-medium text-stone-800 mb-3">${card.titulo}</h3>
                <p class="text-stone-600 leading-relaxed text-sm">
                    <b>${card.periodo}</b><br>
                    ${card.resumo}
                </p>
            </div>
            <button onclick="abrirModalPrevisao(${index}, ${cardIdx})" class="mt-6 text-left text-sm font-medium ${estilo.btn} bg-transparent px-4 py-2 rounded-full transition-all duration-300 transform hover:translate-x-1 inline-flex items-center gap-1">
                Ler mais &rarr;
            </button>
        `;
        container.appendChild(div);
    });

    renderizarBotoesHistorico();

    if (rolarParaSecao) {
        const secao = document.getElementById('previsoes');
        if (secao) secao.scrollIntoView({ behavior: 'smooth' });
    }
}

function renderizarBotoesHistorico() {
    const bloco = document.getElementById('bloco-historico-previsoes');
    const select = document.getElementById('select-historico-previsoes');
    if (!bloco || !select) return;

    if (historicoPrevisoes.length <= 1) {
        bloco.classList.add('hidden');
        return;
    }

    bloco.classList.remove('hidden');
    select.innerHTML = '';

    historicoPrevisoes.forEach((mes, idx) => {
        const option = document.createElement('option');
        const label = mes.periodoLabel || mes.mesTitulo;
        option.value = idx;
        option.textContent = idx === 0 ? `${label} (Atual)` : label;
        option.selected = (idx === indiceMesPrevisao);
        select.appendChild(option);
    });
}

function abrirModalPrevisao(mesIndex, cardIndex) {
    const mes = historicoPrevisoes[mesIndex];
    const item = mes && mes.cards ? mes.cards[cardIndex] : null;
    if (item) {
        abrirModal(item.titulo, item.conteudoHtml, {
            categoria: `${mes.mesTitulo || ''}`.replace(/\s•\s$/, ''),
            subtitulo: item.periodo || ''
        });
    }
}

async function carregarProfissionais() {
    const container = document.getElementById('container-profissionais');
    if (!container) return;

    try {
        const res = await fetch(`Resources/codJson/profissionais.json?t=${Date.now()}`);
        if (!res.ok) throw new Error('Arquivo profissionais.json não encontrado');
        profissionaisData = await res.json();
        paginaAtualProfissionais = 0;
        renderizarProfissionais();
    } catch (error) {
        console.error("Profissionais:", error);
        container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Tivemos um problema para carregar os profissionais. Por favor, tente novamente mais tarde.</p>';
    }
}

function renderizarProfissionais() {
    const container = document.getElementById('container-profissionais');
    if (!container) return;

    container.innerHTML = '';
    const inicio = paginaAtualProfissionais * ITENS_POR_PAGINA_PROF;
    const fim = inicio + ITENS_POR_PAGINA_PROF;
    const profsParaExibir = profissionaisData.slice(inicio, fim);

    profsParaExibir.forEach((prof, idx) => {
        const indexReal = inicio + idx;
        const div = document.createElement('div');
        div.className = "flex flex-col items-center group fade-in oculto-scroll";
        div.innerHTML = `
            <div class="anel-stories w-32 h-32 mb-4 shadow-md cursor-pointer group-hover:scale-105 transition-all duration-300" onclick="abrirModalPerfil(${indexReal})">
                <div class="anel-stories-inner">
                    <img src="${prof.foto}" alt="Foto ${prof.nome}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" draggable="false">
                </div>
            </div>
            <h3 class="text-xl font-serif text-[#2D3A27] cursor-pointer hover:underline mt-2" onclick="abrirModalPerfil(${indexReal})">${prof.nome}</h3>
            <p class="text-xs uppercase tracking-widest text-stone-500 mt-1">${prof.especialidade}</p>
        `;
        container.appendChild(div);
        observarElementoScroll(div);
    });

    const blocoBotao = document.getElementById('bloco-botao-profissionais');
    const btnAnt = document.getElementById('btn-prof-ant');
    const btnProx = document.getElementById('btn-prof-prox');

    if (blocoBotao && btnAnt && btnProx) {
        if (profissionaisData.length > ITENS_POR_PAGINA_PROF) {
            blocoBotao.classList.remove('hidden');
            btnAnt.disabled = (paginaAtualProfissionais === 0);
            btnProx.disabled = (fim >= profissionaisData.length);
        } else {
            blocoBotao.classList.add('hidden');
        }
    }
}

function mudarPaginaProfissionais(direcao) {
    const novaPagina = paginaAtualProfissionais + direcao;
    const totalPaginas = Math.ceil(profissionaisData.length / ITENS_POR_PAGINA_PROF);
    if (novaPagina >= 0 && novaPagina < totalPaginas) {
        paginaAtualProfissionais = novaPagina;
        renderizarProfissionais();

        const secao = document.getElementById('profissionais');
        if (secao) secao.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function abrirModalPerfil(index) {
    const prof = profissionaisData[index];
    if (prof) {
        abrirModal(prof.nome, prof.resumo, {
            categoria: 'Profissionais',
            subtitulo: prof.especialidade || ''
        });
    }
}

const responsaveisData = [
    {
        nome: "Eduardo Rodrigues",
        funcao: "Dirigente",
        foto: "Resources/arqvIMG/Responsaveis/Eduardo.jpeg",
        resumo: "<p class='mb-4'><p>Conheci a Ayahuasca há dez anos, e assim que senti seu gosto amargo, fui compreendendo que amarga era a visão que eu tinha da existência. Busquei formações em psicanálise para aprender a direcionar as experiências de cada consagrante - pois muito mais do que vivenciamos, é o que aprendemos e como incorporamos isso no nosso dia a dia.<br><br>No meu entender, servir a medicina e não possuir seus recursos ou tentar se tornar dono dela é um desafio constante. Sendo assim, meu maior conselho para você que busca um espaço para desenvolver sua espiritualidade é: Se te aceitam por quem você é, fique. Porém, se te aceitam pelo que você oferece, siga em frente sem olhar para trás.<br><br>Operamos na restauração do que a espiritualidade significa, para que vejamos com nossos próprios olhos, ouçamos com nossos próprios ouvidos e nos pronunciemos com a nossa própria voz.</p>"
    },
    {
        nome: "Cláudia Ferreira",
        funcao: "Dirigente",
        foto: "Resources/arqvIMG/Responsaveis/Claudia.jpg",
        resumo: "<p class='mb-4'>Ayahuasca e as Sagradas Medicinas mudaram a minha vida de todas as maneiras possíveis. Me tornei a prova viva de que quem pisa firme no chão e honra a própria Terra também é honrada por ela.<br><br>Passei por doenças e perturbações e até mesmo sem forças permaneci. Servimos a medicina para levar ao irmão a força que ele tem, mas muitas vezes se esquece. Tenho um conhecimento em plantas, banhos e chás e percebo como a natureza dispõe de si mesma, cabendo a nós buscar o conhecimento e a humildade para aprender com ela.</p>"
    }
];

function renderizarResponsaveis() {
    const container = document.getElementById('container-responsaveis');
    if (!container) return;
    container.innerHTML = '';
    responsaveisData.forEach((resp, idx) => {
        const div = document.createElement('div');
        div.className = "flex flex-col items-center group fade-in oculto-scroll w-full max-w-[200px]";
        div.innerHTML = `
            <div class="anel-stories w-24 h-24 sm:w-32 sm:h-32 mb-4 shadow-lg shadow-black/40 cursor-pointer group-hover:scale-105 transition-all duration-300" onclick="abrirModalResponsavel(${idx})">
                <div class="anel-stories-inner">
                    <img src="${resp.foto}" alt="Foto ${resp.nome}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" draggable="false">
                </div>
            </div>
            <h3 class="text-base sm:text-xl font-serif text-[#F1F5F9] cursor-pointer hover:underline mt-1 text-center leading-snug" onclick="abrirModalResponsavel(${idx})">${resp.nome}</h3>
            <p class="text-[10px] sm:text-xs uppercase tracking-widest text-[#94A3B8] mt-1 text-center">${resp.funcao}</p>
        `;
        container.appendChild(div);
        observarElementoScroll(div);
    });
}

function abrirModalResponsavel(index) {
    const resp = responsaveisData[index];
    if (resp) {
        abrirModal(resp.nome, resp.resumo, {
            categoria: 'Responsáveis pelo Espaço',
            subtitulo: resp.funcao || ''
        });
    }
}

async function carregarEstudosDoGitHub() {
    const path = 'Resources/codJson/estAtman';
    const container = document.getElementById('container-estudos');
    if (!container) return;

    try {
        const resultado = await buscarListagemGitHubComCache('estudos', path);

        if (!resultado.ok) {
            if (resultado.status === 403 || resultado.status === 429) {
                container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Limite de consultas atingido. Tente novamente mais tarde.</p>';
            } else if (resultado.status === 404) {
                container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Pasta "Estudos" não localizada no repositório.</p>';
            } else {
                container.innerHTML = `<p class="text-[#4A3728] italic text-center col-span-full">Não foi possível carregar os estudos no momento (erro ${resultado.status}).</p>`;
            }
            return;
        }

        const arquivos = resultado.dados;
        const arquivosJson = arquivos.filter(arq => arq.name.toLowerCase().endsWith('.json'));

        if (arquivosJson.length === 0) {
            container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Nenhum artigo publicado dentro da pasta ainda.</p>';
            return;
        }

        const promises = arquivosJson.map(async (arq) => {
            try {
                const res = await fetch(arq.download_url);
                return res.ok ? await res.json() : null;
            } catch (e) {
                console.error("Erro no arquivo " + arq.name, e);
                return null;
            }
        });

        const resultados = await Promise.all(promises);
        estudosCarregados = resultados.filter(art => art !== null);

        if (estudosCarregados.length === 0) {
            container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Não foi possível processar a estrutura dos arquivos JSON.</p>';
            return;
        }

        paginaAtualEstudos = 0;
        renderizarEstudos();
    } catch (error) {
        console.error("Erro crítico na API do GitHub:", error);
        container.innerHTML = '<p class="text-[#4A3728] italic text-center col-span-full">Erro de conexão ao buscar estudos.</p>';
    }
}

function renderizarEstudos() {
    const container = document.getElementById('container-estudos');
    if (!container) return;

    container.innerHTML = '';
    const inicio = paginaAtualEstudos * ITENS_POR_PAGINA_ESTUDOS;
    const fim = inicio + ITENS_POR_PAGINA_ESTUDOS;
    const estudosParaExibir = estudosCarregados.slice(inicio, fim);

    estudosParaExibir.forEach((artigo, idx) => {
        const indexReal = inicio + idx;
        const tituloArtigo = artigo.titulo || artigo.Title || artigo.Título || "Artigo sem Título";
        const autorArtigo = artigo.autor || artigo.Autor || "Comunidade Atman";
        const resumoArtigo = artigo.resumo || artigo.Resumo || "";

        const card = document.createElement('div');
        card.className = "card-nature p-8 rounded-[2rem] flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-[#2D3A27]/20 oculto-scroll";
        card.innerHTML = `
            <div>
                <span class="text-xs uppercase tracking-widest text-[#4A3728] opacity-60">Por: ${autorArtigo}</span>
                <h3 class="text-xl font-medium text-stone-800 mb-3">${tituloArtigo}</h3>
                <p class="text-stone-600 text-sm leading-relaxed line-clamp-3">${resumoArtigo}</p>
            </div>
            <button onclick="abrirModalEstudoPorIndice(${indexReal})" class="mt-6 text-left text-sm font-medium text-[#2D3A27] hover:underline inline-flex items-center gap-1">
                Continuar lendo &rarr;
            </button>
        `;
        container.appendChild(card);
        observarElementoScroll(card);
    });

    const blocoBotao = document.getElementById('bloco-botao-estudos');
    const btnRecentes = document.getElementById('btn-estudos-recentes');
    const btnAnteriores = document.getElementById('btn-estudos-anteriores');

    if (blocoBotao && btnRecentes && btnAnteriores) {
        if (estudosCarregados.length > ITENS_POR_PAGINA_ESTUDOS) {
            blocoBotao.classList.remove('hidden');
            btnRecentes.disabled = (paginaAtualEstudos === 0);
            btnAnteriores.disabled = (fim >= estudosCarregados.length);
        } else {
            blocoBotao.classList.add('hidden');
        }
    }
}

function abrirModalEstudoPorIndice(index) {
    const artigo = estudosCarregados[index];
    if (!artigo) return;
    const titulo = artigo.titulo || artigo.Title || artigo.Título || "Artigo sem Título";
    const autor = artigo.autor || artigo.Autor || "Comunidade Atman";
    const conteudo = artigo.conteudo || artigo.Conteudo || "";
    abrirModal(titulo, conteudo, {
        categoria: 'Estudos e Reflexões',
        subtitulo: `Por: ${autor}`
    });
}

function mudarPaginaEstudos(direcao) {
    const novaPagina = paginaAtualEstudos + direcao;
    const totalPaginas = Math.ceil(estudosCarregados.length / ITENS_POR_PAGINA_ESTUDOS);
    if (novaPagina >= 0 && novaPagina < totalPaginas) {
        paginaAtualEstudos = novaPagina;
        renderizarEstudos();

        const secao = document.getElementById('estudos');
        if (secao) secao.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

async function loadGallery() {
    const path = 'Resources/arqvIMG/Fotografias';
    const galleryContainer = document.getElementById('github-gallery');
    if (!galleryContainer) return;

    try {
        const resultado = await buscarListagemGitHubComCache('galeria', path);

        if (!resultado.ok) {
            if (resultado.status === 403 || resultado.status === 429) {
                galleryContainer.innerHTML = '<p class="text-[#4A3728] italic">Limite de consultas atingido. Tente novamente mais tarde.</p>';
            } else if (resultado.status === 404) {
                galleryContainer.innerHTML = '<p class="text-[#4A3728] italic">Pasta "Fotos" não localizada no repositório.</p>';
            } else {
                galleryContainer.innerHTML = `<p class="text-[#4A3728] italic">Não foi possível carregar as memórias (erro ${resultado.status}).</p>`;
            }
            return;
        }

        const files = resultado.dados;
        const imagens = files.filter(file => file.name.match(/\.(jpg|jpeg|png|gif|webp)$/i));

        if (imagens.length === 0) {
            galleryContainer.innerHTML = '<p class="text-[#4A3728] italic">Nenhuma foto encontrada.</p>';
            return;
        }

        dadosFotosGaleria = imagens.map(file => ({
            url: file.download_url
        }));

        galleryContainer.innerHTML = '';

        const voltas = imagens.length > 3 ? 2 : 1;
        for (let i = 0; i < voltas; i++) {
            dadosFotosGaleria.forEach((foto, idx) => {
                const item = document.createElement('div');
                item.className = 'carousel-item flex-shrink-0 w-[250px] group/card relative overflow-hidden rounded-3xl border-4 border-[#FEFAE0] shadow-md cursor-pointer';
                item.onclick = () => abrirLightbox(idx);
                item.innerHTML = `
                    <img src="${foto.url}"
                         draggable="false"
                         loading="lazy"
                         class="w-full h-64 object-cover group-hover/card:scale-105 transition-transform duration-500"
                         alt="Memória Comunidade Atman">
                `;
                galleryContainer.appendChild(item);
            });
        }

        construirMiniaturasLightbox();
    } catch (e) {
        console.error("Erro na galeria:", e);
        galleryContainer.innerHTML = '<p class="text-[#4A3728] italic">Erro de conexão ao carregar memórias.</p>';
    }
}

function construirMiniaturasLightbox() {
    const thumbsContainer = document.getElementById('lightbox-thumbs');
    if (!thumbsContainer) return;

    thumbsContainer.innerHTML = '';
    dadosFotosGaleria.forEach((foto, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.thumbIndex = idx;
        btn.onclick = () => atualizarFotoLightbox(idx);
        btn.className = 'lb-thumb w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 border-transparent opacity-45 hover:opacity-90 transition-all cursor-pointer';
        btn.innerHTML = `<img src="${foto.url}" alt="" class="w-full h-full object-cover" loading="lazy">`;
        thumbsContainer.appendChild(btn);
    });
}

function abrirLightbox(index) {
    const lb = document.getElementById('lightbox-memorias');
    if (!lb || dadosFotosGaleria.length === 0) return;

    lb.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const temVarias = dadosFotosGaleria.length > 1;
    document.getElementById('btn-lb-prev').classList.toggle('hidden', !temVarias);
    document.getElementById('btn-lb-next').classList.toggle('hidden', !temVarias);

    atualizarFotoLightbox(index, false);
}

function atualizarFotoLightbox(novoIndex, animar = true) {
    if (dadosFotosGaleria.length === 0) return;
    indexFotoAtual = (novoIndex + dadosFotosGaleria.length) % dadosFotosGaleria.length;

    const foto = dadosFotosGaleria[indexFotoAtual];
    const imgEl = document.getElementById('lightbox-img');
    const contadorEl = document.getElementById('lightbox-contador');

    if (contadorEl) contadorEl.innerText = `${indexFotoAtual + 1} / ${dadosFotosGaleria.length}`;

    if (imgEl) {
        if (animar) {
            imgEl.style.opacity = '0.25';
            setTimeout(() => {
                imgEl.src = foto.url;
                imgEl.onload = () => { imgEl.style.opacity = '1'; };
            }, 120);
        } else {
            imgEl.src = foto.url;
            imgEl.style.opacity = '1';
        }
    }

    document.querySelectorAll('.lb-thumb').forEach((thumb, idx) => {
        const ativa = idx === indexFotoAtual;
        thumb.classList.toggle('border-[#E9EDC9]', ativa);
        thumb.classList.toggle('opacity-100', ativa);
        thumb.classList.toggle('scale-105', ativa);
        thumb.classList.toggle('border-transparent', !ativa);
        thumb.classList.toggle('opacity-45', !ativa);
        if (ativa) {
            thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
    });

    const proxIndex = (indexFotoAtual + 1) % dadosFotosGaleria.length;
    const preload = new Image();
    preload.src = dadosFotosGaleria[proxIndex].url;
}

function navegarLightbox(direcao) {
    atualizarFotoLightbox(indexFotoAtual + direcao, true);
}

function fecharLightbox() {
    const lb = document.getElementById('lightbox-memorias');
    if (lb) lb.classList.add('hidden');
    document.body.style.overflow = 'auto';
    indexFotoAtual = -1;
}

function controlarCarrossel(direcao) {
    const wrapper = document.getElementById('carousel-wrapper');
    if (wrapper) {
        wrapper.scrollBy({
            left: 274 * direcao,
            behavior: 'smooth'
        });
    }
}

function atualizarBotaoAudioModal(estado) {
    const label = document.getElementById('audio-btn-label');
    const iconPlay = document.getElementById('audio-icon-play');
    const iconPause = document.getElementById('audio-icon-pause');
    if (!label) return;

    if (estado === 'tocando') {
        label.innerText = 'Pausar';
        if (iconPlay) iconPlay.classList.add('hidden');
        if (iconPause) iconPause.classList.remove('hidden');
    } else if (estado === 'pausado') {
        label.innerText = 'Retomar';
        if (iconPlay) iconPlay.classList.remove('hidden');
        if (iconPause) iconPause.classList.add('hidden');
    } else {
        label.innerText = 'Ouvir texto';
        if (iconPlay) iconPlay.classList.remove('hidden');
        if (iconPause) iconPause.classList.add('hidden');
    }
}

async function solicitarTelaAtiva() {
    if (!('wakeLock' in navigator) || !executandoAudio || audioPausado) return;
    if (document.visibilityState !== 'visible') return;
    if (wakeLockNarrador || solicitandoWakeLock) return;

    solicitandoWakeLock = true;
    try {
        const sentinel = await navigator.wakeLock.request('screen');

        if (!executandoAudio || audioPausado || document.visibilityState !== 'visible') {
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

function pararLeituraAudio() {
    if (timerPausaAudio) {
        clearTimeout(timerPausaAudio);
        timerPausaAudio = null;
    }
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    filaLeituraAudio = [];
    indiceLeituraAudio = 0;
    executandoAudio = false;
    audioPausado = false;
    liberarTelaAtiva();
}

function abrirModal(titulo, conteudoHtml, opcoes = {}) {
    pararLeituraAudio();

    const categoriaEl = document.getElementById('modal-categoria');
    const subtituloEl = document.getElementById('modal-subtitulo');
    const corpoScroll = document.getElementById('modal-corpo-scroll');

    if (categoriaEl) {
        if (opcoes.categoria) {
            categoriaEl.innerText = opcoes.categoria;
            categoriaEl.classList.remove('hidden');
        } else {
            categoriaEl.innerText = '';
            categoriaEl.classList.add('hidden');
        }
    }

    if (subtituloEl) {
        if (opcoes.subtitulo) {
            subtituloEl.innerText = opcoes.subtitulo;
            subtituloEl.classList.remove('hidden');
        } else {
            subtituloEl.innerText = '';
            subtituloEl.classList.add('hidden');
        }
    }

    document.getElementById('modal-titulo').innerText = titulo;
    document.getElementById('modal-texto').innerHTML = conteudoHtml;
    document.getElementById('modal-audio-container').classList.remove('hidden');
    corpoScroll.classList.remove('hidden');
    atualizarBotaoAudioModal('parado');

    document.getElementById('modal-previsao').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    corpoScroll.scrollTop = 0;
}

function formatarBadgeStatusConexao(online) {
    const ultimaAtualizacao = localStorage.getItem('atman_ultima_atualizacao');
    const dataFormatada = ultimaAtualizacao ? formatarDataHora(ultimaAtualizacao) : '';
    const textoSincronizacao = dataFormatada ? ` • Atualizado em ${dataFormatada}` : '';

    if (online) {
        return {
            classe: 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2D3A27]/15 text-[#2D3A27]',
            texto: `● Online${textoSincronizacao}`
        };
    }

    return {
        classe: 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-900/15 text-amber-900',
        texto: `● Modo Off-line ativo${textoSincronizacao}`
    };
}

function abrirModalSobre() {
    const statusInicial = formatarBadgeStatusConexao(estaRealmenteOnline);

    abrirModal('Sobre o Atman', `
        <div class='titulo-secao'>SOBRE ESTE RECURSO</div>
        <p class='mb-4'>Desenvolvemos este canal para facilitar o acesso aos trabalhos que realizamos, previsões astrológicas, reflexões e materiais de estudo. Você pode instalar o aplicativo salvando esta página na tela inicial ou Dock do seu dispositivo macOS, Windows, Android e iOS.</p>

        <div class='titulo-secao'>DADOS JURÍDICOS</div>
        <p class='mb-4'><b>CNPJ:</b> 59.569.266/0001-00<br><b>Natureza:</b> Atividades de organizações religiosas ou filosóficas</p>

        <div class='p-4 rounded-2xl bg-[#2D3A27]/[0.05] border border-[#2D3A27]/15 mb-4'>
            <div class='flex flex-wrap items-center justify-between gap-2 mb-2'>
                <strong class='text-[#2D3A27] text-sm'>Conexão</strong>
                <span id='modal-sobre-status-conexao' class='${statusInicial.classe}'>${statusInicial.texto}</span>
            </div>
            <p class='text-xs sm:text-sm text-[#4A3728]/90 leading-relaxed'>
                Os conteúdos previamente carregados permanecem acessíveis mesmo sem internet. Quando a conexão cair ou o limite temporário de consultas aos dados externos for atingido, um sininho discreto aparecerá no canto inferior direito com os detalhes do aviso.
            </p>
        </div>

        <hr><small><b>Compilação:</b> 33.0 - de 01 de Janeiro de 2027</small>
    `, {
        categoria: 'Institucional'
    });

    if (typeof window.verificarConexaoAtman === 'function') {
        window.verificarConexaoAtman();
    }
}

function fecharModal() {
    pararLeituraAudio();
    atualizarBotaoAudioModal('parado');
    document.getElementById('modal-previsao').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function ajustarPronunciaParaAudio(textoOriginal) {
    let texto = textoOriginal.normalize("NFC");

    const dicionarioFonetico = {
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

    for (const [termo, pronuncia] of Object.entries(dicionarioFonetico)) {
        const termoEscapado = termo
            .normalize("NFC")
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(?<!\\p{L})${termoEscapado}(?!\\p{L})`, "giu");
        texto = texto.replace(regex, pronuncia);
    }

    return texto
        .replace(/ṣ/g, "x")
        .replace(/Ṣ/g, "X")
        .replace(/ẹ/g, "e")
        .replace(/Ẹ/g, "E")
        .replace(/ọ/g, "o")
        .replace(/Ọ/g, "O")
        .replace(/[\u0323\u0300]/g, "");
}

function limparTextoBlocoAudio(textoHtml) {
    const semTags = textoHtml
        .replace(/<br\s*\/?>/gi, '. ')
        .replace(/<[^>]*>/g, ' ');
    const decodificador = document.createElement('textarea');
    decodificador.innerHTML = semTags;
    const textoLimpo = decodificador.value
        .replace(/["“”«»]/g, '')
        .replace(/\(\s*/g, ', ')
        .replace(/\s*\)/g, ', ')
        .replace(/\s+[-–—]\s+/g, ', ')
        .replace(/,\s*([.,;:!?])/g, '$1')
        .replace(/\s+,/g, ',')
        .replace(/,\s*,/g, ',')
        .replace(/\.\s*\./g, '.')
        .replace(/\s+/g, ' ')
        .trim();
    return ajustarPronunciaParaAudio(textoLimpo);
}

function extrairBlocosLeituraModal() {
    const blocos = [];
    const tituloEl = document.getElementById('modal-titulo');
    const corpoEl = document.getElementById('modal-texto');

    if (tituloEl && tituloEl.innerText.trim()) {
        blocos.push(ajustarPronunciaParaAudio(tituloEl.innerText.trim()));
    }

    if (corpoEl) {
        const clone = corpoEl.cloneNode(true);
        clone.querySelectorAll('script, style, button, input, select, textarea').forEach(el => el.remove());

        const htmlComMarcadores = clone.innerHTML
            .replace(/<\/(p|div|li|blockquote|h[1-6]|label|legend)>/gi, '||BLOCO||')
            .replace(/<hr\s*\/?>/gi, '||BLOCO||');

        htmlComMarcadores.split('||BLOCO||').forEach(parte => {
            const limpo = limparTextoBlocoAudio(parte);
            if (limpo) blocos.push(limpo);
        });
    }

    return blocos;
}

function falarProximoBlocoAudio() {
    if (!executandoAudio || indiceLeituraAudio >= filaLeituraAudio.length) {
        pararLeituraAudio();
        atualizarBotaoAudioModal('parado');
        return;
    }

    const fala = new SpeechSynthesisUtterance(filaLeituraAudio[indiceLeituraAudio]);
    fala.lang = 'pt-BR';
    fala.rate = 1.0;

    fala.onend = () => {
        if (!executandoAudio) return;
        indiceLeituraAudio++;
        if (indiceLeituraAudio >= filaLeituraAudio.length) {
            pararLeituraAudio();
            atualizarBotaoAudioModal('parado');
            return;
        }
        timerPausaAudio = setTimeout(() => {
            timerPausaAudio = null;
            if (executandoAudio && !audioPausado) {
                falarProximoBlocoAudio();
            }
        }, 500);
    };

    fala.onerror = () => {
        pararLeituraAudio();
        atualizarBotaoAudioModal('parado');
    };

    window.speechSynthesis.speak(fala);
}

function controlarAudio() {
    if (!window.speechSynthesis) {
        alert("Desculpe, o seu dispositivo não suporta a leitura de texto em voz alta.");
        return;
    }

    if (executandoAudio && !audioPausado) {
        if (timerPausaAudio) {
            clearTimeout(timerPausaAudio);
            timerPausaAudio = null;
        } else {
            window.speechSynthesis.pause();
        }
        audioPausado = true;
        atualizarBotaoAudioModal('pausado');
        liberarTelaAtiva();
        return;
    }

    if (executandoAudio && audioPausado) {
        audioPausado = false;
        atualizarBotaoAudioModal('tocando');
        solicitarTelaAtiva();
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        } else {
            falarProximoBlocoAudio();
        }
        return;
    }

    pararLeituraAudio();
    filaLeituraAudio = extrairBlocosLeituraModal();

    if (filaLeituraAudio.length === 0) return;

    indiceLeituraAudio = 0;
    executandoAudio = true;
    audioPausado = false;
    atualizarBotaoAudioModal('tocando');
    solicitarTelaAtiva();
    falarProximoBlocoAudio();
}

function copyPix() {
    const pixText = document.getElementById('pix-key').innerText.trim();
    const btnText = document.getElementById('btn-text');
    const btn = document.getElementById('btn-copy');

    function showSuccess() {
        btnText.innerText = 'Copiado';
        btn.style.backgroundColor = '#FEFAE0';
        btn.style.color = '#2D3A27';
        setTimeout(() => {
            btnText.innerText = 'Copiar Chave';
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 2000);
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(pixText).then(showSuccess).catch(() => fallbackCopy(pixText));
    } else {
        fallbackCopy(pixText);
    }

    function fallbackCopy(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.select();
        try {
            if (document.execCommand('copy')) showSuccess();
        } catch (err) {
            prompt("Pressione Ctrl+C para copiar a chave:", text);
        }
        document.body.removeChild(textArea);
    }
}

const nomesGratidao = [
    "🌿 Ana Moraes", "🌿 Bruna Maia", "🌿 Carla Michele",
    "🌿 Cledineia Maia", "🌿 Elaine Paiva", "🌿 Izaura Costa",
    "🌿 Rafaela Maia", "🌿 Raíssa Torres", "🌿 Roseneide Cunha"
];
let indexGratidao = 0;

function mudarNomeGratidao() {
    const mural = document.getElementById('mural-fade');
    if (!mural) return;
    mural.classList.add('opacity-0', 'translate-y-4');
    setTimeout(() => {
        mural.innerText = nomesGratidao[indexGratidao];
        indexGratidao = (indexGratidao + 1) % nomesGratidao.length;
        mural.classList.remove('opacity-0', 'translate-y-4');
    }, 1000);
}

function inicializarAppInicio() {
    const modalEl = document.getElementById('modal-previsao');
    if (modalEl) {
        modalEl.addEventListener('click', function (e) {
            if (e.target === this) fecharModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        const lbAberto = !document.getElementById('lightbox-memorias')?.classList.contains('hidden');
        if (lbAberto) {
            if (e.key === 'Escape') fecharLightbox();
            if (e.key === 'ArrowRight') navegarLightbox(1);
            if (e.key === 'ArrowLeft') navegarLightbox(-1);
            return;
        }
        if (e.key === 'Escape') fecharModal();
    });

	document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && executandoAudio && !audioPausado) {
            solicitarTelaAtiva();
        }
    });
	
    const palcoLb = document.getElementById('lightbox-palco');
    if (palcoLb) {
        palcoLb.addEventListener('click', (e) => {
            if (e.target === palcoLb) fecharLightbox();
        });
        palcoLb.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        palcoLb.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 45) {
                navegarLightbox(diff < 0 ? 1 : -1);
            }
        }, { passive: true });
    }

    const menuBtn = document.getElementById('menu-btn');
    const menuLinks = document.getElementById('menu-links');
    const links = document.querySelectorAll('.menu-item:not(.submenu-trigger)');

    function marcarItemMenuAtivo(seletorHref) {
        document.querySelectorAll('#menu-links .menu-item').forEach(el => {
            el.classList.remove('menu-ativo');
        });
        if (!seletorHref) return;
        const linkAtivo = document.querySelector(`#menu-links a[href="${seletorHref}"]`);
        if (linkAtivo) {
            linkAtivo.classList.add('menu-ativo');
        }
    }

    if (menuBtn && menuLinks) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('btn-active');
            menuLinks.classList.toggle('menu-open');
        });
    }

    links.forEach(link => {
        link.addEventListener('click', () => {
            marcarItemMenuAtivo(link.getAttribute('href'));
            if (menuBtn) menuBtn.classList.remove('btn-active');
            if (menuLinks) menuLinks.classList.remove('menu-open');
            document.querySelectorAll('.has-submenu').forEach(el => el.classList.remove('open'));
        });
    });

    document.querySelectorAll('.submenu-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = trigger.closest('.has-submenu');
                document.querySelectorAll('.has-submenu').forEach(item => {
                    if (item !== parent) item.classList.remove('open');
                });
                if (parent) parent.classList.toggle('open');
            }
        });
    });

    if ('IntersectionObserver' in window) {
        globalRevealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revelado-scroll');
                    globalRevealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        document.querySelectorAll('.oculto-scroll').forEach((el) => globalRevealObserver.observe(el));

        const secoesAnimadas = ['inicio', 'ayahuasca', 'memorias', 'contribua', 'responsaveis']
            .map(id => document.getElementById(id))
            .filter(Boolean);

        const pausaAnimacaoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle('animacao-pausada', !entry.isIntersecting);
            });
        }, { threshold: 0.02 });

        secoesAnimadas.forEach(secao => pausaAnimacaoObserver.observe(secao));
    } else {
        document.querySelectorAll('.oculto-scroll').forEach((el) => el.classList.add('revelado-scroll'));
    }

    setTimeout(() => {
        document.querySelectorAll('.oculto-scroll').forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('revelado-scroll');
            }
        });
    }, 600);

    const headerText = document.getElementById("header-text");
    const secoesTexto = {
        "inicio": " ",
        "memorias": "Memórias",
        "ayahuasca": "Ayahuasca",
        "previsoes": "Previsões",
        "estudos": "Estudos",
        "atividades": "Atividades",
        "orientacoes": "Orientações",
        "profissionais": "Profissionais",
        "contribua": "Contribua",
        "responsaveis": "Responsáveis",
        "contato": "Contato"
    };

    if ('IntersectionObserver' in window && headerText) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const idSecao = entry.target.id;
                    headerText.style.opacity = "0";
                    setTimeout(() => {
                        if (secoesTexto[idSecao]) headerText.innerText = secoesTexto[idSecao];
                        marcarItemMenuAtivo(idSecao === "inicio" ? null : `#${idSecao}`);
                        headerText.style.opacity = "1";
                    }, 300);
                }
            });
        }, { root: null, threshold: 0.35 });

        Object.keys(secoesTexto).forEach((id) => {
            const elemento = document.getElementById(id);
            if (elemento) sectionObserver.observe(elemento);
        });
    }

    aplicarCoresDoBannerAyahuasca();
    gerenciarAvisoOffline();
    loadGallery();
    carregarPrevisoes();
    carregarEstudosDoGitHub();
    carregarProfissionais();
    renderizarResponsaveis();
    setInterval(mudarNomeGratidao, 3000);
    mudarNomeGratidao();
}

function gerenciarAvisoOffline() {
    const CHAVE_ULTIMA_ATUALIZACAO = 'atman_ultima_atualizacao';
    const origensLimiteGitHub = new Set();
    let horarioResetGitHubMs = null;
    let motivosAnteriores = new Set();
    let painelAberto = false;
    let verificacaoEmAndamento = false;

    function formatarHorarioReset(timestampMs) {
        if (!timestampMs || timestampMs <= Date.now()) return '';
        const data = new Date(timestampMs);
        const hora = String(data.getHours()).padStart(2, '0');
        const min = String(data.getMinutes()).padStart(2, '0');
        return `${hora}:${min}`;
    }

    function obterTextoSecoesAfetadas() {
        const nomes = [];
        if (origensLimiteGitHub.has('estudos')) nomes.push('Estudos');
        if (origensLimiteGitHub.has('galeria')) nomes.push('Memórias');
        return nomes.join(' e ');
    }

    function criarOuObterWidget() {
        let wrapper = document.getElementById('widget-modo-offline');
        if (!wrapper) {
            wrapper = document.createElement('div');
            wrapper.id = 'widget-modo-offline';
            wrapper.setAttribute('role', 'region');
            wrapper.setAttribute('aria-label', 'Avisos do site');

            const painel = document.createElement('div');
            painel.id = 'painel-aviso-status';
            painel.setAttribute('role', 'status');
            painel.setAttribute('aria-live', 'polite');
            painel.setAttribute('aria-hidden', 'true');

            const topo = document.createElement('div');
            topo.className = 'painel-aviso-topo';

            const titulo = document.createElement('span');
            titulo.id = 'painel-aviso-titulo';
            titulo.className = 'painel-aviso-titulo';

            const btnFechar = document.createElement('button');
            btnFechar.type = 'button';
            btnFechar.className = 'btn-fechar-aviso';
            btnFechar.setAttribute('aria-label', 'Fechar aviso');
            btnFechar.innerHTML = `
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" />
                </svg>
            `;

            topo.appendChild(titulo);
            topo.appendChild(btnFechar);

            const corpo = document.createElement('div');
            corpo.id = 'painel-aviso-corpo';

            painel.appendChild(topo);
            painel.appendChild(corpo);

            const sinoContainer = document.createElement('div');
            sinoContainer.id = 'aviso-sino-container';
            sinoContainer.className = 'aviso-sino-container';

            const btnSino = document.createElement('button');
            btnSino.type = 'button';
            btnSino.id = 'btn-sino-aviso';
            btnSino.setAttribute('aria-expanded', 'false');
            btnSino.setAttribute('aria-controls', 'painel-aviso-status');
            btnSino.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
                </svg>
                <span class="ponto-aviso-sino" aria-hidden="true"></span>
            `;

            btnSino.addEventListener('click', () => {
                definirEstadoPainel(!painelAberto);
            });

            btnFechar.addEventListener('click', () => {
                definirEstadoPainel(false);
            });

            sinoContainer.addEventListener('animationend', () => {
                sinoContainer.classList.remove('brilhar-tres-vezes');
            });

            sinoContainer.appendChild(btnSino);
            wrapper.appendChild(painel);
            wrapper.appendChild(sinoContainer);
            document.body.appendChild(wrapper);
        }
        return wrapper;
    }

    function definirEstadoPainel(abrir) {
        const painel = document.getElementById('painel-aviso-status');
        const btnSino = document.getElementById('btn-sino-aviso');
        if (!painel || !btnSino) return;

        painelAberto = abrir;
        painel.classList.toggle('aberto', abrir);
        btnSino.setAttribute('aria-expanded', abrir ? 'true' : 'false');
        painel.setAttribute('aria-hidden', abrir ? 'false' : 'true');
    }

    function dispararBrilhoSino() {
        const sinoContainer = document.getElementById('aviso-sino-container');
        if (!sinoContainer) return;

        sinoContainer.classList.remove('brilhar-tres-vezes');
        void sinoContainer.offsetWidth;
        sinoContainer.classList.add('brilhar-tres-vezes');
    }

    function renderizarWidgetAviso() {
        const wrapper = criarOuObterWidget();
        const btnSino = document.getElementById('btn-sino-aviso');
        const tituloEl = document.getElementById('painel-aviso-titulo');
        const corpoEl = document.getElementById('painel-aviso-corpo');

        const semInternet = !estaRealmenteOnline;
        const limiteAtingido = origensLimiteGitHub.size > 0;
        const motivosAtuais = new Set();

        if (semInternet) motivosAtuais.add('offline');
        if (limiteAtingido) motivosAtuais.add('limite');

        let surgiuNovoMotivo = false;
        motivosAtuais.forEach((motivo) => {
            if (!motivosAnteriores.has(motivo)) {
                surgiuNovoMotivo = true;
            }
        });
        motivosAnteriores = motivosAtuais;

        if (motivosAtuais.size === 0) {
            definirEstadoPainel(false);
            wrapper.style.display = 'none';
            return;
        }

        if (semInternet && limiteAtingido) {
            tituloEl.textContent = 'Avisos de conexão e carregamento';
            btnSino.title = 'Sem internet e limite de consultas atingido (clique para detalhes)';
            btnSino.setAttribute('aria-label', 'Ver detalhes: sem internet e limite de consultas atingido');
        } else if (semInternet) {
            tituloEl.textContent = 'Modo off-line ativo';
            btnSino.title = 'Você está sem internet (clique para detalhes)';
            btnSino.setAttribute('aria-label', 'Ver detalhes do modo off-line');
        } else {
            tituloEl.textContent = 'Limite temporário de consultas';
            btnSino.title = 'Limite de consultas ao GitHub atingido (clique para detalhes)';
            btnSino.setAttribute('aria-label', 'Ver detalhes sobre o limite de consultas');
        }

        corpoEl.innerHTML = '';

        if (semInternet) {
            const salvo = localStorage.getItem(CHAVE_ULTIMA_ATUALIZACAO);
            const dataFormatada = salvo ? formatarDataHora(salvo) : '';

            const blocoOffline = document.createElement('div');
            blocoOffline.className = 'painel-aviso-bloco';

            const sub = document.createElement('strong');
            sub.textContent = 'Sem conexão com a internet';

            const p = document.createElement('p');
            p.textContent = dataFormatada
                ? `Os conteúdos já carregados continuam disponíveis para leitura. Última sincronização: ${dataFormatada}.`
                : 'Os conteúdos já carregados continuam disponíveis para leitura. Não há registro de sincronização anterior.';

            blocoOffline.appendChild(sub);
            blocoOffline.appendChild(p);
            corpoEl.appendChild(blocoOffline);
        }

        if (limiteAtingido) {
            const secoes = obterTextoSecoesAfetadas();
            const horaReset = formatarHorarioReset(horarioResetGitHubMs);

            const blocoLimite = document.createElement('div');
            blocoLimite.className = 'painel-aviso-bloco';

            const sub = document.createElement('strong');
            sub.textContent = `Limite atingido (${secoes})`;

            const p = document.createElement('p');
            const textoReset = horaReset
                ? `O carregamento costuma normalizar por volta das ${horaReset}. Após esse horário, recarregue a página.`
                : 'Esse limite costuma reiniciar automaticamente em até 1 hora. Tente recarregar a página mais tarde.';

            p.textContent = `O servidor externo que armazena ${secoes} atingiu o limite temporário de consultas por hora. O restante do site funciona normalmente. ${textoReset}`;

            blocoLimite.appendChild(sub);
            blocoLimite.appendChild(p);
            corpoEl.appendChild(blocoLimite);
        }

        wrapper.style.display = 'flex';

        if (surgiuNovoMotivo) {
            dispararBrilhoSino();
        }
    }

    function aplicarEstadoVisual(online) {
        estaRealmenteOnline = online;

        if (online) {
            localStorage.setItem(CHAVE_ULTIMA_ATUALIZACAO, new Date().toISOString());
        }

        renderizarWidgetAviso();

        const badgeModal = document.getElementById('modal-sobre-status-conexao');
        if (badgeModal) {
            const infoBadge = formatarBadgeStatusConexao(online);
            badgeModal.className = infoBadge.classe;
            badgeModal.textContent = infoBadge.texto;
        }
    }

    async function verificarConexaoReal() {
        if (verificacaoEmAndamento) return;
        verificacaoEmAndamento = true;

        try {
            if (!navigator.onLine) {
                aplicarEstadoVisual(false);
                return;
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3000);

            await fetch(`https://www.gstatic.com/generate_204?t=${Date.now()}`, {
                mode: 'no-cors',
                cache: 'no-store',
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            aplicarEstadoVisual(true);
        } catch (erro) {
            aplicarEstadoVisual(false);
        } finally {
            verificacaoEmAndamento = false;
        }
    }

    window.verificarConexaoAtman = verificarConexaoReal;
    window.registrarLimiteGitHub = function (origem, resetHeader) {
        origensLimiteGitHub.add(origem);

        if (resetHeader) {
            const ms = Number(resetHeader) * 1000;
            if (Number.isFinite(ms) && ms > Date.now()) {
                horarioResetGitHubMs = Math.max(horarioResetGitHubMs || 0, ms);
            }
        }

        renderizarWidgetAviso();
    };

    window.limparLimiteGitHub = function (origem) {
        if (origensLimiteGitHub.delete(origem)) {
            if (origensLimiteGitHub.size === 0) {
                horarioResetGitHubMs = null;
            }
            renderizarWidgetAviso();
        }
    };

    document.addEventListener('click', (e) => {
        const wrapper = document.getElementById('widget-modo-offline');
        if (painelAberto && wrapper && !wrapper.contains(e.target)) {
            definirEstadoPainel(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && painelAberto) {
            definirEstadoPainel(false);
        }
    });

    window.addEventListener('online', verificarConexaoReal);
    window.addEventListener('offline', () => aplicarEstadoVisual(false));
    window.addEventListener('focus', verificarConexaoReal);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            verificarConexaoReal();
        }
    });

    setInterval(() => {
        if (document.visibilityState === 'visible') {
            verificarConexaoReal();
        }
    }, 60000);

    verificarConexaoReal();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarAppInicio);
} else {
    inicializarAppInicio();
}

const URL_APPS_SCRIPT_CONTATO = 'https://script.google.com/macros/s/AKfycbyfZOdKY0LK29WaI4vvWGvj7eDyuCjwIxZJcF7UhZD6mhipSKYuLvvCbzDg51Eg8tjQ/exec';

async function enviarFormularioContato(event) {
    event.preventDefault();

    const form = document.getElementById('form-contato');
    const btn = document.getElementById('btn-enviar-contato');
    const feedback = document.getElementById('contato-feedback');

    const payload = {
        nome: document.getElementById('contato-nome').value.trim(),
        email: document.getElementById('contato-email').value.trim(),
        assunto: document.getElementById('contato-assunto').value,
        mensagem: document.getElementById('contato-mensagem').value.trim(),
        empresa: document.getElementById('contato-empresa').value
    };

    btn.disabled = true;
    btn.innerText = 'Enviando...';
    feedback.classList.add('hidden');

    try {
        const response = await fetch(URL_APPS_SCRIPT_CONTATO, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        });

        const resultado = await response.json();

        if (resultado.status === 'ok') {
            feedback.className = 'text-sm text-center rounded-2xl px-4 py-3 bg-[#E9EDC9]/15 text-[#E9EDC9] border border-[#E9EDC9]/30';
            feedback.innerText = 'Mensagem enviada, em breve te retornaremos.';
            form.reset();
        } else {
            throw new Error(resultado.mensagem || 'Erro no envio');
        }
    } catch (erro) {
        console.error('Erro ao enviar formulário:', erro);
        feedback.className = 'text-sm text-center rounded-2xl px-4 py-3 bg-red-950/50 text-red-200 border border-red-400/30';
        feedback.innerHTML = 'Não foi possível enviar pelo formulário agora. Se preferir, envie para <a href="mailto:contato@comunidadeatman.org" class="underline font-semibold">contato@comunidadeatman.org</a>.';
    } finally {
        btn.disabled = false;
        btn.innerText = 'Enviar Mensagem';
    }
}

if ('serviceWorker' in navigator && !navigator.serviceWorker.controller) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./OneSignalSDKWorker.js')
            .catch(err => console.error('Erro ao registrar Service Worker:', err));
    });
}
