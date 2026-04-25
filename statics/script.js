document.addEventListener("DOMContentLoaded", function () {

    // --- OBSŁUGA MENU MOBILNEGO ---
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener("click", function () {
            mainNav.classList.toggle("active");
        });
    }

    // --- OBSŁUGA CHATBOTA ---
    const chatToggleBtn = document.getElementById("chatToggleBtn");
    const chatWindow = document.getElementById("chatWindow");
    const chatCloseBtn = document.getElementById("chatCloseBtn");

    // Nowe elementy do wysyłania wiadomości
    const chatInput = document.querySelector(".chat-input input");
    const chatSendBtn = document.querySelector(".chat-input button");
    const chatMessages = document.querySelector(".chat-messages");

    if (chatToggleBtn && chatWindow && chatCloseBtn) {
        // Kliknięcie w zielony przycisk otwiera/zamyka okno
        chatToggleBtn.addEventListener("click", function () {
            chatWindow.classList.toggle("active");
        });

        // Kliknięcie "X" w nagłówku zamyka okno
        chatCloseBtn.addEventListener("click", function () {
            chatWindow.classList.remove("active");
        });

        // Historia czatu do utrzymywania kontekstu
        let chatHistory = [];

        // --- FUNKCJA WYSYŁANIA WIADOMOŚCI ---
        function sendMessage() {
            // Pobieramy to, co wpisał użytkownik
            const text = chatInput.value.trim();

            // Jeśli pole nie jest puste
            if (text !== "") {
                // 1. Tworzymy nowy dymek użytkownika
                const messageDiv = document.createElement("div");
                messageDiv.className = "message user";

                const bubbleDiv = document.createElement("div");
                bubbleDiv.className = "msg-bubble";
                bubbleDiv.textContent = text; // Wstawiamy tekst użytkownika

                messageDiv.appendChild(bubbleDiv);
                chatMessages.appendChild(messageDiv); // Dodajemy do czatu

                // 2. Czyścimy pole wpisywania
                chatInput.value = "";

                // 3. Przewijamy czat na sam dół, żeby widzieć nową wiadomość
                chatMessages.scrollTop = chatMessages.scrollHeight;

                // Dodajemy wiadomość użytkownika do historii
                chatHistory.push({ role: "user", parts: [{ text: text }] });

                // 4. Prawdziwa odpowiedź z API bota
                fetch('/api/chat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ history: chatHistory })
                })
                    .then(response => response.json())
                    .then(data => {
                        // Zapisujemy odpowiedź bota w historii
                        if (data.reply) {
                            chatHistory.push({ role: "model", parts: [{ text: data.reply }] });
                        }

                        const botDiv = document.createElement("div");
                        botDiv.className = "message bot";

                        const botBubble = document.createElement("div");
                        botBubble.className = "msg-bubble";

                        // Zabezpieczenie przed XSS (escape HTML)
                        const escapeHTML = (str) => (str || "").replace(/[&<>'"]/g, 
                            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag])
                        );
                        
                        // Zamiana URLi na klikalne linki
                        const urlRegex = /(https?:\/\/[^\s]+)/g;
                        const safeText = escapeHTML(data.reply);
                        const htmlWithLinks = safeText.replace(urlRegex, '<a href="$1" target="_blank" style="color: #208040; text-decoration: underline; word-break: break-all;">$1 <img src="link_icon.svg" alt="link" style="width: 1em; height: 1em; vertical-align: middle; margin-left: 4px; filter: brightness(0.6);"></a>');

                        // Wstawiamy tekst z bota z klikalnymi linkami. "white-space: pre-wrap" zachowuje formatowanie np. \n
                        botBubble.innerHTML = htmlWithLinks;
                        botBubble.style.whiteSpace = "pre-wrap";

                        botDiv.appendChild(botBubble);
                        chatMessages.appendChild(botDiv);

                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    })
                    .catch(error => {
                        console.error('Błąd:', error);
                        const botDiv = document.createElement("div");
                        botDiv.className = "message bot";
                        const botBubble = document.createElement("div");
                        botBubble.className = "msg-bubble";
                        botBubble.textContent = "Przepraszamy, wystąpił błąd przy łączeniu z serwerem.";
                        botDiv.appendChild(botBubble);
                        chatMessages.appendChild(botDiv);
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    });
            }
        };
        // Reakcja na kliknięcie przycisku z ikoną papierowego samolociku
        chatSendBtn.addEventListener("click", sendMessage);

        // Reakcja na wciśnięcie klawisza "Enter" na klawiaturze
        chatInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                sendMessage();
            }
        });
    }
});