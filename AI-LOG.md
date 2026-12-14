# AI-LOG — Memory Match

**Autora:** Mónica Cadavez Rodrigues  
**Tema:** n.º 6 — Jogo simples (jogo da memória)  
**Versão final:** 2.0, com correção de manutenção  
**Ferramenta de IA:** ChatGPT (OpenAI)

## 1. Utilização da IA

O ChatGPT foi utilizado como assistente de programação para planear o projeto, gerar o código HTML, CSS e JavaScript, desenvolver as duas versões, apoiar a utilização do GitHub, rever o código e preparar a documentação. A abordagem consistiu em definir requisitos em linguagem natural, experimentar os resultados e orientar a evolução do projeto.

Os excertos abaixo correspondem a mensagens efetivamente enviadas. Os resultados dos testes automatizados são identificados como trabalho do assistente, não como testes realizados pela estudante.

## 2. Prompts e resultados

### Prompt 1 — Criação da versão 1.0

**Excerto do prompt enviado:**

> Desenvolve o projeto utilizando exclusivamente:
> - HTML5 para a estrutura da aplicação;
> - CSS3 para a apresentação visual;
> - JavaScript puro para a lógica e funcionamento do jogo.
>
> Não utilizes frameworks, bibliotecas externas, bases de dados ou dependências que necessitem de instalação.

> Desenvolve uma primeira versão completa e funcional do projeto.

O pedido completo definiu um tabuleiro de 16 cartas com oito pares de animais, distribuição aleatória, comparação de duas cartas, ocultação de pares incorretos após um segundo, contadores, mensagem de vitória, reinício, design responsivo, tratamento de cliques inválidos, estrutura dos ficheiros e limite de 20 MB.

**Resultado esperado:** uma aplicação autónoma, simples, funcional, legível e fácil de executar e explicar.

**Resultado obtido:** a IA disponibilizou os ficheiros `index.html`, `style.css`, `script.js`, `README.md` e `.gitignore` num ZIP. A versão inicial foi publicada no GitHub e no GitHub Pages.

**Avaliação e decisão:** confirmei na conversa que o jogo online funcionava e que gostei muito da primeira versão. Decidi manter a identidade visual e avançar para novas funcionalidades.

### Prompt 2 — Evolução para a versão 2.0

**Excerto do prompt enviado:**

> Após experimentar a primeira versão do jogo Memory Match, fiquei satisfeita com o resultado apresentado, tanto ao nível do funcionamento como da interface visual.
>
> Pretendo agora desenvolver a versão 2.0 do projeto, acrescentando novas funcionalidades à versão existente.
>
> Deves utilizar o código anteriormente desenvolvido como base, preservando a identidade visual, as funcionalidades existentes e a organização dos ficheiros.

O pedido completo especificou três dificuldades (8, 16 e 24 cartas), cronómetro iniciado na primeira carta, pontuação de +100 por par e −20 por falha (mínimo zero), recordes por nível no LocalStorage, critérios de desempate por tempo e tentativas, mensagem de vitória detalhada, tratamento de erros e manutenção do design, do funcionamento offline e do limite de 20 MB.

**Resultado esperado:** acrescentar as funcionalidades pedidas sem prejudicar o comportamento anterior nem tornar o projeto desnecessariamente complexo.

**Resultado obtido:** a IA entregou uma nova versão com as funcionalidades solicitadas e o README atualizado. Os quatro ficheiros alterados foram disponibilizados para atualização do mesmo repositório, e confirmei na conversa a conclusão dessa etapa.

**Avaliação e decisão:** optei por terminar o desenvolvimento nesta versão em vez de acrescentar novas funcionalidades. A validação pessoal detalhada de todos os cenários da versão 2.0 não está documentada na conversa.

### Prompt 3 — Revisão e conclusão do projeto

**Mensagens enviadas:**

> temos que rever o README?

> Vamos ficar só por esta versão e concluir o que falta

**Resultado esperado:** encerrar o desenvolvimento na versão 2.0 e completar os requisitos pendentes do enunciado, incluindo a revisão da documentação e uma correção real se necessária. Esta interpretação do pedido foi explicitada pelo assistente durante a revisão.

**Resultado obtido:** o assistente abriu os ficheiros da versão 2.0, reviu o README e a lógica JavaScript, identificou um problema de perda de recordes entre separadores, reproduziu-o em testes com armazenamento simulado e efetuou uma correção. Foram preparados o README final, este diário e o pacote de entrega.

**Decisão:** manter o jogo na versão 2.0, efetuando apenas uma correção de manutenção, sem acrescentar novas funcionalidades.

## 3. Iteração de correção — perda de recordes

**Problema identificado na revisão:** os recordes eram carregados ao abrir a página. Se dois separadores fossem abertos antes de existir um recorde, o segundo podia guardar um objeto de recordes desatualizado e apagar o resultado registado pelo primeiro. Também podia substituir um recorde melhor do mesmo nível.

**Reprodução pelo assistente:** foram utilizadas duas páginas com os ficheiros integrados no Chromium e LocalStorage simulado. Na segunda página, o armazenamento foi atualizado após a primeira concluir uma partida, mantendo o estado JavaScript inicial da segunda página. Após concluir uma partida Fácil e depois uma Difícil, o resultado Fácil desapareceu. Num teste distinto, um recorde previamente guardado com melhor tempo foi substituído por um resultado mais lento.

**Causa:** `terminarJogo()` comparava o resultado com a variável `recordes` carregada anteriormente, sem reler o armazenamento local antes de decidir o que guardar.

**Correção aplicada pela IA:** foi criada a função `sincronizarRecordes()`, que chama `carregarRecordes()` e utiliza `melhorResultado()` para manter o melhor resultado de cada nível. A função é executada antes de iniciar e terminar uma partida. A atualização visual do recorde passou a ser efetuada mesmo quando o resultado atual não é um novo recorde.

**Validação após a correção:** repetindo os dois testes, os recordes Fácil e Difícil permaneceram guardados e o recorde melhor do mesmo nível não foi substituído pelo resultado inferior. O teste utiliza armazenamento simulado; não confirma a sincronização em dois separadores reais no navegador da estudante. Conclusões exatamente simultâneas não têm garantia de atomicidade.

## 4. Testes automatizados da revisão final

Realizados pelo assistente no Chromium com os conteúdos HTML, CSS e JavaScript integrados numa página, rede desativada e LocalStorage simulado. O ambiente bloqueou a navegação direta para os ficheiros locais e para o endereço de teste, pelo que não foi possível validar esses modos de execução ou a persistência real.

| Teste | Resultado |
| --- | --- |
| Estado inicial e número de cartas nos três níveis | Aprovado |
| Reposição de contadores e mudança de nível | Aprovado |
| Início do cronómetro e prevenção de clique repetido | Aprovado |
| Comparação de cartas, bloqueio durante a espera e pontuação | Aprovado |
| Mudança de nível durante a espera | Aprovado |
| Vitória e paragem do cronómetro | Aprovado |
| Persistência e independência dos recordes (simulação) | Aprovado |
| JSON inválido e armazenamento indisponível (simulação) | Aprovado |
| Perda de recordes entre separadores (simulação) | Falhou antes; aprovado após correção |
| Ausência de deslocamento horizontal entre 320 e 1000 px | Aprovado |
| Ausência de erros JavaScript durante os testes | Aprovado |

A execução local, o teste real dos recordes em dois separadores e a validação final do site publicado deverão ser confirmados pela estudante antes da entrega.

## 5. Reflexão pessoal — proposta para validar antes da entrega

A IA ajudou-me a transformar uma ideia simples num projeto estruturado e funcional.
A definição de requisitos claros permitiu orientar a geração de código e as alterações entre versões.
A primeira versão permitiu-me avaliar o funcionamento e o aspeto visual do jogo.
A minha decisão foi manter o design e acrescentar apenas funcionalidades úteis na segunda versão.
A revisão final demonstrou a importância de verificar o código mesmo quando o programa parece funcionar.
A IA ajudou a identificar e corrigir uma falha que não era evidente numa partida normal.
A utilização do GitHub permitiu acompanhar a evolução do projeto através de commits.
O código gerado deve ser compreendido e validado por mim, pois a responsabilidade pelo projeto continua a ser minha.
