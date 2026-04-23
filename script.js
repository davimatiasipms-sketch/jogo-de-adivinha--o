//1. definição das variaveis iniciais.
//geramos um número aleatório entre 1 e 100 usando Math.random.
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 10;

//2. função para verificar o palpite do usuário.
function chutar() {
            // Capturamos os elementos do HTML que vamos precisar manipular
            const inputPalpite = document.getElementById('palpite');
            const elementoMensagem = document.getElementById('mensagem');
            const elementoTentativas = document.getElementById('tentativas');

            // Convertemos o valor do input para um número inteiro
            const palpite = parseInt(inputPalpite.value);

            // 3. VALIDAÇÃO DE ENTRADA
            // Verificamos se o jogador digitou um número válido
            if (isNaN(palpite) || palpite < 1 || palpite > 100) {
                elementoMensagem.innerText = "Por favor, digite um número válido entre 1 e 100!";
                elementoMensagem.style.color = "red";
                return; // Para a execução da função aqui
            }

            // 4. LÓGICA DE TENTATIVAS
            tentativasRestantes--; // Diminuímos 1 do total de tentativas

            // 5. COMPARAÇÃO DO PALPITE
            if (palpite === numeroSecreto) {
                // Caso o jogador acerte
                elementoMensagem.innerText = `Parabéns! Você acertou! O número era ${numeroSecreto}.`;
                elementoMensagem.style.color = "green";
                finalizarJogo();
            } else if (tentativasRestantes === 0) {
                // Caso as tentativas acabem
                elementoMensagem.innerText = `Game Over! Suas tentativas acabaram. O número era ${numeroSecreto}.`;
                elementoMensagem.style.color = "red";
                finalizarJogo();
            } else {
                // Caso o jogador erre, damos uma dica
                let dica = palpite < numeroSecreto ? "MAIOR" : "MENOR";
                elementoMensagem.innerText = `O número secreto é ${dica} que ${palpite}!`;
                elementoMensagem.style.color = "orange";
            }

            // Atualiza o texto das tentativas na tela
            elementoTentativas.innerText = `Tentativas restantes: ${tentativasRestantes}`;
            
            // Limpa o campo de texto e coloca o foco nele novamente para o próximo chute
            inputPalpite.value = "";
            inputPalpite.focus();
        }

        // 6. FUNÇÃO PARA ENCERRAR O JOGO
        function finalizarJogo() {
            // Desabilita o campo e o botão para que o jogador não continue jogando
            document.getElementById('palpite').disabled = true;
            document.querySelector('button').disabled = true;
        }