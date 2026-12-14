"use strict";

// Cada animal tem um símbolo visual e um nome para leitores de ecrã.
const animais = [
    { simbolo: "🐱", nome: "Gato" },
    { simbolo: "🐶", nome: "Cão" },
    { simbolo: "🦊", nome: "Raposa" },
    { simbolo: "🐼", nome: "Panda" },
    { simbolo: "🐸", nome: "Rã" },
    { simbolo: "🦉", nome: "Coruja" },
    { simbolo: "🐧", nome: "Pinguim" },
    { simbolo: "🐰", nome: "Coelho" },
    { simbolo: "🐻", nome: "Urso" },
    { simbolo: "🐵", nome: "Macaco" },
    { simbolo: "🐯", nome: "Tigre" },
    { simbolo: "🐨", nome: "Coala" }
];

// Cada nível define o número de pares e o nome apresentado no jogo.
const niveis = {
    facil: { nome: "Fácil", pares: 4 },
    medio: { nome: "Médio", pares: 8 },
    dificil: { nome: "Difícil", pares: 12 }
};
const chaveRecordes = "memory-match-recordes-v2";

const tabuleiro = document.getElementById("tabuleiro");
const contadorTentativas = document.getElementById("tentativas");
const contadorPares = document.getElementById("pares");
const mensagem = document.getElementById("mensagem");
const botaoReiniciar = document.getElementById("reiniciar");

const contadorTempo = document.getElementById("tempo");
const contadorPontuacao = document.getElementById("pontuacao");
const totalPares = document.getElementById("total-pares");
const totalCartas = document.getElementById("total-cartas");
const paresRodape = document.getElementById("pares-rodape");
const nivelRecorde = document.getElementById("nivel-recorde");
const painelRecorde = document.getElementById("recorde");
const opcoesNivel = document.querySelectorAll('input[name="nivel"]');

let nivelAtual = "medio";
let pontuacao = 0;
let tempoDecorrido = 0;
let inicioTempo = null;
let intervaloCronometro = null;
let recordes = carregarRecordes();
let primeiraCarta = null;
let segundaCarta = null;
let tentativas = 0;
let paresEncontrados = 0;
let tabuleiroBloqueado = false;
let temporizador = null;

// Fisher-Yates: troca cada elemento com outro de uma posição aleatória.
function baralhar(cartas) {
    for (let i = cartas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const auxiliar = cartas[i];
        cartas[i] = cartas[j];
        cartas[j] = auxiliar;
    }
    return cartas;
}

// Cria um botão com as duas faces da carta e associa o evento de clique.
function criarCarta(animal, indice) {
    const carta = document.createElement("button");
    carta.type = "button";
    carta.className = "carta";
    carta.dataset.animal = animal.nome;
    carta.dataset.posicao = indice + 1;
    carta.setAttribute("aria-label", `Carta ${indice + 1}, escondida`);

    const interior = document.createElement("span");
    interior.className = "carta-interior";
    interior.setAttribute("aria-hidden", "true");

    const verso = document.createElement("span");
    verso.className = "face face-escondida";
    verso.textContent = "?";

    const frente = document.createElement("span");
    frente.className = "face face-revelada";
    frente.textContent = animal.simbolo;

    interior.append(verso, frente);
    carta.appendChild(interior);
    carta.addEventListener("click", () => virarCarta(carta));
    return carta;
}

function atualizarContadores() {
    contadorTentativas.textContent = tentativas;
    contadorPares.textContent = paresEncontrados;
    contadorPontuacao.textContent = pontuacao;
}

// O tempo é calculado a partir do instante inicial, não do número de intervalos.
function formatarTempo(segundos) {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    return `${String(minutos).padStart(2, "0")}:${String(resto).padStart(2, "0")}`;
}

function atualizarTempo() {
    if (inicioTempo !== null) {
        tempoDecorrido = Math.floor((performance.now() - inicioTempo) / 1000);
    }
    contadorTempo.textContent = formatarTempo(tempoDecorrido);
}

function iniciarCronometro() {
    if (inicioTempo !== null) return;
    inicioTempo = performance.now();
    intervaloCronometro = setInterval(atualizarTempo, 250);
}

function pararCronometro() {
    atualizarTempo();
    clearInterval(intervaloCronometro);
    intervaloCronometro = null;
    inicioTempo = null;
}

// Valida cada recorde antes de o aceitar; ignora dados inválidos.
function recordeValido(recorde, quantidadePares) {
    return recorde !== null && typeof recorde === "object" &&
        Number.isSafeInteger(recorde.pontuacao) && recorde.pontuacao >= 100 &&
        recorde.pontuacao <= quantidadePares * 100 && recorde.pontuacao % 20 === 0 &&
        Number.isSafeInteger(recorde.tempo) && recorde.tempo >= 0 &&
        Number.isSafeInteger(recorde.tentativas) && recorde.tentativas >= quantidadePares &&
        recorde.pontuacao >= Math.max(100, quantidadePares * 100 -
            (recorde.tentativas - quantidadePares) * 20);
}

function carregarRecordes() {
    const validos = {};
    try {
        const dados = JSON.parse(localStorage.getItem(chaveRecordes));
        if (dados && typeof dados === "object" && !Array.isArray(dados)) {
            for (const nivel of Object.keys(niveis)) {
                if (recordeValido(dados[nivel], niveis[nivel].pares)) {
                    const { pontuacao, tempo, tentativas } = dados[nivel];
                    validos[nivel] = { pontuacao, tempo, tentativas };
                }
            }
        }
    } catch (erro) {
        // O jogo continua se o armazenamento estiver bloqueado ou o JSON for inválido.
    }
    return validos;
}

function mostrarRecorde() {
    nivelRecorde.textContent = niveis[nivelAtual].nome;
    const recorde = recordes[nivelAtual];
    painelRecorde.textContent = recorde
        ? `${recorde.pontuacao} pontos · ${formatarTempo(recorde.tempo)} · ${recorde.tentativas} tentativas`
        : "Ainda sem recorde neste nível.";
}

// Compara primeiro a pontuação, depois o tempo e por fim as tentativas.
function melhorResultado(novo, anterior) {
    if (!anterior) return true;
    if (novo.pontuacao !== anterior.pontuacao) return novo.pontuacao > anterior.pontuacao;
    if (novo.tempo !== anterior.tempo) return novo.tempo < anterior.tempo;
    return novo.tentativas < anterior.tentativas;
}

// Concilia os recordes em memória com os mais recentes do armazenamento.
// Outro separador pode ter terminado uma partida desde que este foi aberto.
function sincronizarRecordes() {
    const guardados = carregarRecordes();
    for (const nivel of Object.keys(guardados)) {
        if (melhorResultado(guardados[nivel], recordes[nivel])) {
            recordes[nivel] = guardados[nivel];
        }
    }
}

function terminarJogo() {
    pararCronometro();
    sincronizarRecordes();
    const resultado = { pontuacao, tempo: tempoDecorrido, tentativas };
    let aviso = "";
    if (melhorResultado(resultado, recordes[nivelAtual])) {
        recordes[nivelAtual] = resultado;
        aviso = " Novo recorde pessoal!";
        try {
            localStorage.setItem(chaveRecordes, JSON.stringify(recordes));
        } catch (erro) {
            aviso = " Novo recorde pessoal nesta sessão (não foi possível guardar).";
        }
    }
    mostrarRecorde();
    mensagem.textContent = `Parabéns! Nível ${niveis[nivelAtual].nome} concluído em ${formatarTempo(tempoDecorrido)}, com ${tentativas} tentativas e ${pontuacao} pontos.${aviso}`;
    mensagem.classList.add("vitoria");
}

// Reinicia todos os estados, incluindo uma eventual espera de um segundo.
function iniciarJogo() {
    pararCronometro();
    tempoDecorrido = 0;
    atualizarTempo();
    pontuacao = 0;
    clearTimeout(temporizador);
    temporizador = null;
    primeiraCarta = null;
    segundaCarta = null;
    tentativas = 0;
    paresEncontrados = 0;
    tabuleiroBloqueado = false;
    atualizarContadores();
    mensagem.classList.remove("vitoria");
    mensagem.textContent = "Escolhe a primeira carta.";

    // Cria um novo array com duas cartas de cada animal.
    const quantidadePares = niveis[nivelAtual].pares;
    const animaisSelecionados = animais.slice(0, quantidadePares);
    const cartas = baralhar([...animaisSelecionados, ...animaisSelecionados]);
    totalPares.textContent = quantidadePares;
    totalCartas.textContent = cartas.length;
    paresRodape.textContent = quantidadePares;
    tabuleiro.classList.toggle("dificil", nivelAtual === "dificil");
    sincronizarRecordes();
    mostrarRecorde();
    tabuleiro.replaceChildren();
    cartas.forEach((animal, indice) => {
        tabuleiro.appendChild(criarCarta(animal, indice));
    });
}

// Valida a jogada antes de revelar uma carta.
function virarCarta(carta) {
    if (tabuleiroBloqueado || carta.classList.contains("virada") ||
        carta.classList.contains("encontrada")) {
        return;
    }

    iniciarCronometro();
    carta.classList.add("virada");
    carta.setAttribute("aria-label", `Carta ${carta.dataset.posicao}: ${carta.dataset.animal}`);
    carta.disabled = true;

    if (primeiraCarta === null) {
        primeiraCarta = carta;
        mensagem.textContent = "Escolhe a segunda carta.";
        return;
    }

    segundaCarta = carta;
    tentativas++;
    atualizarContadores();
    verificarPar();
}

// Compara os animais guardados nas duas cartas selecionadas.
function verificarPar() {
    if (primeiraCarta.dataset.animal === segundaCarta.dataset.animal) {
        marcarParEncontrado(primeiraCarta);
        marcarParEncontrado(segundaCarta);
        paresEncontrados++;
        pontuacao += 100;
        atualizarContadores();
        limparSelecao();

        if (paresEncontrados === niveis[nivelAtual].pares) {
            terminarJogo();
        } else {
            mensagem.textContent = "Encontraste um par! Escolhe outra carta.";
        }
    } else {
        pontuacao = Math.max(0, pontuacao - 20);
        atualizarContadores();
        tabuleiroBloqueado = true;
        mensagem.textContent = "As cartas são diferentes. Tenta novamente!";

        // Durante a espera, nenhum novo clique pode alterar a seleção.
        temporizador = setTimeout(() => {
            esconderCarta(primeiraCarta);
            esconderCarta(segundaCarta);
            limparSelecao();
            tabuleiroBloqueado = false;
            temporizador = null;
            mensagem.textContent = "Escolhe a primeira carta.";
        }, 1000);
    }
}

function marcarParEncontrado(carta) {
    carta.classList.add("encontrada");
    carta.setAttribute("aria-label", `Carta ${carta.dataset.posicao}: ${carta.dataset.animal}, par encontrado`);
}

function esconderCarta(carta) {
    carta.classList.remove("virada");
    carta.disabled = false;
    carta.setAttribute("aria-label", `Carta ${carta.dataset.posicao}, escondida`);
}

function limparSelecao() {
    primeiraCarta = null;
    segundaCarta = null;
}

opcoesNivel.forEach(opcao => {
    opcao.addEventListener("change", () => {
        if (opcao.checked && Object.hasOwn(niveis, opcao.value)) {
            nivelAtual = opcao.value;
            iniciarJogo();
        }
    });
});
// Mantém a dificuldade inicial em Médio, mesmo se o navegador restaurar o formulário.
opcoesNivel.forEach(opcao => { opcao.checked = opcao.value === nivelAtual; });
botaoReiniciar.addEventListener("click", iniciarJogo);
iniciarJogo();
