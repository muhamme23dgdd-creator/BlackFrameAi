// AI Assistant functionality
const assistantHTML = `
    <div id="aiAssistant" class="ai-assistant">
        <div class="assistant-header">
            <span>AI Assistant</span>
            <button id="closeAssistant" class="close-btn">×</button>
        </div>
        <div id="chatMessages" class="chat-messages"></div>
        <div class="chat-input-container">
            <input type="text" id="chatInput" class="chat-input" placeholder="Спросите о промптах, инструментах или навигации...">
            <button id="sendMessage" class="send-btn">Send</button>
        </div>
        <button id="clearChat" class="clear-chat-btn">Clear Chat</button>
    </div>
    <button id="aiAssistantBtn" class="ai-assistant-btn">
        <span>AI</span>
    </button>
`;

// Add assistant to page
document.body.insertAdjacentHTML('beforeend', assistantHTML);

// Styles for assistant
const assistantStyles = document.createElement('style');
assistantStyles.textContent = `
    .ai-assistant-btn {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: var(--white);
        font-size: 1.2rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
    
    .ai-assistant-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.2);
        transform: scale(1.05);
    }
    
    .ai-assistant {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 400px;
        height: 600px;
        background: rgba(10, 10, 10, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 16px;
        backdrop-filter: blur(20px);
        display: none;
        flex-direction: column;
        z-index: 1000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        animation: slideIn 0.3s ease;
    }
    
    .ai-assistant.active {
        display: flex;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .assistant-header {
        padding: 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
    }
    
    .close-btn {
        background: none;
        border: none;
        color: var(--white);
        font-size: 1.8rem;
        cursor: pointer;
        line-height: 1;
        transition: all 0.3s ease;
    }
    
    .close-btn:hover {
        color: rgba(255, 100, 100, 1);
    }
    
    .chat-messages {
        flex: 1;
        padding: 1.5rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .chat-messages::-webkit-scrollbar {
        width: 6px;
    }
    
    .chat-messages::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 10px;
    }
    
    .chat-messages::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 10px;
    }
    
    .message {
        padding: 0.8rem 1rem;
        border-radius: 12px;
        max-width: 85%;
        word-wrap: break-word;
        animation: messageAppear 0.3s ease;
        white-space: pre-line;
    }
    
    @keyframes messageAppear {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .message.user {
        background: rgba(100, 150, 255, 0.15);
        border: 1px solid rgba(100, 150, 255, 0.3);
        align-self: flex-end;
    }
    
    .message.assistant {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        align-self: flex-start;
    }
    
    .chat-input-container {
        padding: 1rem 1.5rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        gap: 0.8rem;
    }
    
    .chat-input {
        flex: 1;
        padding: 0.8rem 1rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        color: var(--white);
        font-family: 'Inter', sans-serif;
        font-size: 0.9rem;
        transition: all 0.3s ease;
    }
    
    .chat-input:focus {
        outline: none;
        border-color: rgba(255, 255, 255, 0.3);
        background: rgba(255, 255, 255, 0.08);
    }
    
    .send-btn {
        padding: 0.8rem 1.5rem;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 8px;
        color: var(--white);
        font-family: 'Inter', sans-serif;
        font-size: 0.9rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .send-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.25);
    }
    
    .clear-chat-btn {
        margin: 0 1.5rem 1rem;
        padding: 0.6rem;
        background: rgba(255, 100, 100, 0.1);
        border: 1px solid rgba(255, 100, 100, 0.3);
        border-radius: 8px;
        color: rgba(255, 150, 150, 1);
        font-family: 'Inter', sans-serif;
        font-size: 0.85rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .clear-chat-btn:hover {
        background: rgba(255, 100, 100, 0.15);
        border-color: rgba(255, 100, 100, 0.5);
    }
    
    @media (max-width: 768px) {
        .ai-assistant {
            width: calc(100% - 2rem);
            height: calc(100vh - 4rem);
            right: 1rem;
            bottom: 1rem;
        }
        
        .ai-assistant-btn {
            right: 1rem;
            bottom: 1rem;
        }
    }
`;

document.head.appendChild(assistantStyles);

// Assistant functionality
const assistantBtn = document.getElementById('aiAssistantBtn');
const assistant = document.getElementById('aiAssistant');
const closeAssistant = document.getElementById('closeAssistant');
const chatInput = document.getElementById('chatInput');
const sendMessage = document.getElementById('sendMessage');
const chatMessages = document.getElementById('chatMessages');
const clearChat = document.getElementById('clearChat');

let conversationHistory = [];

// Toggle assistant
assistantBtn.addEventListener('click', () => {
    assistant.classList.add('active');
    assistantBtn.style.display = 'none';
    chatInput.focus();
});

closeAssistant.addEventListener('click', () => {
    assistant.classList.remove('active');
    assistantBtn.style.display = 'block';
});

// Send message
async function sendUserMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';

    // Get AI response
    try {
        const response = await getAIResponse(message);
        addMessage(response, 'assistant');
    } catch (error) {
        addMessage('Извините, произошла ошибка. Попробуйте снова.', 'assistant');
        console.error('AI Error:', error);
    }
}

sendMessage.addEventListener('click', sendUserMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendUserMessage();
    }
});

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    conversationHistory.push({ role: sender, content: text });
}

// AI Response function with intelligent navigation and search
async function getAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Medical categories recognition
    if (message.includes('сердце') || message.includes('heart') || message.includes('cardiovascular') || message.includes('кардио')) {
        return "🫀 Я нашёл промпты по сердечно-сосудистой системе! У нас есть визуализации работы сердца, кровотока, артерий и капилляров. Перейдите в раздел Prompts и используйте фильтр 'Cardiovascular System'.";
    }
    if (message.includes('мозг') || message.includes('brain') || message.includes('нейрон') || message.includes('neuron') || message.includes('нервн')) {
        return "🧠 Отлично! У нас есть промпты по нервной системе: нейроны, синапсы, мозговая активность, спинной мозг. Используйте категорию 'Nervous System' в разделе Prompts.";
    }
    if (message.includes('лёгк') || message.includes('дыхан') || message.includes('lung') || message.includes('respiratory') || message.includes('альвеол')) {
        return "🫁 Для дыхательной системы у нас есть промпты: альвеолы, газообмен, бронхи, механика дыхания. Найдите категорию 'Respiratory System' в библиотеке промптов.";
    }
    if (message.includes('днк') || message.includes('dna') || message.includes('клетк') || message.includes('cell') || message.includes('митоз')) {
        return "🧬 ДНК и клеточная биология — одна из самых популярных категорий! Митоз, двойная спираль ДНК, клеточные мембраны. Ищите 'DNA & Cellular Biology' в Prompts.";
    }
    if (message.includes('хирург') || message.includes('surgery') || message.includes('операц')) {
        return "⚕️ Хирургические визуализации доступны в категории 'Surgical Visualization'. Лапароскопия, робот-ассистированные операции, краниотомия и многое другое!";
    }
    if (message.includes('рак') || message.includes('cancer') || message.includes('опухол') || message.includes('tumor') || message.includes('онколог')) {
        return "🔬 Онкологические визуализации в категории 'Oncology': рост опухоли, метастазы, иммунотерапия, клеточное деление. Очень детализированные медицинские промпты.";
    }
    if (message.includes('глаз') || message.includes('eye') || message.includes('зрен') || message.includes('сетчатк')) {
        return "👁️ Офтальмология в категории 'Ophthalmology': строение глаза, сетчатка, роговица, зрительные процессы. Отличные визуализации!";
    }
    if (message.includes('кож') || message.includes('skin') || message.includes('дермато')) {
        return "🩹 Дерматология в категории 'Dermatology': слои кожи, заживление ран, клеточная регенерация, меланин. Найдите в разделе Prompts.";
    }
    if (message.includes('пищеварен') || message.includes('желудок') || message.includes('digest') || message.includes('кишечник')) {
        return "🫃 Пищеварительная система: желудок, кишечник, печень, поджелудочная. Категория 'Digestive System' содержит все промпты по ЖКТ.";
    }
    if (message.includes('мышц') || message.includes('muscle') || message.includes('скелет') || message.includes('кост') || message.includes('сустав')) {
        return "💪 Опорно-двигательный аппарат в 'Musculoskeletal System': мышцы, кости, суставы, сухожилия. Отличные промпты для анимации движения!";
    }
    if (message.includes('иммун') || message.includes('immune') || message.includes('вирус') || message.includes('бактер')) {
        return "🛡️ Иммунная система в категории 'Immune System': лейкоциты, иммунный ответ, атака вирусов, антитела. Найдите в Prompts!";
    }
    if (message.includes('гормон') || message.includes('hormone') || message.includes('эндокрин') || message.includes('щитовидн')) {
        return "⚗️ Эндокринная система в 'Endocrine System': выброс гормонов, щитовидная железа, надпочечники, инсулин. Проверьте раздел Prompts.";
    }
    
    // Tools questions
    if (message.includes('runway') || message.includes('ранвей')) {
        return "🎬 Runway Gen-3 — это топовый инструмент для профессиональных проектов. Отличный контроль камеры и стилизации. Найдите его в разделе Tools → Video Generation Platforms. Лучше всего подходит для медицинских визуализаций с точным контролем движения.";
    }
    if (message.includes('pika') || message.includes('пика')) {
        return "⚡ Pika Labs идеален для быстрых итераций! Отличное качество за секунды. Подробности в разделе Tools. Рекомендую для начинающих — простой интерфейс и быстрые результаты.";
    }
    if (message.includes('sora') || message.includes('сора')) {
        return "🌟 Sora от OpenAI создаёт видео до 60 секунд с фотореалистичным качеством! Лучший выбор для длинных медицинских визуализаций. Смотрите раздел Tools для деталей.";
    }
    if (message.includes('kling') || message.includes('клинг')) {
        return "🎥 Kling AI отлично справляется с физикой движения и реалистичностью. Идеален для сложных биологических процессов. Найдите в разделе Tools → Video Generation Platforms.";
    }
    if (message.includes('luma') || message.includes('люма')) {
        return "💫 Luma Dream Machine — самый быстрый инструмент! Отлично для экспериментов и быстрых прототипов. Перейдите в Tools для получения ссылки.";
    }
    if (message.includes('midjourney') || message.includes('миджорни')) {
        return "🎨 Midjourney V6 — лучший выбор для изображений! Отличное художественное качество для медицинских иллюстраций. Найдите в Tools → Image Generation Engines.";
    }
    
    // Navigation help
    if (message.includes('где') || message.includes('найти') || message.includes('how to find') || message.includes('where') || message.includes('навигац')) {
        return "🗺️ Навигация по сайту:\n• Prompts — 30,000+ медицинских промптов по категориям\n• Tools — все AI-инструменты для видео и изображений\n• How To Use — полное руководство по созданию AI-видео\n\nЧто конкретно вы ищете?";
    }
    if (message.includes('как использовать') || message.includes('how to use') || message.includes('инструкция') || message.includes('руководств')) {
        return "📖 Полное руководство находится в разделе 'How To Use'. Там пошаговая инструкция:\n1. Выбор инструмента\n2. Поиск промпта\n3. Копирование и адаптация\n4. Генерация видео\n5. Редактирование и экспорт\n\nНачните с шага 1!";
    }
    if (message.includes('категори') || message.includes('categor') || message.includes('раздел') || message.includes('список')) {
        return "📂 Основные категории промптов:\n\n🫀 Cardiovascular System (сердце, артерии)\n🧠 Nervous System (мозг, нейроны)\n🫁 Respiratory System (лёгкие)\n🫃 Digestive System (пищеварение)\n💪 Musculoskeletal System (мышцы, кости)\n🧬 DNA & Cellular Biology\n⚕️ Surgical Visualization\n🔬 Oncology (онкология)\n👁️ Ophthalmology (глаза)\n🩹 Dermatology (кожа)\n\nКакая вас интересует?";
    }
    
    // Search and filter help
    if (message.includes('поиск') || message.includes('search') || message.includes('фильтр') || message.includes('filter')) {
        return "🔍 Как искать промпты:\n1. Откройте раздел Prompts\n2. Используйте строку поиска вверху страницы\n3. Выберите категорию из выпадающего меню\n4. Нажмите Copy на понравившемся промпте\n\nМожете искать по ключевым словам: heart, neuron, cell, surgery и т.д.";
    }
    
    // Prompt writing help
    if (message.includes('промпт') || message.includes('prompt') || message.includes('написать') || message.includes('создать текст')) {
        return "✍️ Структура идеального промпта:\n\n1. Объект (что показать): 'human heart'\n2. Действие (что происходит): 'pumping blood'\n3. Детали: 'visible arteries and veins'\n4. Камера: 'rotating camera angle'\n5. Освещение: 'cinematic volumetric lighting'\n6. Качество: '4K ultra HD, scientific visualization'\n\nПример: 'Ultra realistic 3D heart pumping blood, visible arteries, rotating camera, cinematic lighting, 4K'\n\nИли просто скопируйте готовый промпт из библиотеки!";
    }
    
    // Copy and use help
    if (message.includes('скопировать') || message.includes('copy') || message.includes('вставить') || message.includes('paste')) {
        return "📋 Как использовать промпты:\n1. Найдите нужный промпт в разделе Prompts\n2. Нажмите кнопку 'Copy Prompt'\n3. Откройте выбранный AI-инструмент (Runway, Pika и т.д.)\n4. Вставьте промпт (Ctrl+V / Cmd+V)\n5. Нажмите Generate!\n\nПромпт автоматически копируется в буфер обмена.";
    }
    
    // General AI video questions
    if (message.includes('начать') || message.includes('start') || message.includes('первый раз') || message.includes('новичок')) {
        return "🚀 Отлично! Для начала:\n\n1️⃣ Перейдите в Tools и выберите Pika или Luma (самые простые)\n2️⃣ Откройте Prompts и найдите что-то интересное\n3️⃣ Нажмите Copy Prompt\n4️⃣ Вставьте в выбранный инструмент\n5️⃣ Generate!\n\nНачните с простых промптов из Cardiovascular System или DNA & Cellular Biology.";
    }
    if (message.includes('лучший') || message.includes('best') || message.includes('рекоменд') || message.includes('совет')) {
        return "⭐ Мои рекомендации:\n\n• Для начинающих: Pika Labs (быстро и просто)\n• Для качества: Runway Gen-3 (профессионально)\n• Для длинных видео: Sora (до 60 сек)\n• Для скорости: Luma Dream Machine (мгновенно)\n• Для изображений: Midjourney V6\n\nВсе инструменты в разделе Tools с подробным сравнением!";
    }
    if (message.includes('цена') || message.includes('price') || message.includes('стоимост') || message.includes('бесплатн')) {
        return "💰 Цены на AI-инструменты:\n\n• Большинство платформ имеют бесплатный тариф\n• Платные подписки: $10-30/месяц\n• Runway: от $12/мес\n• Midjourney: от $10/мес\n• Некоторые дают бесплатные кредиты на старте\n\nПроверьте раздел Tools для актуальных ссылок и деталей.";
    }
    if (message.includes('сколько времени') || message.includes('как долго') || message.includes('скорость')) {
        return "⏱️ Время генерации:\n\n• Pika: 20-40 секунд\n• Luma: 30-60 секунд\n• Runway: 1-3 минуты\n• Kling: 2-5 минут\n• Sora: 3-10 минут\n\nЗависит от сложности промпта и загруженности серверов. Короткие клипы (3-5 сек) генерируются быстрее.";
    }
    
    // Help with specific medical topics
    if (message.includes('кровь') || message.includes('blood')) {
        return "🩸 Промпты про кровь в нескольких категориях:\n• Cardiovascular System — кровоток, артерии\n• Immune System — клетки крови, лейкоциты\n\nПопробуйте поиск 'blood flow' в разделе Prompts!";
    }
    if (message.includes('вирус') || message.includes('virus') || message.includes('инфекц')) {
        return "🦠 Вирусные атаки и иммунный ответ в категории 'Immune System'. Найдёте промпты про взаимодействие вирусов с клетками, фагоцитоз, антитела.";
    }
    
    // Comparison questions
    if (message.includes('сравн') || message.includes('compar') || message.includes('разница') || message.includes('versus') || message.includes('vs')) {
        return "⚖️ Сравнение инструментов в разделе How To Use!\n\nТам есть полная таблица:\n• Скорость\n• Качество\n• Максимальная длительность\n• Лучшее применение\n\nИли спросите конкретно: 'Runway vs Pika' или 'что лучше для медицины?'";
    }
    
    // Quality and settings
    if (message.includes('качество') || message.includes('quality') || message.includes('разрешение') || message.includes('4k')) {
        return "🎬 Для максимального качества:\n• Используйте '4K ultra HD' или '8K' в промпте\n• Добавьте 'photorealistic' или 'medical education quality'\n• Укажите освещение: 'volumetric lighting', 'clinical lighting'\n• Runway и Sora дают лучшее качество\n• После генерации используйте Topaz Video AI для апскейла";
    }
    
    // Language support
    if (message.includes('язык') || message.includes('language') || message.includes('english') || message.includes('русск')) {
        return "🌐 Все промпты в библиотеке на английском языке — это стандарт для AI-генераторов.\n\nНо я могу помочь:\n• Перевести ваши идеи в промпты\n• Объяснить термины на русском\n• Подобрать готовый промпт по описанию\n\nПросто опишите, что вы хотите создать!";
    }
    
    // Greetings
    if (message.includes('привет') || message.includes('hello') || message.includes('hi') || message.includes('здравств')) {
        return "👋 Привет! Я AI-ассистент BlackFrame AI.\n\nЯ помогу вам:\n✅ Найти нужные медицинские промпты\n✅ Выбрать подходящий AI-инструмент\n✅ Разобраться с навигацией по сайту\n✅ Создать ваше первое AI-видео\n\nЧем могу помочь?";
    }
    
    // Thanks
    if (message.includes('спасибо') || message.includes('thank') || message.includes('благодар')) {
        return "😊 Пожалуйста! Рад помочь. Если возникнут ещё вопросы про промпты, инструменты или что-то другое — обращайтесь!";
    }
    
    // Default helpful responses
    const defaultResponses = [
        "Я помогу вам найти нужные промпты! Скажите, какая медицинская система вас интересует:\n🫀 Сердце\n🧠 Мозг\n🫁 Лёгкие\n🧬 ДНК\n⚕️ Хирургия\nИли что-то другое?",
        "У нас 120 медицинских промптов в 12 категориях. Используйте поиск в разделе Prompts или спросите меня о конкретной теме!",
        "Какой AI-инструмент вы хотите использовать?\n🎬 Runway (профи)\n⚡ Pika (быстро)\n🌟 Sora (длинные видео)\n💫 Luma (эксперименты)\n\nЯ подскажу лучшие промпты для каждого.",
        "Нужна помощь с навигацией? Спросите про:\n• Prompts (библиотека)\n• Tools (инструменты)\n• How To Use (руководство)\nИли конкретную категорию!",
        "Расскажите, что вы хотите создать, и я помогу найти идеальный промпт и инструмент!\n\nНапример: 'хочу видео про работу сердца' или 'нужна анимация деления клетки'"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Clear chat
clearChat.addEventListener('click', () => {
    chatMessages.innerHTML = '';
    conversationHistory = [];
    addMessage('Привет! 👋 Я AI-ассистент BlackFrame AI. Помогу найти нужные промпты, выбрать инструмент и разобраться с сайтом. Что вас интересует?', 'assistant');
});

// Welcome message
setTimeout(() => {
    if (conversationHistory.length === 0) {
        addMessage('Привет! 👋 Я AI-ассистент BlackFrame AI.\n\nПомогу вам:\n✅ Найти медицинские промпты по категориям\n✅ Выбрать подходящий AI-инструмент\n✅ Разобраться с навигацией\n✅ Создать первое AI-видео\n\nСпросите меня о любой медицинской системе или инструменте!', 'assistant');
    }
}, 500);
document.addEventListener("DOMContentLoaded", () => {
    const steps = document.querySelectorAll(".guide-step");

    steps.forEach(step => {
        // создаём кнопку открытия
        const header = document.createElement("div");
        header.classList.add("step-header");
        header.innerHTML = `<h3>${step.querySelector("h3").innerText}</h3>`;
        const originalTitle = step.querySelector("h3");
        originalTitle.style.display = "none";
        step.prepend(header);

        header.addEventListener("click", () => {
            step.classList.toggle("active");
        });
    });
});