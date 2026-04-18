// chat-widget.js

document.addEventListener('DOMContentLoaded', () => {
    
    // Create elements
    const chatContainer = document.createElement('div');
    chatContainer.className = 'chat-widget-container';
    
    chatContainer.innerHTML = `
        <!-- Chat Window -->
        <div class="chat-window" id="chatWindow">
            <div class="chat-header">
                <div class="chat-title">
                    <div class="chat-avatar">N</div>
                    <div>
                        <div class="chat-name">Novasite</div>
                        <div class="chat-status"><div class="status-dot"></div> Online</div>
                    </div>
                </div>
                <button class="chat-close" id="chatCloseBtn">✕</button>
            </div>
            
            <div class="chat-messages" id="chatMessages">
                <!-- Initial Mock Agent Message -->
                <div class="message message-agent">
                    <div class="bubble">
                        Hola. Soy Novasite, embajador de Calvon Minoxidil. ¿En qué aspecto de su tratamiento puedo asesorarle hoy?
                    </div>
                </div>
            </div>
            
            <div class="chat-input-area">
                <input type="text" class="chat-input" id="chatInput" placeholder="Escribe un mensaje...">
                <button class="chat-send" id="chatSendBtn">➤</button>
            </div>
        </div>

        <!-- Float Button -->
        <div class="chat-widget-btn" id="chatBtn">
            <span class="chat-icon">✦</span>
        </div>
    `;

    document.body.appendChild(chatContainer);

    // Elements
    const chatBtn = document.getElementById('chatBtn');
    const chatWindow = document.getElementById('chatWindow');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatMessages');

    // Toggle Chat
    const toggleChat = () => {
        chatWindow.classList.toggle('active');
        if(chatWindow.classList.contains('active')) {
            chatInput.focus();
        }
    };

    chatBtn.addEventListener('click', toggleChat);
    chatCloseBtn.addEventListener('click', () => chatWindow.classList.remove('active'));

    // Send Message Logic
    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message message-${sender}`;
        msgDiv.innerHTML = `<div class="bubble">${text}</div>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        
        // 1. Mostrar mensaje del usuario
        appendMessage(text, 'user');
        chatInput.value = '';

        // 2. Mock Agent Response (Aquí integrarías la llamada a tu API / Backend)
        /* 
         * EJEMPLO DE CÓMO LLAMARÍAS A TU API (Descomentar para usar con backend real):
         * 
         * fetch('https://tu-backend.com/api/chat', {
         *     method: 'POST',
         *     headers: { 'Content-Type': 'application/json' },
         *     body: JSON.stringify({ message: text })
         * })
         * .then(res => res.json())
         * .then(data => appendMessage(data.reply, 'agent'))
         * .catch(err => console.error(err));
         */

        // MOCK RESPONSE para demostración visual de UI (Siguiendo reglas estilo Novasite)
        setTimeout(() => {
            const mockReply = "La fórmula de Calvon estimula el folículo directamente para garantizar densidad máxima. ¿Te gustaría ver las opciones de compra?";
            appendMessage(mockReply, 'agent');
        }, 1000);
    };

    chatSendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

});
