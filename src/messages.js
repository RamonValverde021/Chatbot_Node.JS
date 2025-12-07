class MessagesForClient {
        messages = {
                '10': `👋 Olá, {name}! Seja bem-vindo ao atendimento automático:

🤖 Eu sou o BOT RAV-9000, seu assistente virtual oficial!

Para continuar, escolha uma opção digitando apenas o número correspondente 👇

🧭 MENU PRINCIPAL
1️⃣ - Quem sou eu?
2️⃣ - O que este bot faz?
3️⃣ - Serviços disponíveis
4️⃣ - Falar com um humano 🧑‍💼
5️⃣ - Curiosidade aleatória 🤯
0️⃣ - Encerrar atendimento ❌`,

                '11': `Para continuar, escolha uma opção digitando apenas o número correspondente 👇

🧭 MENU PRINCIPAL
1️⃣ - Quem sou eu?
2️⃣ - O que este bot faz?
3️⃣ - Serviços disponíveis
4️⃣ - Falar com um humano 🧑‍💼
5️⃣ - Curiosidade aleatória 🤯
0️⃣ - Encerrar atendimento ❌`,

                '1': `🤖 Quem sou eu?

Eu sou um chatbot criado por um estudante muito inteligente (provavelmente cansado 😅) usando Node.js + WhatsApp-Web.js para um trabalho de curso!

Quer voltar ao menu?
Digite:

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '2': `💡 O que eu faço?

Eu consigo:
✅ Responder perguntas
✅ Mostrar menus interativos
✅ Simular atendimento automático
✅ Deixar seu professor orgulhoso 😎

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '3': `🛠️ SERVIÇOS DISPONÍVEIS

1️⃣ - Suporte Técnico
2️⃣ - Informações sobre o projeto
3️⃣ - Horário de funcionamento
4️⃣ - Avaliar o bot ⭐

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '3.1': `🧑‍🔧 Suporte Técnico

Se isso fosse um sistema real, agora um técnico estaria digitando algo útil aqui 😅

Mas por enquanto, reinicie o sistema e confie no processo 🙏

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '3.2': `📚 Sobre o Projeto

✅ Projeto desenvolvido para a disciplina de Sistemas Inteligentes
✅ Utiliza automação com WhatsApp-Web.js
✅ Possui menu interativo
✅ Simula um sistema real de atendimento

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '3.3': `⏰ Horário de Funcionamento

🗓️ Segunda a Sexta
🕘 Das 08:00 às 18:00

(Mas o bot trabalha 24h e nunca reclama 👀)

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '3.4': `⭐ Avalie nosso bot!

1️⃣ - Péssimo 😡
2️⃣ - Mais ou menos 😐
3️⃣ - Bom 🙂
4️⃣ - Muito bom 😁
5️⃣ - Perfeito, nota 10! 🤩

Digite a nota:`,

                '3.4.1': `🥹 Obrigado pela sua avaliação!

Seu feedback é muito importante para a evolução da inteligência artificial dominadora do mundo 😈🤖

🔁 9 - Voltar ao menu
❌ 0 - Encerrar atendimento`,

                '3.4.2': `❌ Valor inválid. Por favor, digite um número entre 1 a 5.`,

                '4': `🧑‍💼 Você escolheu falar com um humano!

📞 Um atendente será chamado. Por favor, aguarde...`,

                '5.1': `🤯 Curiosidade aleatória:

Você sabia que o primeiro "bug" de computador foi, na verdade, uma mariposa presa em um relé do computador Mark II em 1947? 🪲`,

                '5.2': `🤯 Curiosidade aleatória:

A Austrália uma vez perdeu uma guerra contra emus. Sim, as aves. É conhecida como a "Grande Guerra Emu" de 1932. 🇦🇺`,

                '5.3': `🤯 Curiosidade aleatória:

O mel nunca estraga. Arqueólogos encontraram potes de mel em tumbas egípcias antigas que ainda são perfeitamente comestíveis. 🍯`,

                '5.4': `🤯 Curiosidade aleatória:

Existe um planeta chamado 55 Cancri e, que é duas vezes o tamanho da Terra e provavelmente feito de diamante. 💎`,

                // Adicione mais curiosidades de 5.4 até 5.10 aqui...

                '6': `👋 Atendimento encerrado!

Obrigado por conversar comigo!
Volte sempre que precisar de um robô simpático 😄🤖

Sistema finalizado...`,

                '7': `❌ Opção inválida. Digite "menu" para ver as opções novamente.`,

                '8': `Atendimento automático foi reativado para este número`
        }

        getMessage(index = 0, name = null) {
                const messageKey = index.toString(); // Converte o índice para string
                const message = this.messages[messageKey] ?? this.messages['7'];

                if (index == 0) {
                        return this.messages['6'];
                } else if ((index >= 1 && index <= 4) || index === 8) {
                        return message;
                } else if (index == 5) {
                        const numberOfCuriosities = 4;                                           // Define o número de curiosidades que você adicionou (de 1 a 4 no nosso exemplo)
                        const randomIndex = Math.floor(Math.random() * numberOfCuriosities) + 1; // Gera um número aleatório entre 1 e o total de curiosidades
                        return this.messages[`5.${randomIndex}`];                                // Monta a chave (ex: '5.1', '5.2') e retorna a mensagem correspondente
                } else if (index == 9) {
                        return this.messages['11'];
                } else if (messageKey === '10' && name) {              // Se a mensagem for a de boas-vindas (índice 0) e um nome for fornecido,
                        return message.replace('{name}', `*${name}*`); // substitui a marcação {name} pelo nome do cliente.
                } else {
                        return this.messages['7'];
                }
        }

        getServices(index = '0') {
                let intIndex = parseInt(index, 10); // Converte o index (string) para número para a comparação
                switch (intIndex) {
                        case 1:
                                index = '3.1';
                                break;
                        case 2:
                                index = '3.2';
                                break;
                        case 3:
                                index = '3.3';
                                break;
                        case 4:
                                index = '3.4';
                                break;
                }

                const message = this.messages[index] ?? this.messages['7'];
                if (intIndex == 0) {
                        return this.messages['6'];
                } else if (intIndex >= 1 && intIndex <= 4) {
                        return message;
                } else if (intIndex == 9) {
                        return this.messages['11'];
                } else {
                        return this.messages['7'];
                }
        }

        getRate(value = 0) {
                if (value > 0 && value < 6) {
                        return this.messages['3.4.1'];
                } else if (value == 0) {
                        return this.messages['6'];
                } else if (value == 9) {
                        return this.messages['11'];
                } else {
                        return this.messages['3.4.2'];
                }
        }
}

module.exports = new MessagesForClient();