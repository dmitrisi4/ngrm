// Данные приложения
let currentUser = {
    id: 1,
    name: 'Пользователь',
    status: 'online',
    bio: '',
    avatar: '👤'
};

let chats = [
    {
        id: 1,
        name: 'Анна Иванова',
        type: 'private',
        avatar: '👩',
        lastMessage: 'Привет! Как дела?',
        time: '10:30',
        unread: 2,
        messages: [
            { id: 1, text: 'Привет!', senderId: 2, time: '10:25' },
            { id: 2, text: 'Как дела?', senderId: 2, time: '10:30' }
        ]
    },
    {
        id: 2,
        name: 'Борис Петров',
        type: 'private',
        avatar: '👨',
        lastMessage: 'Договорились!',
        time: 'Вчера',
        unread: 0,
        messages: [
            { id: 1, text: 'Встретимся завтра?', senderId: 1, time: '15:00' },
            { id: 2, text: 'Да, конечно!', senderId: 3, time: '15:05' },
            { id: 3, text: 'Договорились!', senderId: 3, time: '15:06' }
        ]
    },
    {
        id: 3,
        name: 'Рабочий чат',
        type: 'group',
        avatar: '👥',
        lastMessage: 'Мария: Отчёт готов',
        time: '09:15',
        unread: 5,
        members: [1, 2, 3, 4],
        messages: [
            { id: 1, text: 'Доброе утро всем!', senderId: 2, time: '09:00', author: 'Анна' },
            { id: 2, text: 'Когда дедлайн?', senderId: 3, time: '09:05', author: 'Борис' },
            { id: 3, text: 'Отчёт готов', senderId: 4, time: '09:15', author: 'Мария' }
        ]
    },
    {
        id: 4,
        name: 'Друзья',
        type: 'group',
        avatar: '🎉',
        lastMessage: 'Кто идёт в кино?',
        time: 'Пн',
        unread: 0,
        members: [1, 2, 5],
        messages: [
            { id: 1, text: 'Все привет!', senderId: 5, time: '18:00', author: 'Дмитрий' },
            { id: 2, text: 'Кто идёт в кино?', senderId: 5, time: '18:05', author: 'Дмитрий' }
        ]
    },
    {
        id: 5,
        name: 'Елена Смирнова',
        type: 'private',
        avatar: '👱‍♀️',
        lastMessage: 'Спасибо!',
        time: 'Вс',
        unread: 0,
        messages: [
            { id: 1, text: 'Можешь помочь с проектом?', senderId: 1, time: '12:00' },
            { id: 2, text: 'Конечно, без проблем', senderId: 6, time: '12:30' },
            { id: 3, text: 'Спасибо!', senderId: 1, time: '12:35' }
        ]
    }
];

let users = [
    { id: 1, name: 'Пользователь', avatar: '👤' },
    { id: 2, name: 'Анна Иванова', avatar: '👩' },
    { id: 3, name: 'Борис Петров', avatar: '👨' },
    { id: 4, name: 'Мария', avatar: '👩‍💼' },
    { id: 5, name: 'Дмитрий', avatar: '🧑' },
    { id: 6, name: 'Елена Смирнова', avatar: '👱‍♀️' }
];

let currentChatId = null;
let nextMessageId = 100;
let nextChatId = 10;

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    renderChatList();
    updateCurrentUserDisplay();
});

// Загрузка данных пользователя из localStorage
function loadUserData() {
    const savedUser = localStorage.getItem('telegramCloneUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
    
    const savedTheme = localStorage.getItem('telegramCloneTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        updateThemeButtons('dark');
    }
}

// Сохранение данных пользователя
function saveUserData() {
    localStorage.setItem('telegramCloneUser', JSON.stringify(currentUser));
}

// Обновление отображения текущего пользователя
function updateCurrentUserDisplay() {
    document.getElementById('currentUserName').textContent = currentUser.name;
    document.getElementById('currentUserAvatar').textContent = currentUser.avatar;
}

// Рендеринг списка чатов
function renderChatList(filterText = '') {
    const chatList = document.getElementById('chatList');
    chatList.innerHTML = '';
    
    const filteredChats = chats.filter(chat => 
        chat.name.toLowerCase().includes(filterText.toLowerCase())
    );
    
    filteredChats.forEach(chat => {
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${currentChatId === chat.id ? 'active' : ''}`;
        chatItem.onclick = () => openChat(chat.id);
        
        chatItem.innerHTML = `
            <div class="chat-item-avatar">${chat.avatar}</div>
            <div class="chat-item-info">
                <div class="chat-item-header">
                    <span class="chat-item-name">${chat.name}</span>
                    <span class="chat-item-time">${chat.time}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="chat-item-last-message">${chat.lastMessage}</span>
                    ${chat.unread > 0 ? `<span class="chat-item-badge">${chat.unread}</span>` : ''}
                </div>
            </div>
        `;
        
        chatList.appendChild(chatItem);
    });
}

// Фильтрация чатов
function filterChats() {
    const searchText = document.getElementById('searchInput').value;
    renderChatList(searchText);
}

// Открытие чата
function openChat(chatId) {
    currentChatId = chatId;
    const chat = chats.find(c => c.id === chatId);
    
    if (!chat) return;
    
    // Сброс непрочитанных
    chat.unread = 0;
    
    // Обновление списка чатов
    renderChatList();
    
    // Обновление заголовка
    const chatHeader = document.getElementById('chatHeader');
    const subtitle = chat.type === 'group' 
        ? `${chat.members.length} участников` 
        : chat.messages.length > 0 ? 'в сети' : '';
    
    chatHeader.innerHTML = `
        <div>
            <div class="chat-title">${chat.name}</div>
            <div class="chat-subtitle">${subtitle}</div>
        </div>
        <div class="chat-avatar" style="font-size: 30px;">${chat.avatar}</div>
    `;
    
    // Отображение поля ввода
    document.getElementById('messageInputContainer').style.display = 'flex';
    
    // Рендеринг сообщений
    renderMessages(chat);
}

// Рендеринг сообщений
function renderMessages(chat) {
    const messagesContainer = document.getElementById('messagesContainer');
    messagesContainer.innerHTML = '';
    
    chat.messages.forEach(message => {
        const messageDiv = document.createElement('div');
        const isSent = message.senderId === currentUser.id;
        messageDiv.className = `message ${isSent ? 'sent' : 'received'}`;
        
        let authorHtml = '';
        if (chat.type === 'group' && !isSent) {
            const author = users.find(u => u.id === message.senderId);
            authorHtml = `<div class="message-author">${message.author || author?.name || 'Unknown'}</div>`;
        }
        
        messageDiv.innerHTML = `
            ${authorHtml}
            <div class="message-text">${message.text}</div>
            <div class="message-time">${message.time}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
    });
    
    // Прокрутка вниз
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Отправка сообщения
function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text || !currentChatId) return;
    
    const chat = chats.find(c => c.id === currentChatId);
    if (!chat) return;
    
    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' + 
                 now.getMinutes().toString().padStart(2, '0');
    
    const newMessage = {
        id: nextMessageId++,
        text: text,
        senderId: currentUser.id,
        time: time
    };
    
    if (chat.type === 'group') {
        newMessage.author = currentUser.name;
    }
    
    chat.messages.push(newMessage);
    chat.lastMessage = text;
    chat.time = time;
    
    input.value = '';
    
    renderMessages(chat);
    renderChatList();
    
    // Перемещение чата вверх списка
    const chatIndex = chats.findIndex(c => c.id === currentChatId);
    if (chatIndex > 0) {
        chats.splice(chatIndex, 1);
        chats.unshift(chat);
        renderChatList();
    }
}

// Обработка нажатия Enter
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Показать профиль
function showProfile() {
    document.getElementById('profileName').value = currentUser.name;
    document.getElementById('profileStatus').value = currentUser.status;
    document.getElementById('profileBio').value = currentUser.bio || '';
    document.getElementById('profileAvatar').textContent = currentUser.avatar;
    
    document.getElementById('profileModal').style.display = 'block';
}

// Загрузка аватара
function uploadAvatar() {
    const fileInput = document.getElementById('avatarUpload');
    const file = fileInput.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Для простоты используем эмодзи
            const emojis = ['😀', '😎', '🤓', '🧐', '😄', '😊', '🤗', '😇'];
            currentUser.avatar = emojis[Math.floor(Math.random() * emojis.length)];
            document.getElementById('profileAvatar').textContent = currentUser.avatar;
        };
        reader.readAsDataURL(file);
    }
}

// Сохранение профиля
function saveProfile() {
    currentUser.name = document.getElementById('profileName').value.trim();
    currentUser.status = document.getElementById('profileStatus').value.trim();
    currentUser.bio = document.getElementById('profileBio').value.trim();
    
    saveUserData();
    updateCurrentUserDisplay();
    
    // Обновление имени во всех групповых сообщениях
    chats.forEach(chat => {
        if (chat.type === 'group') {
            chat.messages.forEach(msg => {
                if (msg.senderId === currentUser.id) {
                    msg.author = currentUser.name;
                }
            });
        }
    });
    
    closeModal('profileModal');
    
    if (currentChatId) {
        const chat = chats.find(c => c.id === currentChatId);
        if (chat) {
            renderMessages(chat);
        }
    }
}

// Показать настройки
function showSettings() {
    document.getElementById('settingsModal').style.display = 'block';
}

// Установка темы
function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    
    localStorage.setItem('telegramCloneTheme', theme);
    updateThemeButtons(theme);
}

// Обновление кнопок темы
function updateThemeButtons(activeTheme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === activeTheme) {
            btn.classList.add('active');
        }
    });
}

// Показать модальное окно создания группы
function showCreateGroupModal() {
    closeModal('settingsModal');
    
    const membersList = document.getElementById('membersList');
    membersList.innerHTML = '';
    
    users.filter(u => u.id !== currentUser.id).forEach(user => {
        const memberItem = document.createElement('div');
        memberItem.className = 'member-item';
        memberItem.innerHTML = `
            <input type="checkbox" data-user-id="${user.id}" id="user-${user.id}">
            <label for="user-${user.id}" style="flex: 1; cursor: pointer; display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">${user.avatar}</span>
                <span>${user.name}</span>
            </label>
        `;
        membersList.appendChild(memberItem);
    });
    
    document.getElementById('createGroupModal').style.display = 'block';
}

// Создание группы
function createGroup() {
    const groupName = document.getElementById('groupName').value.trim();
    const groupDescription = document.getElementById('groupDescription').value.trim();
    
    if (!groupName) {
        alert('Введите название группы');
        return;
    }
    
    const selectedMembers = Array.from(document.querySelectorAll('#membersList input[type="checkbox"]:checked'))
        .map(cb => parseInt(cb.dataset.userId));
    
    if (selectedMembers.length === 0) {
        alert('Выберите хотя бы одного участника');
        return;
    }
    
    const newGroup = {
        id: nextChatId++,
        name: groupName,
        type: 'group',
        avatar: '👥',
        lastMessage: 'Группа создана',
        time: new Date().getHours().toString().padStart(2, '0') + ':' + 
              new Date().getMinutes().toString().padStart(2, '0'),
        unread: 0,
        members: [currentUser.id, ...selectedMembers],
        description: groupDescription,
        messages: [
            {
                id: nextMessageId++,
                text: 'Группа создана',
                senderId: currentUser.id,
                time: new Date().getHours().toString().padStart(2, '0') + ':' + 
                      new Date().getMinutes().toString().padStart(2, '0'),
                author: currentUser.name
            }
        ]
    };
    
    chats.unshift(newGroup);
    
    // Очистка формы
    document.getElementById('groupName').value = '';
    document.getElementById('groupDescription').value = '';
    
    closeModal('createGroupModal');
    renderChatList();
    
    // Открытие новой группы
    openChat(newGroup.id);
}

// Закрытие модального окна
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Закрытие модальных окон при клике вне их
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};

// Переключение меню на мобильных устройствах
function toggleMenu() {
    document.querySelector('.sidebar').classList.toggle('show');
}
