# 🤖 Chatbot Node.JS - RAV-9000

> O assistente virtual mais simpático (e talvez futuro dominador do mundo) diretamente no seu WhatsApp! 🚀

Este projeto é um **Chatbot para WhatsApp** desenvolvido em **Node.js** utilizando a biblioteca `whatsapp-web.js`. Ele foi criado como parte de um trabalho para a disciplina de **Sistemas Inteligentes**, mas funciona tão bem que poderia estar atendendo clientes reais! 😉

---

## 📸 O que ele faz?

O **RAV-9000** é capaz de interagir autonomamente com usuários, oferecendo um menu de opções para:
- 🙋‍♂️ **Apresentação:** Explica quem ele é e o que faz.
- 🛠️ **Serviços:** Simula um menu de suporte técnico e informações.
- 🗣️ **Atendimento Humano:** Opção para repassar o atendimento.
- 🎲 **Curiosidades Aleatórias:** Conta fatos interessantes (experimente a opção 5!).
- ⭐ **Avaliação:** Coleta feedback dos usuários.

## 🚀 Tecnologias Utilizadas

Este projeto foi construído sobre ombros de gigantes:

- **[Node.js](https://nodejs.org/)**: O ambiente de execução JavaScript server-side.
- **[whatsapp-web.js](https://wwebjs.dev/)**: A biblioteca poderosa que conecta o Node.js ao WhatsApp Web.
- **[qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal)**: Para gerar o QR Code de autenticação direto no terminal.

## 🧠 Técnicas e Conceitos Aplicados

Se você gosta de código, aqui está o que acontece "debaixo do capô":

### 1. **Programação Orientada a Eventos (Event-Driven)**
O bot "escuta" eventos específicos como `message` (nova mensagem), `ready` (conectado) e `qr` (autenticação necessária). Tudo reage em tempo real!

```javascript
client.on('message', async (message) => { ... });
```

### 2. **Máquina de Estados (State Management)**
Para saber se o usuário está no "Menu Principal", escolhendo um "Serviço" ou dando uma "Nota", utilizamos um `Map` para gerenciar o estado (`userState`) de cada conversa individualmente.

### 3. **Assincronicidade (Async/Await)**
Todas as operações pesadas (como pegar o contato do usuário ou enviar mensagens) são tratadas de forma assíncrona, garantindo que o bot nunca trave esperando uma resposta.

### 4. **Autenticação Persistente**
Utilizamos a estratégia `LocalAuth` para salvar os dados da sessão. Isso significa que você só precisa escanear o QR Code **uma vez**! Nas próximas execuções, ele reconecta automaticamente. 🔄

### 5. **Delay Humanizado**
Implementamos funções de `sleep` e `setTimeout` para simular o tempo de digitação de um humano, tornando a interação mais natural.

### 6. **Gerenciamento de Inatividade (Inactivity Timeout)**
Para otimizar recursos e garantir que o bot não fique "preso" em uma conversa abandonada, implementamos um temporizador de 5 minutos. Se um usuário não interagir dentro desse período, sua sessão é automaticamente encerrada, limpando seu estado e deixando o bot pronto para um novo atendimento.

```javascript
// Se já existe um temporizador para este chat, limpa ele
if (inactivityTimers.has(chatId)) {
    clearTimeout(inactivityTimers.get(chatId));
}

// Define um novo temporizador de 5 minutos
const timer = setTimeout(() => { ... }, 300000);
```

---

## 🛠️ Como rodar o projeto

### Pré-requisitos
- Tenha o [Node.js](https://nodejs.org/) instalado na sua máquina.

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/RamonValverde021/Chatbot_Node.JS.git
   ```

2. **Instale as dependências:**
   Navegue até a pasta do projeto e execute:
   ```bash
   npm install
   ```

3. **Inicie o Bot:**
   ```bash
   npm start
   ```

4. **Autentique:**
   Um QR Code aparecerá no seu terminal. Abra o WhatsApp no seu celular, vá em **Aparelhos Conectados > Conectar um aparelho** e escaneie o código.

5. **Pronto!** 🎉
   Assim que aparecer "O Bot está pronto!", mande um "Oi" ou "Menu" para o número conectado e divirta-se!

---

## 📝 Autor

Feito com ☕ e código por **[Ramon Valverde](https://github.com/RamonValverde021)**.