/*
WhatsApp Web atualizou a interface interna recentemente, e a versão da biblioteca whatsapp-web.js 
que está no registro padrão do NPM ficou desatualizada e não consegue mais encontrar a função getIsMyContact.
Instale a versão atualizada do Whatsapp-Web.js direto do GitHub:
npm install github:pedroslopez/whatsapp-web.js
*/

// Importa as classes e pacotes necessários
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const MessagesForClient = require('./messages.js');

// Cria uma nova instância do cliente do WhatsApp
const client = new Client({
    authStrategy: new LocalAuth() // Usa a estratégia de autenticação local para salvar a sessão e não precisar escanear o QR Code a cada execução
});

// Evento 'qr': é disparado quando o QR Code de autenticação é gerado
client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true }); // Gera e exibe o QR Code no terminal para que possa ser escaneado com o WhatsApp no celular
});

// Evento 'ready': é disparado uma única vez quando o cliente está conectado e pronto para uso
client.once('ready', () => {
    console.log('O Bot está pronto!');
});

// Objeto Map para armazenar o estado da conversa de cada usuário (chatId)
// Ex: Map(1) { '109380083142836@lid' => 'menu' }
const userState = new Map();
const inactivityTimers = new Map(); // Armazena os temporizadores de inatividade
let clientName = 'Cliente';
const delayMessages = 500; // 1500ms = 1,5s

// Função para reiniciar o temporizador de inatividade de um usuário
function resetInactivityTimer(chatId) {
    // Se já existe um temporizador para este chat, limpa ele
    if (inactivityTimers.has(chatId)) {
        clearTimeout(inactivityTimers.get(chatId));
    }

    // Define um novo temporizador de 5 minutos (300000 ms)
    const timer = setTimeout(() => {
        userState.delete(chatId);
        inactivityTimers.delete(chatId);
        console.log(`Sessão do usuário ${chatId} encerrada por inatividade.`);
        client.sendMessage(chatId, 'Sua sessão foi encerrada por inatividade. Digite "menu" para começar de novo.');
    }, 300000); // 5 minutos = 5 * 60 * 1000 = 300000 ms

    // Armazena o novo temporizador no Map
    inactivityTimers.set(chatId, timer);
}

// Evento 'message': é disparado sempre que uma nova mensagem é recebida (de usuários)
client.on('message', async (message) => {
    const chatId = message.from;                          // Obtém o ID do chat de onde a mensagem veio
    const text = message.body.trim().toLocaleLowerCase(); // Obtém o corpo da mensagem, remove espaços em branco e converte para minúsculas para facilitar a comparação

    // Obtém o nome do cliente
    try {
        const contact = await message.getContact();
        clientName = contact.pushname || contact.name || 'Cliente';
    } catch (err) {
        console.log('Erro ao pegar nome:', err.message);
    }

    // Reinicia o temporizador de inatividade a cada mensagem recebida do usuário
    resetInactivityTimer(chatId);

    // Lógica para iniciar a conversa ou retornar ao menu principal
    if (text === 'menu' || !userState.has(chatId)) { // Se o usuário digitar "menu" ou se não houver um estado definido para ele, inicia o fluxo do menu.
        userState.set(chatId, 'menu');               // Define o estado do usuário como 'menu'
        return setTimeout(() => {
            client.sendMessage(chatId, MessagesForClient.getMessage('menu', '10', clientName)); // Envia a mensagem do menu principal (índice 10 do arquivo messages.js)
        }, delayMessages);
    }

    if (userState.get(chatId) === 'menu') {     // Se o estado atual do usuário for 'menu', processa as opções do menu
        if (text === '0') {                     // Se o usuário escolher a opção '0' (Finalizar atendimento)
            userState.delete(chatId);           // Remove o usuário ao finalizar o atendimento
        } else if (text === '3') {              // Se o usuário escolher a opção '3' (Serviços)
            userState.set(chatId, 'services');  // Muda o estado do usuário para 'services', indicando que ele está aguardando serviços
        } else if (text === '4') {              // Se o usuário escolher a opção '4' (Falar com atendente)
            userState.set(chatId, 'attendent'); // Muda o estado do usuário para 'attendent', indicando que ele está aguardando um atendente humano
        }
        // Envia a resposta correspondente à opção digitada pelo usuário.
        // O 'body' (que é o número da opção) é usado como chave para buscar a mensagem.
        return setTimeout(() => {
            client.sendMessage(chatId, MessagesForClient.getMessage('menu', text, null));
        }, delayMessages);

    } else if (userState.get(chatId) === 'services') {

        if (text === '0') {
            userState.delete(chatId);
        } else if (text === '4') {
            userState.set(chatId, 'rating');
        } else if (text === '9') {
            userState.set(chatId, 'menu');
        }

        return setTimeout(() => {
            client.sendMessage(chatId, MessagesForClient.getMessage('services', text, null));
        }, delayMessages);

    } else if (userState.get(chatId) === 'rating') {
        if (text === '0') {
            userState.delete(chatId);
        } else if (text === '9') {
            userState.set(chatId, 'menu');
        }

        return setTimeout(() => {
            client.sendMessage(chatId, MessagesForClient.getMessage('rating', text, null));
        }, delayMessages);
    }
});

// Evento 'message_create': é disparado para todas as mensagens criadas, incluindo as enviadas pelo próprio bot.
client.on('message_create', async (message) => {          // Usado aqui para capturar comandos do operador do bot (você).
    const chatId = message.to;                            // O ID do chat para o qual a mensagem foi enviada
    const text = message.body.trim().toLocaleLowerCase(); // O corpo da mensagem, normalizado

    // Verifica se a mensagem foi enviada por você ('fromMe') e se o texto é o comando para encerrar o atendimento
    if (message.fromMe && text === 'encerrar atendimento') {
        try {
            await client.sendMessage(chatId, MessagesForClient.getMessage('menu', '8', null)); // Envia a mensagem avisando que o bot foi reativado
            await sleep(delayMessages);                                              // Espera o tempo de delay definido
            userState.delete(chatId);                                                // Remove o estado do cliente (destinatário da mensagem)
        } catch (err) {
            console.log('Erro ao enviar mensagem:', err.message);
        }
        return; // Encerra a execução aqui para este comando
    }

    if (message.body === '!ping') {
        setTimeout(() => {
            message.reply('pong');
        }, delayMessages);
    }
});

// Função auxiliar 'sleep' que cria uma pausa na execução do código
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Inicializa o cliente, conectando-se ao WhatsApp
client.initialize();