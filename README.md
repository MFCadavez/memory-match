# Memory Match

Memory Match é um jogo da memória em que o objetivo é encontrar oito pares de animais no menor número de tentativas possível.

## Tema escolhido

Tema n.º 6 — Jogo simples (jogo da memória).
Projeto académico do curso de Técnico de Desenvolvimento de Software.

## Tecnologias e ferramenta de IA

- HTML5: estrutura da página.
- CSS3: apresentação, animações e adaptação ao tamanho do ecrã.
- JavaScript puro: distribuição das cartas, jogadas e contadores.
- ChatGPT (OpenAI): geração da primeira versão do código e apoio à documentação a partir dos requisitos definidos pela estudante.

## Instalação e execução

Não é necessário instalar dependências, configurar um servidor ou ligar à Internet.

1. Descarrega o ZIP do projeto e extrai todos os ficheiros para uma pasta. Em alternativa, no futuro repositório GitHub, utiliza a opção Code > Download ZIP.
2. Abre a pasta `memory-match` (ou a pasta extraída que contém `index.html`).
3. Abre o ficheiro `index.html` com um navegador moderno, como Chrome, Edge ou Firefox.
4. Clica numa carta e depois noutra para tentar encontrar um par.
5. Usa o botão **Novo jogo** para reiniciar quando quiseres.

Para editar o projeto, abre a pasta no Visual Studio Code. Guarda as alterações e atualiza a página no navegador.

## Funcionalidades implementadas

- Tabuleiro com 16 cartas e oito pares de emojis de animais.
- Distribuição aleatória a cada novo jogo, através do algoritmo Fisher-Yates.
- Comparação de duas cartas e ocultação após um segundo quando são diferentes.
- Destaque dos pares encontrados e bloqueio de cartas já reveladas.
- Contadores de tentativas e de pares encontrados.
- Mensagem de vitória e reinício a qualquer momento.
- Interface responsiva, animação das cartas e suporte a navegação por teclado.

## Organização do código

| Ficheiro | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da página |
| `style.css` | Estilos e animações |
| `script.js` | Lógica do jogo |
| `README.md` | Documentação |
| `.gitignore` | Exclusões do controlo de versões |

O array `animais` contém oito objetos, cada um com um símbolo e um nome. A função `iniciarJogo()` duplica esse array e chama `baralhar()`. O algoritmo Fisher-Yates percorre o array do fim para o início e troca cada posição com outra posição aleatória entre zero e o índice atual. Assim, os pares são preservados e as posições são aleatórias.

`virarCarta()` valida a seleção e guarda a primeira ou a segunda carta. Uma tentativa é contabilizada quando a segunda carta é escolhida. `verificarPar()` compara os nomes dos animais, guardados nos atributos `data-animal`. Se forem diferentes, bloqueia o tabuleiro e agenda a ocultação com `setTimeout()`. `iniciarJogo()` cancela esse temporizador com `clearTimeout()` antes de criar um tabuleiro novo, evitando que uma espera antiga interfira numa nova partida.

## Testes funcionais sugeridos

| Teste | Resultado esperado |
| --- | --- |
| Abrir o jogo | 16 cartas escondidas e contadores a zero |
| Clicar duas vezes na mesma carta | Não é contabilizada uma tentativa |
| Virar duas cartas diferentes | Uma tentativa; as cartas escondem-se após um segundo |
| Clicar numa terceira carta durante a espera | A terceira carta não é revelada |
| Encontrar um par | O par fica visível e o contador de pares aumenta |
| Clicar num par encontrado | O estado e os contadores não mudam |
| Reiniciar durante a espera | Novo tabuleiro, contadores a zero, sem interferência da jogada anterior |
| Encontrar os oito pares | Mensagem de vitória |
| Reiniciar após ganhar | Novo jogo com todos os estados repostos |
| Abrir offline e reduzir a janela | O jogo continua a funcionar e o tabuleiro adapta-se |

Esta tabela descreve resultados esperados para validação, não resultados de testes realizados pela estudante.

## Limitações conhecidas — versão 1

- Existe apenas um nível de dificuldade, com 16 cartas.
- Não existe cronómetro, pontuação adicional nem registo de recordes.
- O progresso não é guardado após fechar ou atualizar a página.
- A aparência dos emojis depende das fontes instaladas no dispositivo.
- Uma nova distribuição aleatória pode, por acaso, repetir uma disposição anterior.

O projeto é autónomo e não utiliza bibliotecas, fontes remotas, imagens ou outros recursos externos.

O diário `AI-LOG.md` será preenchido durante a evolução do trabalho, com base nas interações e nos testes efetivamente realizados.
