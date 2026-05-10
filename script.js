let categories = {};
let isAdmin = false;

// Исходные данные из листа Size (полностью)
const defaultData = {
    jar: {
        name: 'Filter Regex Case insensitive',
        suffix: '',
        items: [
            "!?2025/12/01:13:35:51!?|!?2025/12/22:07:04:07!?|!?2025/04/14:22:34:52!?"
        ]
    },
    weight: {
        name: '',
        suffix: '',
        items: [
            "|!?2025/11/10:18:37:57!?|!?2025/11/30:14:07:20!?|!?2025/03/27:16:27:15!"
        ]
    },
    name: {
        name: '',
        suffix: '',
        items: [
            "?|!?2024/04/05:11:43:39!?|!?2023/07/03:22:01:11!?|!?2023/10/04:16:07:05"
        ]
    },
    vec: {
        name: '',
        suffix: '',
        items: [
            "!?|!?2024/12/01:11:14:42!?|!?2024/10/09:17:35:41!?"
        ]
    },
    exe: {
        name: 'Filter Contains Case insensitive',
        suffix: 'Вставляем STRINGS указанные ниже',
        items: [
            ""
        ]
    },
    doomsday: {
        name: 'Nursultan',
        suffix: '',
        items: [
            '!2025/12/01:13:35:51'
        ]
    
    },
    holyworld: {
        name: 'Monoton',
        suffix: '',
        items: [
            '!2025/12/22:07:04:07'
        ]
    },
    strings: {
        name: 'Celestial',
        suffix: '',
        items: [
            '!2025/04/14:22:34:52!'
        ]
     },
    gffg: {
        name: 'DeltaClient',
        suffix: '',
        items: [
            '!2025/12/01:13:35:51'
        ]
     },
    dfgg: {
        name: 'MeowClient',
        suffix: '',
        items: [
            '!2025/11/10:18:37:57!'
        ]
    },
    dfggsh: {
        name: 'Catlavan',
        suffix: '',
        items: [
            '!2025/11/30:14:07:20'
        ]
     },
    dfggsj: {
        name: 'Haruka',
        suffix: '',
        items: [
            '!2025/03/27:16:27:15!'
        ]
    },
    dfggsu: {
        name: 'Avalon Red',
        suffix: '',
        items: [
            '!2024/04/05:11:43:39!'
        ]
    },
    dfggsq: {
        name: 'Avalon Blue',
        suffix: '',
        items: [
            '!2023/07/03:22:01:11!'
        ]
    },
    dfggsqdd: {
        name: 'Avalon Green',
        suffix: '',
        items: [
            '!2023/10/04:16:07:05!'
        ]
    },
    dfggsqdd: {
        name: 'Drip Client',
        suffix: '',
        items: [
            '!2024/12/01:11:14:42!'
        ]
    },
    dfggsqddh: {
        name: 'Vape Client',
        suffix: '',
        items: [
            '!2024/10/09:17:35:41!'
        ]
    }
};

function loadData() {
    const saved = localStorage.getItem('sizeCategories');
    if (saved) {
        try {
            categories = JSON.parse(saved);
        } catch (e) {
            categories = JSON.parse(JSON.stringify(defaultData));
        }
    } else {
        categories = JSON.parse(JSON.stringify(defaultData));
    }
}

// Сохранение в localStorage
function saveData() {
    localStorage.setItem('sizeCategories', JSON.stringify(categories));
}

// Сохранение в файл
window.saveToFile = function() {
    const dataStr = JSON.stringify(categories, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `sizes-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
};

// Загрузка из файла
window.loadFromFile = function() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const loaded = JSON.parse(e.target.result);
                categories = loaded;
                saveData(); // сохраняем в localStorage
                render();
                alert('✅ Категории загружены из файла');
            } catch (err) {
                alert('❌ Ошибка загрузки файла: ' + err);
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
};

// Сброс к дефолтным
window.resetToDefault = function() {
    if (confirm('Сбросить все категории к исходным? Все изменения будут потеряны.')) {
        categories = JSON.parse(JSON.stringify(defaultData));
        saveData();
        render();
    }
};

// Загружаем данные при старте
loadData();

function render() {
    const container = document.getElementById('categories');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let [key, cat] of Object.entries(categories)) {
        const block = document.createElement('div');
        block.className = 'block';
        block.id = `cat-${key}`;
        
        // Заголовок
        const header = document.createElement('div');
        header.className = 'block-header';
        header.innerHTML = `
            <h2>${cat.name}</h2>
            <button class="copy-btn" onclick="copyCategory('${key}')"> ✂︎ Скопировать</button>
        `;
        block.appendChild(header);
        
        // Контент с сайзами
        const content = document.createElement('div');
        content.className = 'content-box';
        
        let displayText = cat.items.join('|');
        if (cat.suffix) displayText += cat.suffix;
        
        if (isAdmin) {
            // Для админа показываем сайзы с кнопками удаления
            cat.items.forEach((item, idx) => {
                const span = document.createElement('span');
                span.className = 'size-item';
                span.innerHTML = `<span>${item}</span><button class="delete-size" onclick="deleteItem('${key}', ${idx})">✕</button>`;
                content.appendChild(span);
            });
        } else {
            content.textContent = displayText;
        }
        block.appendChild(content);
        
        // Админ-контролы (только для админа)
        if (isAdmin) {
            const adminDiv = document.createElement('div');
            adminDiv.className = 'admin-controls';
            adminDiv.innerHTML = `
                <input type="text" id="input-${key}" placeholder="новый сайз">
                <button onclick="addItem('${key}')">➕ добавить</button>
                <button class="delete-cat" onclick="deleteCategory('${key}')">🗑️ удалить категорию</button>
            `;
            block.appendChild(adminDiv);
        }
        
        container.appendChild(block);
    }
}

// Копирование
window.copyCategory = function(key) {
    const cat = categories[key];
    let text = cat.items.join('|');
    if (cat.suffix) text += cat.suffix;
    
    navigator.clipboard.writeText(text);
};

// Добавление элемента (админ)
window.addItem = function(key) {
    const input = document.getElementById(`input-${key}`);
    let value = input.value.trim();
    if (!value) return;
    
    categories[key].items.push(value);
    render();
    saveData();
};

// Удаление элемента (админ)
window.deleteItem = function(key, index) {
    categories[key].items.splice(index, 1);
    render();
    saveData();
};

// Новая категория (админ)
window.newCategory = function() {
    const name = prompt('Название новой категории (например: "📁 Мои размеры"):');
    if (!name) return;
    
    const id = 'cat_' + Date.now();
    categories[id] = {
        name: name,
        suffix: '',
        items: []
    };
    render();
    saveData();
};

// Удаление категории (админ)
window.deleteCategory = function(key) {
    const baseCategories = ['jar', 'weight', 'name', 'vec', 'exe', 'doomsday', 'autoreconnect', 'viewmodel', 'creativecore', 'perspective', 'optifile', 'size11740', 'lwjgl', 'bgn', 'anapa', 'cscheat', 'sound', 'nixploit_dll', 'nixploit_jar', 'nixploit_txt', 'nixploit_exe', 'holyworld'];
    
    if (baseCategories.includes(key)) {
        alert('❌ базовые категории нельзя удалить');
        return;
    }
    if (confirm(`Удалить категорию "${categories[key].name}"?`)) {
        delete categories[key];
        render();
        saveData();
    }
};

// Авторизация
window.login = function() {
    const login = document.getElementById('login-input').value;
    const pass = document.getElementById('pass-input').value;
    
    if (login === 'Otrada143' && pass === 'Otrada143') {
        isAdmin = true;
        document.getElementById('user-role').innerHTML = 'Admin';
        document.getElementById('admin-panel').style.display = 'block';
        document.getElementById('logout-btn').style.display = 'inline-block';
        render();
    } else {
        alert('❌ Неверный логин/пароль');
    }
};

window.logout = function() {
    isAdmin = false;
    document.getElementById('user-role').innerHTML = '👁️ Читатель';
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('logout-btn').style.display = 'none';
    document.getElementById('login-input').value = '';
    document.getElementById('pass-input').value = '';
    render();
};

// Старт
window.onload = function() {
    loadData();
    render();
};
		function copyPanelContent(btn) {
			const originalText = 'Копировать'; // текст без иконки
			const copiedText = '✓ Скопировано!';

			const panelContent = btn.parentNode.querySelector('.panel-content').textContent;

			navigator.clipboard.writeText(panelContent).then(() => {
				btn.textContent = copiedText; // временно заменяем текст (иконка пропадёт)
				btn.removeAttribute('data-label'); // убираем иконку

				setTimeout(() => {
					btn.textContent = originalText;
					btn.setAttribute('data-label', '⎘'); // возвращаем иконку
				}, 2000);
			}).catch(err => {
				console.error('Ошибка копирования: ', err);
				btn.textContent = 'Ошибка';
				btn.removeAttribute('data-label');
			});
		}



        // Добавляем небольшую задержку для последовательной анимации панелей
        document.addEventListener('DOMContentLoaded', () => {
            const panels = document.querySelectorAll('.panel');
            panels.forEach((panel, index) => {
                panel.style.animationDelay = `${index * 0.1}s`;
            });
        });


