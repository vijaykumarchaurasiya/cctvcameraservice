
// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const icon = themeToggle.querySelector('i');

// Check local storage
if (localStorage.getItem('theme') === 'dark') {
    html.setAttribute('data-theme', 'dark');
    icon.className = 'fas fa-sun';
}

themeToggle.addEventListener('click', () => {
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        icon.className = 'fas fa-moon';
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        icon.className = 'fas fa-sun';
    }
});

// Chat Widget Logic
const chatToggle = document.getElementById('chat-toggle');
const chatWindow = document.getElementById('chat-window');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

// System Prompt Logic (Simulated AI)
const botResponses = [
    {
        keywords: ['hello', 'hi', 'bhai', 'sir', 'namaste'],
        response: "🙏 Welcome to Vijay Electronics Unnao! CCTV • LED TV • Laptop/Desktop Repair • AMC Service. Aap kis service ke liye help chahte hain?"
    },
    {
        keywords: ['cctv', 'camera', 'security', 'dome', 'bullet', 'ptz'],
        response: "Aap CCTV ke baare me pooch rahe hain? Hamaare paas Dome, Bullet, PTZ, Wireless Kit, 1MP–4MP HD/IP sab available hai. Installation + Mobile View support milta hai. Aapni requirement bataiye?"
    },
    {
        keywords: ['price', 'rate', 'cost', 'kitne', 'kimat'],
        response: "Sir, CCTV ki price range (approx): • 2MP Camera: ₹1200–₹1800 • DVR (4-ch): ₹1800–₹2500 • Installation: ₹200–₹350/cam. Final price site visit ke baad confirm hogi. Aap kitne camera lagwana chahte hain?"
    },
    {
        keywords: ['led', 'tv', 'screen', 'display', 'panel', 'sound'],
        response: "LED TV me kya problem hai? • No display • Sound ok / picture gone • Backlight issue. Photo bhej dijiye ya shop par visit karein."
    },
    {
        keywords: ['laptop', 'computer', 'desktop', 'windows', 'slow'],
        response: "Laptop/Desktop issue kya hai? • Windows problem • No display • Slow working. Detail batayein ya visit karein."
    },
    {
        keywords: ['location', 'address', 'shop', 'kahan', 'jagah'],
        response: "Hamari shop: Vijay Electronics, Purani Bazar, Unnao. Google Search: 'Vijay Electronics Unnao'. Home service available hai."
    },
    {
        keywords: ['urgent', 'mob', 'number', 'call', 'contact'],
        response: "Agar urgent ho to WhatsApp call karein: 8090090051."
    }
];

// Default fallback
const defaultResponse = "Sorry sir/madam, reply late mil raha hoga. Aapka message receive ho gaya hai. Main abhi check karke batata hoon. More info: 8090090051";

function getBotResponse(input) {
    const text = input.toLowerCase();
    for (const item of botResponses) {
        if (item.keywords.some(k => text.includes(k))) {
            return item.response;
        }
    }
    return defaultResponse;
}

function addMessage(text, type) {
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.innerText = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Toggle Chat
chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active') && chatMessages.children.length === 0) {
        setTimeout(() => addMessage("👋 Hi! I am Vijay Electronics AI Assistant. How can I help you today?", 'bot'), 500);
    }
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
});

function handleUserMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatInput.value = '';

    // Simulate typing delay
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, 'bot');
    }, 1000);
}

sendBtn.addEventListener('click', handleUserMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserMessage();
});
