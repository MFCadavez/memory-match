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
    { simbolo: "🐰", nome: "Coelho" }
];

const tabuleiro = document.getElementById("tabuleiro");
const contadorTentativas = document.getElementById("tentativas");
const contadorPares = document.getElementById("pares");
const mensagem = document.getElementById("mensagem");
const botaoReiniciar = document.getElementById("reiniciar");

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
}

// Reinicia todos os estados, incluindo uma eventual espera de um segundo.
function iniciarJogo() {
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
    const cartas = baralhar([...animais, ...animais]);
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
        atualizarContadores();
        limparSelecao();

        if (paresEncontrados === animais.length) {
            mensagem.textContent = `Parabéns! Encontraste todos os pares em ${tentativas} tentativas!`;
            mensagem.classList.add("vitoria");
        } else {
            mensagem.textContent = "Encontraste um par! Escolhe outra carta.";
        }
    } else {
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

botaoReiniciar.addEventListener("click", iniciarJogo);
iniciarJogo();
