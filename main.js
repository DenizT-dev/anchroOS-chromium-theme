const extensionI18nApi = globalThis.browser?.i18n || globalThis.chrome?.i18n;
const browserUiLanguage = extensionI18nApi?.getUILanguage?.() || navigator.language || '';
const normalizedBrowserLocale = browserUiLanguage.toLowerCase().replace('_', '-');
const browserLanguage = normalizedBrowserLocale.split('-')[0];
const supportedLocales = [
    'af', 'am', 'ar', 'bg', 'bn', 'ca', 'cs', 'da', 'de', 'el', 'en-GB', 'en-US',
    'es', 'es-419', 'et', 'fa', 'fi', 'fil', 'fr', 'gu', 'he', 'hi', 'hr', 'hu',
    'id', 'it', 'ja', 'kn', 'ko', 'lt', 'lv', 'ml', 'mr', 'ms', 'nb', 'nl', 'pl',
    'pt-BR', 'pt-PT', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'sw', 'ta', 'te', 'th',
    'tr', 'uk', 'ur', 'vi', 'zh-CN', 'zh-TW'
];
const appLocale = supportedLocales.find(locale => locale.toLowerCase() === normalizedBrowserLocale)
    || ({ en: 'en-US', es: 'es', pt: 'pt-PT', zh: 'zh-CN' }[browserLanguage])
    || (supportedLocales.includes(browserLanguage) ? browserLanguage : 'tr');
let translatedMessages = {};

function translate(key, fallback, substitutions) {
    let message = translatedMessages[key] || fallback;
    if (substitutions !== undefined) {
        const values = Array.isArray(substitutions) ? substitutions : [substitutions];
        values.forEach((value, index) => {
            message = message.replaceAll(`$${index + 1}`, value);
        });
    }
    return message;
}

async function initializeTranslations() {
    document.documentElement.lang = appLocale;
    try {
        const runtime = globalThis.browser?.runtime || globalThis.chrome?.runtime;
        const catalogUrl = runtime?.getURL(`languages/messages.${appLocale}.json`);
        if (!catalogUrl) return;

        const catalogResponse = await fetch(catalogUrl);
        if (!catalogResponse.ok) return;
        const catalog = await catalogResponse.json();
        translatedMessages = Object.fromEntries(
            Object.entries(catalog).map(([key, value]) => [key, value.message])
        );
    } catch (error) {}
}

function applyStaticTranslations() {
    document.documentElement.lang = appLocale;
    document.documentElement.dir = ['ar', 'fa', 'he', 'ur'].includes(appLocale) ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = translate(element.dataset.i18n, element.textContent);
    });
    [
        ['placeholder', 'data-i18n-placeholder'],
        ['title', 'data-i18n-title'],
        ['aria-label', 'data-i18n-aria-label']
    ].forEach(([attribute, selector]) => {
        document.querySelectorAll(`[${selector}]`).forEach(element => {
            element.setAttribute(attribute, translate(element.getAttribute(selector), element.getAttribute(attribute) || ''));
        });
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    await initializeTranslations();
    applyStaticTranslations();

    const startBtn = document.getElementById('startBtn');
    const pinsContainer = document.getElementById('pinsContainer');
    const weatherWidget = document.getElementById('weatherWidget');
    const weatherIcon = document.getElementById('weatherIcon');
    const weatherTemperature = document.getElementById('weatherTemperature');
    const weatherDescription = document.getElementById('weatherDescription');
    const weatherLocation = document.getElementById('weatherLocation');
    const weatherDetails = document.getElementById('weatherDetails');
    const weatherDetailIcon = document.getElementById('weatherDetailIcon');
    const weatherDetailTemperature = document.getElementById('weatherDetailTemperature');
    const weatherDetailSummary = document.getElementById('weatherDetailSummary');
    const weatherFeelsLike = document.getElementById('weatherFeelsLike');
    const weatherHumidity = document.getElementById('weatherHumidity');
    const weatherWind = document.getElementById('weatherWind');
    const weatherPrecipitation = document.getElementById('weatherPrecipitation');
    const weatherDetailStatus = document.getElementById('weatherDetailStatus');
    const refreshWeatherBtn = document.getElementById('refreshWeather');
    const closeWeatherDetailsBtn = document.getElementById('closeWeatherDetails');
    const mainPinsContainer = document.getElementById('mainPins');
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    const pinModalBackdrop = document.getElementById('pinModalBackdrop');
    const pinUrlInput = document.getElementById('pinUrl');
    const pinTitleInput = document.getElementById('pinTitle');
    const savePinBtn = document.getElementById('savePin');
    const cancelPinBtn = document.getElementById('cancelPin');
    const useCustomImg = document.getElementById('useCustomImg');
    const customImgInput = document.getElementById('customImgInput');
    const pinPreview = document.getElementById('pinPreview');
    const pinToggle = document.getElementById('pinToggle');
    const powerConfirmBackdrop = document.getElementById('powerConfirmBackdrop');
    const powerConfirmMessage = document.getElementById('powerConfirmMessage');
    const cancelPowerBtn = document.getElementById('cancelPower');
    const confirmPowerBtn = document.getElementById('confirmPower');
    const shortcutContextMenu = document.getElementById('shortcutContextMenu');
    const shortcutMenuTitle = document.getElementById('shortcutMenuTitle');
    const shortcutMenuUrl = document.getElementById('shortcutMenuUrl');
    const editShortcutNameBtn = document.getElementById('editShortcutName');
    const editShortcutUrlBtn = document.getElementById('editShortcutUrl');
    const removeShortcutBtn = document.getElementById('removeShortcut');
    const customizeToggle = document.getElementById('customizeToggle');
    const customizeModalBackdrop = document.getElementById('customizeModalBackdrop');
    const wallpaperInput = document.getElementById('wallpaperInput');
    const wallpaperGallery = document.getElementById('wallpaperGallery');
    const chooseWallpaperBtn = document.getElementById('chooseWallpaper');
    const defaultWallpaperTile = document.getElementById('defaultWallpaper');
    const wallpaperContextMenu = document.getElementById('wallpaperContextMenu');
    const deleteWallpaperBtn = document.getElementById('deleteWallpaper');
    const closeCustomizeBtn = document.getElementById('closeCustomize');
    const themeButtons = document.querySelectorAll('[data-theme-choice]');
    const todoWidget = document.getElementById('todoWidget');
    const todoPanel = document.getElementById('todoPanel');
    const todoCollapseBtn = document.getElementById('todoCollapse');
    const todoForm = document.getElementById('todoForm');
    const todoInput = document.getElementById('todoInput');
    const todoList = document.getElementById('todoList');
    const todoTabs = document.querySelectorAll('[data-todo-view]');
    const calculatorWidget = document.getElementById('calculatorWidget');
    const calculatorPanel = document.getElementById('calculatorPanel');
    const calculatorDisplay = document.getElementById('calculatorDisplay');

    let pinnedSites = []; 
    let stagedCustomIcon = null;
    let closeAttemptFailed = false;
    let contextShortcutIndex = -1;
    let todoItems = [];
    let todoView = 'active';
    let wallpapers = [];
    let activeWallpaperId = 'default';
    let wallpaperToDeleteId = null;
    const wallpaperPreviewUrls = new Map();

    try {
        const savedTodos = JSON.parse(localStorage.getItem('anchroOS-todos') || '[]');
        if (Array.isArray(savedTodos)) todoItems = savedTodos.filter(item => item && typeof item.text === 'string');
    } catch (e) {}

    function saveTodos() {
        localStorage.setItem('anchroOS-todos', JSON.stringify(todoItems));
    }

    function renderTodos() {
        todoList.replaceChildren();
        const visibleItems = todoItems.filter(item => todoView === 'completed' ? item.completed : !item.completed);
        if (!visibleItems.length) {
            const empty = document.createElement('li');
            empty.className = 'todo-empty';
            empty.textContent = todoView === 'completed'
                ? translate('todo_empty_completed', 'Tamamlanan görev yok.')
                : translate('todo_empty_active', 'Görev giriniz');
            todoList.appendChild(empty);
        } else {
            visibleItems.forEach(item => {
                const row = document.createElement('li');
                row.className = `todo-item${item.completed ? ' completed' : ''}`;
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = !!item.completed;
                checkbox.setAttribute('aria-label', item.completed
                    ? translate('todo_move_to_active', 'Görevi yapılacaklara taşı')
                    : translate('todo_mark_complete', 'Görevi tamamlandı işaretle'));
                checkbox.addEventListener('change', () => {
                    item.completed = checkbox.checked;
                    saveTodos();
                    renderTodos();
                });
                const text = document.createElement('span');
                text.textContent = item.text;
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.textContent = '×';
                remove.setAttribute('aria-label', translate('todo_delete', 'Görevi sil'));
                remove.addEventListener('click', () => {
                    todoItems = todoItems.filter(todo => todo.id !== item.id);
                    saveTodos();
                    renderTodos();
                });
                row.append(checkbox, text, remove);
                todoList.appendChild(row);
            });
        }
        todoTabs.forEach(tab => tab.setAttribute('aria-selected', String(tab.dataset.todoView === todoView)));
    }

    let calculatorExpression = '0';
    let calculatorResultShown = false;

    function formatCalculatorValue(value) {
        if (!Number.isFinite(value)) return translate('calculator_error', 'Hata');
        return String(Number(value.toPrecision(12)));
    }

    function evaluateCalculatorExpression(expression) {
        const tokens = expression.match(/\d+(?:\.\d*)?|\.\d+|[+\-*/]/g);
        if (!tokens || tokens.join('') !== expression) throw new Error(translate('calculator_invalid_operation', 'Geçersiz işlem'));
        let index = 0;

        function parsePrimary() {
            if (tokens[index] === '-') {
                index += 1;
                return -parsePrimary();
            }
            const token = tokens[index++];
            if (!token || ['+', '*', '/'].includes(token)) throw new Error(translate('calculator_invalid_number', 'Geçersiz sayı'));
            const value = Number(token);
            if (!Number.isFinite(value)) throw new Error(translate('calculator_invalid_number', 'Geçersiz sayı'));
            return value;
        }

        function parseMultiplication() {
            let value = parsePrimary();
            while (tokens[index] === '*' || tokens[index] === '/') {
                const operator = tokens[index++];
                const right = parsePrimary();
                if (operator === '/' && right === 0) throw new Error(translate('calculator_division_zero', 'Sıfıra bölünemez'));
                value = operator === '*' ? value * right : value / right;
            }
            return value;
        }

        function parseAddition() {
            let value = parseMultiplication();
            while (tokens[index] === '+' || tokens[index] === '-') {
                const operator = tokens[index++];
                const right = parseMultiplication();
                value = operator === '+' ? value + right : value - right;
            }
            return value;
        }

        const result = parseAddition();
        if (index !== tokens.length) throw new Error(translate('calculator_invalid_operation', 'Geçersiz işlem'));
        return result;
    }

    function updateCalculatorDisplay() {
        calculatorDisplay.textContent = calculatorExpression.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
    }

    function handleCalculatorKey(key) {
        if (key === 'clear') {
            calculatorExpression = '0';
            calculatorResultShown = false;
        } else if (key === 'backspace') {
            if (calculatorResultShown || calculatorExpression === 'Hata' || calculatorExpression.length <= 1) calculatorExpression = '0';
            else calculatorExpression = calculatorExpression.slice(0, -1);
            calculatorResultShown = false;
        } else if (/^\d$/.test(key)) {
            calculatorExpression = calculatorResultShown || calculatorExpression === '0' || calculatorExpression === 'Hata' ? key : calculatorExpression + key;
            calculatorResultShown = false;
        } else if (key === '.') {
            if (calculatorResultShown || calculatorExpression === 'Hata') calculatorExpression = '0.';
            else {
                const currentNumber = calculatorExpression.match(/(?:^|[+\-*/])([\d.]*)$/)?.[1] || '';
                if (!currentNumber.includes('.')) calculatorExpression += /[+\-*/]$/.test(calculatorExpression) ? '0.' : '.';
            }
            calculatorResultShown = false;
        } else if (['+', '-', '*', '/'].includes(key)) {
            if (calculatorResultShown || calculatorExpression === 'Hata') {
                if (calculatorExpression === 'Hata') calculatorExpression = '0';
                calculatorResultShown = false;
            }
            if (calculatorExpression === '0' && key === '-') calculatorExpression = '-';
            else if (/[+\-*/]$/.test(calculatorExpression)) calculatorExpression = calculatorExpression.slice(0, -1) + key;
            else calculatorExpression += key;
        } else if (key === 'equals' && !calculatorResultShown) {
            try {
                calculatorExpression = formatCalculatorValue(evaluateCalculatorExpression(calculatorExpression));
            } catch (error) {
                calculatorExpression = 'Hata';
            }
            calculatorResultShown = true;
        }
        updateCalculatorDisplay();
    }

    document.querySelectorAll('[data-calc-key]').forEach(button => button.addEventListener('click', () => handleCalculatorKey(button.dataset.calcKey)));

    function closeCalculator() {
        calculatorPanel.hidden = true;
        calculatorWidget.setAttribute('aria-expanded', 'false');
    }

    calculatorWidget.addEventListener('click', () => {
        calculatorPanel.hidden = !calculatorPanel.hidden;
        calculatorWidget.setAttribute('aria-expanded', String(!calculatorPanel.hidden));
    });
    document.getElementById('calculatorClose').addEventListener('click', closeCalculator);

    todoWidget.addEventListener('click', () => {
        todoPanel.hidden = !todoPanel.hidden;
        todoWidget.setAttribute('aria-expanded', String(!todoPanel.hidden));
        if (!todoPanel.hidden) todoInput.focus();
    });
    todoCollapseBtn.addEventListener('click', () => {
        todoPanel.hidden = true;
        todoWidget.setAttribute('aria-expanded', 'false');
    });
    todoTabs.forEach(tab => tab.addEventListener('click', () => {
        todoView = tab.dataset.todoView;
        renderTodos();
    }));
    todoForm.addEventListener('submit', event => {
        event.preventDefault();
        const text = todoInput.value.trim();
        if (!text) return;
        todoItems.push({ id: `${Date.now()}-${Math.random()}`, text, completed: false });
        todoInput.value = '';
        todoView = 'active';
        saveTodos();
        renderTodos();
        todoInput.focus();
    });
    renderTodos();

    function openWallpaperDatabase() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('anchroOS-settings', 1);
            request.onupgradeneeded = () => request.result.createObjectStore('settings');
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function loadWallpaperGallery() {
        const db = await openWallpaperDatabase();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('settings', 'readwrite');
            const store = transaction.objectStore('settings');
            const galleryRequest = store.get('wallpaper-gallery');
            const activeRequest = store.get('active-wallpaper-id');
            const legacyRequest = store.get('wallpaper');
            const result = { wallpapers: [], activeId: 'default' };
            let completedReads = 0;
            const migrateOrLoad = () => {
                completedReads += 1;
                if (completedReads !== 3) return;
                if (Array.isArray(galleryRequest.result)) {
                    result.wallpapers = galleryRequest.result.filter(item => item && item.file);
                    result.activeId = activeRequest.result || 'default';
                    if (legacyRequest.result) store.delete('wallpaper');
                } else if (legacyRequest.result) {
                    const file = legacyRequest.result;
                    const migratedWallpaper = {
                        id: `wallpaper-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                        name: file.name || translate('wallpaper_uploaded', 'Yüklenen Duvar kâğıdı'),
                        file
                    };
                    result.wallpapers = [migratedWallpaper];
                    result.activeId = migratedWallpaper.id;
                    store.put(result.wallpapers, 'wallpaper-gallery');
                    store.put(result.activeId, 'active-wallpaper-id');
                    store.delete('wallpaper');
                } else {
                    store.put([], 'wallpaper-gallery');
                    store.put('default', 'active-wallpaper-id');
                }
            };
            galleryRequest.onsuccess = migrateOrLoad;
            activeRequest.onsuccess = migrateOrLoad;
            legacyRequest.onsuccess = migrateOrLoad;
            transaction.oncomplete = () => { db.close(); resolve(result); };
            transaction.onerror = () => { db.close(); reject(transaction.error); };
            transaction.onabort = () => { db.close(); reject(transaction.error); };
        });
    }

    async function persistWallpaperGallery() {
        const db = await openWallpaperDatabase();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('settings', 'readwrite');
            const store = transaction.objectStore('settings');
            store.put(wallpapers, 'wallpaper-gallery');
            store.put(activeWallpaperId, 'active-wallpaper-id');
            store.delete('wallpaper');
            transaction.oncomplete = () => { db.close(); resolve(); };
            transaction.onerror = () => { db.close(); reject(transaction.error); };
            transaction.onabort = () => { db.close(); reject(transaction.error); };
        });
    }

    async function saveWallpaper(file) {
        await wallpaperGalleryReady;
        const previousWallpapers = wallpapers;
        const previousActiveId = activeWallpaperId;
        const wallpaper = {
            id: `wallpaper-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name: file.name || translate('wallpaper_uploaded', 'Yüklenen Duvar kâğıdı'),
            file
        };
        wallpapers = [wallpaper, ...wallpapers];
        activeWallpaperId = wallpaper.id;
        try {
            await persistWallpaperGallery();
            renderWallpaperGallery();
            setWallpaper(file);
        } catch (error) {
            wallpapers = previousWallpapers;
            activeWallpaperId = previousActiveId;
            throw error;
        }
    }

    function renderWallpaperGallery() {
        wallpaperPreviewUrls.forEach(url => URL.revokeObjectURL(url));
        wallpaperPreviewUrls.clear();
        wallpaperGallery.querySelectorAll('.wallpaper-user-tile').forEach(tile => tile.remove());
        defaultWallpaperTile.setAttribute('aria-pressed', String(activeWallpaperId === 'default'));

        const tiles = document.createDocumentFragment();
        wallpapers.forEach(wallpaper => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'wallpaper-tile wallpaper-user-tile';
            button.dataset.wallpaperId = wallpaper.id;
            button.title = wallpaper.name;
            button.setAttribute('aria-pressed', String(activeWallpaperId === wallpaper.id));

            const image = document.createElement('span');
            image.className = 'wallpaper-tile-image';
            image.setAttribute('aria-hidden', 'true');
            const previewUrl = URL.createObjectURL(wallpaper.file);
            wallpaperPreviewUrls.set(wallpaper.id, previewUrl);
            image.style.backgroundImage = `linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.15)),url("${previewUrl}")`;

            const label = document.createElement('span');
            label.className = 'wallpaper-tile-label';
            label.textContent = wallpaper.name;

            button.append(image, label);
            tiles.append(button);
        });
        wallpaperGallery.append(tiles);
    }

    async function selectWallpaper(id) {
        await wallpaperGalleryReady;
        const wallpaper = id === 'default' ? null : wallpapers.find(item => item.id === id);
        if (id !== 'default' && !wallpaper) return;
        const previousActiveId = activeWallpaperId;
        activeWallpaperId = id;
        try {
            await persistWallpaperGallery();
            setWallpaper(wallpaper ? wallpaper.file : null);
            renderWallpaperGallery();
        } catch (error) {
            activeWallpaperId = previousActiveId;
            throw error;
        }
    }

    async function removeWallpaperFromGallery(id) {
        await wallpaperGalleryReady;
        const removedWallpaper = wallpapers.find(item => item.id === id);
        if (!removedWallpaper) return;
        const previousWallpapers = wallpapers;
        const previousActiveId = activeWallpaperId;
        wallpapers = wallpapers.filter(item => item.id !== id);
        if (activeWallpaperId === id) activeWallpaperId = 'default';
        try {
            await persistWallpaperGallery();
            if (previousActiveId === id) setWallpaper(null);
            renderWallpaperGallery();
        } catch (error) {
            wallpapers = previousWallpapers;
            activeWallpaperId = previousActiveId;
            throw error;
        }
    }

    function setWallpaper(file) {
        if (window.currentWallpaperUrl) URL.revokeObjectURL(window.currentWallpaperUrl);
        window.currentWallpaperUrl = null;
        if (!file) {
            document.body.style.backgroundImage = '';
            return;
        }
        window.currentWallpaperUrl = URL.createObjectURL(file);
        const backgroundImage = `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url("${window.currentWallpaperUrl}")`;
        document.body.style.backgroundImage = backgroundImage;
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundRepeat = 'no-repeat';
        document.body.style.backgroundAttachment = 'fixed';
    }

    function applyTheme(theme) {
        const allowedThemes = ['black', 'white', 'purple', 'pink', 'blue'];
        const selectedTheme = allowedThemes.includes(theme) ? theme : 'black';
        document.body.dataset.theme = selectedTheme;
        themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === selectedTheme)));
        localStorage.setItem('anchroOS-theme', selectedTheme);
    }

    applyTheme(localStorage.getItem('anchroOS-theme') || 'black');
    const wallpaperGalleryReady = loadWallpaperGallery().then(async state => {
        wallpapers = state.wallpapers;
        activeWallpaperId = wallpapers.some(item => item.id === state.activeId) ? state.activeId : 'default';
        if (activeWallpaperId !== state.activeId) await persistWallpaperGallery();
        renderWallpaperGallery();
        const activeWallpaper = wallpapers.find(item => item.id === activeWallpaperId);
        setWallpaper(activeWallpaper ? activeWallpaper.file : null);
    }).catch(() => {
        wallpapers = [];
        activeWallpaperId = 'default';
        renderWallpaperGallery();
        setWallpaper(null);
    });

    function loadPins() {
        try {
            const raw = localStorage.getItem('pinnedSites');
            pinnedSites = raw ? JSON.parse(raw) : [];
        } catch (e) { pinnedSites = []; }
        pinnedSites.forEach(pin => {
            if (pin.location !== 'dock') pin.location = 'desktop';
        });
    }

    const searchUrl = 'https://www.google.com/search?q=';


    function doSearch(q) {
        if (!q) return;
        const trimmed = q.trim();
        const looksLikeUrl = /\.|:\/\//.test(trimmed) && !/\s/.test(trimmed);
        if (looksLikeUrl) {
            const norm = normalizeUrl(trimmed);
            if (norm) { window.open(norm, '_blank'); return; }
        }
        const url = searchUrl + encodeURIComponent(trimmed);
        window.open(url, '_blank');
    }

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => { e.preventDefault(); doSearch(searchInput.value); });
        searchBtn.addEventListener('click', () => doSearch(searchInput.value));
    }
    function savePins() { localStorage.setItem('pinnedSites', JSON.stringify(pinnedSites)); }

    function normalizeUrl(u) {
        if (!u) return null;
        try {
            if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
            const url = new URL(u);
            return url.href;
        } catch (e) { return null; }
    }

    function getWeatherLabel(code) {
        if (code === 0) return ['☀️', translate('weather_clear', 'Açık')];
        if (code === 1) return ['🌤️', translate('weather_mostly_clear', 'Az bulutlu')];
        if (code === 2) return ['⛅', translate('weather_partly_cloudy', 'Parçalı bulutlu')];
        if (code === 3) return ['☁️', translate('weather_cloudy', 'Bulutlu')];
        if ([45, 48].includes(code)) return ['🌫️', translate('weather_fog', 'Sisli')];
        if ([51, 53, 55, 56, 57].includes(code)) return ['🌦️', translate('weather_drizzle', 'Serpiştiriyor')];
        if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return ['🌧️', translate('weather_rain', 'Yağmurlu')];
        if ([71, 73, 75, 77, 85, 86].includes(code)) return ['🌨️', translate('weather_snow', 'Karlı')];
        if ([95, 96, 99].includes(code)) return ['⛈️', translate('weather_storm', 'Fırtınalı')];
        return ['🌡️', translate('weather_fallback', 'Hava durumu')];
    }

    async function getLocationName(latitude, longitude) {
        const coordinates = `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`;
        try {
            const params = new URLSearchParams({ latitude, longitude, localityLanguage: appLocale });
            const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`);
            if (!response.ok) return coordinates;
            const place = await response.json();
            const locality = place.city || place.locality || place.principalSubdivision;
            return [locality, place.principalSubdivision, place.countryName]
                .filter((part, index, parts) => part && parts.indexOf(part) === index)
                .join(', ') || coordinates;
        } catch (e) {
            return coordinates;
        }
    }

    function loadWeather() {
        if (!navigator.geolocation) {
            weatherIcon.textContent = '📍';
            weatherTemperature.textContent = '--°';
            weatherDescription.textContent = translate('weather_location_unsupported', 'Konum desteklenmiyor');
            weatherLocation.textContent = translate('weather_location_unsupported', 'Konum desteklenmiyor');
            return;
        }

        weatherIcon.textContent = '📍';
        weatherTemperature.textContent = '--°';
        weatherDescription.textContent = translate('weather_location_searching', 'Konum aranıyor');
        weatherLocation.textContent = translate('weather_location_waiting', 'Konum alındıktan sonra gösterilecek');
        navigator.geolocation.getCurrentPosition(async ({ coords }) => {
            weatherLocation.textContent = `${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`;
            getLocationName(coords.latitude, coords.longitude).then(name => { weatherLocation.textContent = name; });
            try {
                const params = new URLSearchParams({
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,weather_code',
                    timezone: 'auto'
                });
                const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
                if (!response.ok) throw new Error(`Open-Meteo HTTP ${response.status}`);
                const result = await response.json();
                if (result.error || !result.current || typeof result.current.temperature_2m !== 'number') {
                    throw new Error(translate('weather_failed', 'Hava verisi alınamadı'));
                }
                const current = result.current;
                const [icon, label] = getWeatherLabel(current.weather_code);
                weatherIcon.textContent = icon;
                weatherTemperature.textContent = `${Math.round(current.temperature_2m)}°C`;
                weatherDescription.textContent = label;
                weatherWidget.title = translate('weather_widget_title', 'Hava durumu ayrıntılarını göster');
                weatherDetailIcon.textContent = icon;
                weatherDetailTemperature.textContent = `${Math.round(current.temperature_2m)}°C`;
                weatherDetailSummary.textContent = label;
                weatherFeelsLike.textContent = `${Math.round(current.apparent_temperature)}°C`;
                weatherHumidity.textContent = `${current.relative_humidity_2m}%`;
                weatherWind.textContent = `${Math.round(current.wind_speed_10m)} ${appLocale === 'en' ? 'km/h' : 'km/sa'}`;
                weatherPrecipitation.textContent = `${Number(current.precipitation).toFixed(1)} mm`;
                weatherDetailStatus.textContent = translate('weather_received', 'Hava durumu alındı');
            } catch (e) {
                weatherIcon.textContent = '🌡️';
                weatherDescription.textContent = translate('weather_unavailable', 'Hava durumu alınamadı');
                weatherDetailSummary.textContent = translate('weather_unavailable', 'Hava durumu alınamadı');
                weatherDetailStatus.textContent = translate('weather_failed', 'Hava verisi alınamadı');
            }
        }, (error) => {
            weatherIcon.textContent = '📍';
            const message = error.code === 1
                ? translate('weather_location_permission', 'Konum izni gerekli')
                : translate('weather_location_failed', 'Konum alınamadı');
            weatherDescription.textContent = message;
            weatherLocation.textContent = message;
            weatherDetailSummary.textContent = message;
            weatherDetailStatus.textContent = message;
        }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 900000 });
    }

    function getGridSize() {
        return parseInt(getComputedStyle(mainPinsContainer).getPropertyValue('--grid-size'), 10) || 120;
    }

    function gridPosition(index, preferredCol, preferredRow) {
        const size = getGridSize();
        const columns = Math.max(1, Math.floor(mainPinsContainer.clientWidth / size));
        preferredCol = Math.min(columns - 1, Math.max(0, preferredCol));
        preferredRow = Math.max(0, preferredRow);
        const occupied = new Set();
        pinnedSites.forEach((pin, pinIndex) => {
            if (pinIndex === index || pin.location === 'dock' || !Number.isFinite(pin.x) || !Number.isFinite(pin.y)) return;
            const col = Math.max(0, Math.round((pin.x - 12) / size));
            const row = Math.max(0, Math.round((pin.y - 12) / size));
            occupied.add(`${col},${row}`);
        });

        const preferred = `${preferredCol},${preferredRow}`;
        if (!occupied.has(preferred)) return { x: preferredCol * size + 12, y: preferredRow * size + 12 };

        let closest = null;
        let closestDistance = Infinity;
        for (let row = 0; row <= pinnedSites.length + 1; row++) {
            for (let col = 0; col < columns; col++) {
                if (occupied.has(`${col},${row}`)) continue;
                const distance = Math.abs(col - preferredCol) + Math.abs(row - preferredRow);
                if (distance < closestDistance) {
                    closest = { x: col * size + 12, y: row * size + 12 };
                    closestDistance = distance;
                }
            }
        }
        if (closest) return closest;
        return { x: 12, y: (pinnedSites.length + 1) * size + 12 };
    }

    function initializeGridPositions() {
        if (!mainPinsContainer) return;
        const size = getGridSize();
        const columns = Math.max(1, Math.floor(mainPinsContainer.clientWidth / size));
        const occupied = new Set();
        pinnedSites.forEach((pin, index) => {
            if (pin.location === 'dock') {
                delete pin.x;
                delete pin.y;
                return;
            }
            let col = Number.isFinite(pin.x) ? Math.min(columns - 1, Math.max(0, Math.round((pin.x - 12) / size))) : 0;
            let row = Number.isFinite(pin.y) ? Math.max(0, Math.round((pin.y - 12) / size)) : 0;
            if (occupied.has(`${col},${row}`)) {
                let found = false;
                for (let r = 0; r <= pinnedSites.length + 1 && !found; r++) {
                    for (let c = 0; c < columns; c++) {
                        if (!occupied.has(`${c},${r}`)) { col = c; row = r; found = true; break; }
                    }
                }
            }
            occupied.add(`${col},${row}`);
            pin.x = col * size + 12;
            pin.y = row * size + 12;
        });
    }

    function renderPins() {
        pinsContainer.innerHTML = '';
        pinnedSites.forEach((p, idx) => {
            if (p.location !== 'dock') return;
            const btn = document.createElement('div'); btn.className = 'btn dock-shortcut'; btn.dataset.index = idx;
            const img = document.createElement('img'); img.className = 'pin-icon';
            try { img.src = p.icon || (new URL(p.url).origin + '/favicon.ico'); } catch (e) { img.src = ''; }
            img.onerror = () => img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"><rect width="100%" height="100%" fill="%230b1220"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23fff" font-size="16">' + (p.title ? p.title.charAt(0).toUpperCase() : '?') + '</text></svg>';
            btn.appendChild(img);
            const dockLabel = document.createElement('span');
            dockLabel.className = 'dock-label';
            dockLabel.textContent = p.title || p.url;
            btn.appendChild(dockLabel);
            btn.title = p.title || p.url;
            btn.addEventListener('click', () => { openSite(p.url); });
            btn.addEventListener('contextmenu', (e) => showShortcutMenu(e, idx));
            btn.draggable = true;
            btn.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', idx); e.dataTransfer.effectAllowed = 'move'; btn.style.opacity = '0.4'; });
            btn.addEventListener('dragend', (e) => { btn.style.opacity = ''; });
            btn.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; btn.style.boxShadow = '0 6px 18px rgba(0,0,0,0.4)'; });
            btn.addEventListener('dragleave', (e) => { btn.style.boxShadow = ''; });
            btn.addEventListener('drop', (e) => {
                e.preventDefault(); btn.style.boxShadow = '';
                const from = Number(e.dataTransfer.getData('text/plain'));
                const to = Number(btn.dataset.index);
                if (isNaN(from) || isNaN(to) || from === to) return;
                const item = pinnedSites[from];
                const target = pinnedSites[to];
                if (!item || !target || item.location !== 'dock' || target.location !== 'dock') return;
                pinnedSites.splice(from,1);
                pinnedSites.splice(pinnedSites.indexOf(target),0,item);
                savePins(); renderPins();
            });

            pinsContainer.appendChild(btn);
        });

        if (mainPinsContainer) {
            mainPinsContainer.innerHTML = '';
            pinnedSites.forEach((p, idx) => {
                if (p.location === 'dock') return;
                const tile = document.createElement('div'); tile.className = 'pin-tile'; tile.dataset.index = idx;
                const img = document.createElement('img');
                try { img.src = p.icon || (new URL(p.url).origin + '/favicon.ico'); } catch (e) { img.src = ''; }
                img.onerror = () => img.src = '';
                const label = document.createElement('div'); label.className = 'pin-label'; label.textContent = p.title || p.url;
                tile.appendChild(img); tile.appendChild(label);
                tile._isDragging = false;
                tile._wasDragged = false;
                tile.addEventListener('click', (e) => {
                    if (tile._wasDragged) { tile._wasDragged = false; return; }
                    openSite(p.url);
                });
                tile.addEventListener('contextmenu', (e) => showShortcutMenu(e, idx));

                tile.style.left = p.x + 'px';
                tile.style.top = p.y + 'px';

                mainPinsContainer.appendChild(tile);
                makeTileDraggable(tile, idx);
            });
        }

    if (mainPinsContainer && !mainPinsContainer.dataset.dropHandlerAttached) {
        mainPinsContainer.dataset.dropHandlerAttached = 'true';
        mainPinsContainer.addEventListener('dragover', (e) => { e.preventDefault(); });
        mainPinsContainer.addEventListener('drop', (e) => {
            e.preventDefault();
            const data = e.dataTransfer && e.dataTransfer.getData && e.dataTransfer.getData('text/plain');
            const idx = Number(data);
            if (isNaN(idx) || !pinnedSites[idx]) return;
            const containerRect = mainPinsContainer.getBoundingClientRect();
            const size = getGridSize();
            const col = Math.max(0, Math.floor((e.clientX - containerRect.left) / size));
            const row = Math.max(0, Math.floor((e.clientY - containerRect.top) / size));
            const position = gridPosition(idx, col, row);
            pinnedSites[idx].location = 'desktop';
            pinnedSites[idx].x = position.x;
            pinnedSites[idx].y = position.y;
            savePins(); renderPins();
        });
    }

    }

    function openSite(url) {
        const blockedHosts = [
            'youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'x.com', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com', 't.co',
            'facebook.com', 'www.facebook.com', 'instagram.com', 'www.instagram.com', 'reddit.com', 'www.reddit.com', 'linkedin.com', 'www.linkedin.com'
        ];
        try {
            const parsed = new URL(url);
            if (blockedHosts.includes(parsed.hostname)) {
                window.open(url, '_blank');
                return;
            }
        } catch (e) {
        }

        window.open(url, '_blank');
    }

    function unpinSite(url) { pinnedSites = pinnedSites.filter(p => p.url !== url); savePins(); renderPins(); }

    function showShortcutMenu(e, index) {
        e.preventDefault();
        const pin = pinnedSites[index];
        if (!pin) return;
        contextShortcutIndex = index;
        shortcutMenuTitle.textContent = pin.title || pin.url;
        shortcutMenuUrl.textContent = pin.url;
        shortcutContextMenu.style.display = 'block';
        shortcutContextMenu.setAttribute('aria-hidden', 'false');
        const menuRect = shortcutContextMenu.getBoundingClientRect();
        shortcutContextMenu.style.left = Math.max(8, Math.min(e.clientX, window.innerWidth - menuRect.width - 8)) + 'px';
        shortcutContextMenu.style.top = Math.max(8, Math.min(e.clientY, window.innerHeight - menuRect.height - 8)) + 'px';
    }

    function hideShortcutMenu() {
        shortcutContextMenu.style.display = 'none';
        shortcutContextMenu.setAttribute('aria-hidden', 'true');
        contextShortcutIndex = -1;
    }

    editShortcutNameBtn.addEventListener('click', () => {
        const pin = pinnedSites[contextShortcutIndex];
        if (!pin) return hideShortcutMenu();
        const name = prompt(translate('shortcut_name_prompt', 'Kısayol adı:'), pin.title || '');
        if (name === null) return hideShortcutMenu();
        pin.title = name.trim() || new URL(pin.url).hostname;
        savePins();
        hideShortcutMenu();
        renderPins();
    });

    editShortcutUrlBtn.addEventListener('click', () => {
        const pin = pinnedSites[contextShortcutIndex];
        if (!pin) return hideShortcutMenu();
        const enteredUrl = prompt(translate('shortcut_url_prompt', 'Kısayol URL\'si:'), pin.url);
        if (enteredUrl === null) return hideShortcutMenu();
        const url = normalizeUrl(enteredUrl);
        if (!url) { alert(translate('invalid_url', 'Geçerli bir URL girin')); return; }
        if (pinnedSites.some(item => item !== pin && item.url === url)) { alert(translate('duplicate_url', 'Bu URL zaten kısayol olarak eklenmiş')); return; }
        const oldIcon = pin.icon;
        const oldDefaultIcon = new URL(pin.url).origin + '/favicon.ico';
        pin.url = url;
        if (!oldIcon || oldIcon === oldDefaultIcon) pin.icon = new URL(url).origin + '/favicon.ico';
        savePins();
        hideShortcutMenu();
        renderPins();
    });

    removeShortcutBtn.addEventListener('click', () => {
        const pin = pinnedSites[contextShortcutIndex];
        if (!pin) return hideShortcutMenu();
        const url = pin.url;
        hideShortcutMenu();
        unpinSite(url);
    });

    document.addEventListener('click', (e) => {
        if (!shortcutContextMenu.contains(e.target)) hideShortcutMenu();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideShortcutMenu();
            hideWallpaperContextMenu();
            if (customizeModalBackdrop.getAttribute('aria-hidden') === 'false') closeCustomizeModal();
        }
    });

    function openPinModal(prefillUrl = '') {
        pinUrlInput.value = prefillUrl || '';
        pinTitleInput.value = '';
        stagedCustomIcon = null; pinPreview.textContent = '+'; pinPreview.style.backgroundImage = '';
        pinModalBackdrop.style.display = 'flex'; pinModalBackdrop.setAttribute('aria-hidden','false');
        pinUrlInput.focus();
    }
    function closePinModal() { pinModalBackdrop.style.display = 'none'; pinModalBackdrop.setAttribute('aria-hidden','true'); stagedCustomIcon = null; }

    useCustomImg.addEventListener('click', () => customImgInput.click());
    customImgInput.addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
            stagedCustomIcon = reader.result;
            pinPreview.textContent = '';
            pinPreview.style.backgroundImage = `url('${stagedCustomIcon}')`;
            pinPreview.style.backgroundSize = 'cover';
        };
        reader.readAsDataURL(f);
    });

    savePinBtn.addEventListener('click', () => {
        const norm = normalizeUrl(pinUrlInput.value);
        if (!norm) return alert(translate('invalid_url', 'Geçerli bir URL girin'));
        const title = pinTitleInput.value.trim() || (new URL(norm).hostname);
        const icon = stagedCustomIcon || (new URL(norm)).origin + '/favicon.ico';
        if (pinnedSites.find(p => p.url === norm)) { alert(translate('shortcut_already_added', 'Zaten pinlenmiş')); closePinModal(); return; }
        const newPin = { title, url: norm, icon, location: 'desktop' };
        pinnedSites.push(newPin);
        if (mainPinsContainer) {
            const position = gridPosition(pinnedSites.length - 1, 0, 0);
            newPin.x = position.x;
            newPin.y = position.y;
        }
        savePins(); renderPins(); closePinModal();
    });
    cancelPinBtn.addEventListener('click', () => { closePinModal(); });
    pinModalBackdrop.addEventListener('click', (e) => { if (e.target === pinModalBackdrop) closePinModal(); });

    try {
        pinToggle.addEventListener('click', (e) => { e.stopPropagation(); openPinModal(''); });
    } catch (err) {
    }

    document.addEventListener('click', (e) => {
        const p = e.target.closest && e.target.closest('#pinToggle');
        if (p) { e.stopPropagation(); openPinModal(''); }
    });

    function closeCustomizeModal() {
        customizeModalBackdrop.style.display = 'none';
        customizeModalBackdrop.setAttribute('aria-hidden', 'true');
        customizeToggle.setAttribute('aria-expanded', 'false');
        customizeToggle.focus();
    }

    customizeToggle.addEventListener('click', () => {
        customizeModalBackdrop.style.display = 'flex';
        customizeModalBackdrop.setAttribute('aria-hidden', 'false');
        customizeToggle.setAttribute('aria-expanded', 'true');
        closeCustomizeBtn.focus();
    });
    closeCustomizeBtn.addEventListener('click', closeCustomizeModal);
    customizeModalBackdrop.addEventListener('click', event => {
        if (event.target === customizeModalBackdrop) closeCustomizeModal();
    });
    themeButtons.forEach(button => button.addEventListener('click', () => applyTheme(button.dataset.themeChoice)));
    function hideWallpaperContextMenu() {
        wallpaperContextMenu.style.display = 'none';
        wallpaperContextMenu.setAttribute('aria-hidden', 'true');
    }

    chooseWallpaperBtn.addEventListener('click', () => {
        hideWallpaperContextMenu();
        wallpaperInput.click();
    });
    defaultWallpaperTile.addEventListener('click', () => {
        selectWallpaper('default').catch(() => alert(translate('wallpaper_select_failed', 'Duvar kâğıdı seçilemedi.')));
    });
    wallpaperGallery.addEventListener('click', event => {
        const tile = event.target.closest('.wallpaper-user-tile');
        if (tile) selectWallpaper(tile.dataset.wallpaperId).catch(() => alert(translate('wallpaper_select_failed', 'Duvar kâğıdı seçilemedi.')));
    });
    wallpaperGallery.addEventListener('contextmenu', event => {
        const tile = event.target.closest('.wallpaper-user-tile');
        if (!tile) return;
        event.preventDefault();
        wallpaperToDeleteId = tile.dataset.wallpaperId;
        wallpaperContextMenu.style.display = 'block';
        wallpaperContextMenu.setAttribute('aria-hidden', 'false');
        const left = Math.min(event.clientX, window.innerWidth - wallpaperContextMenu.offsetWidth);
        const top = Math.min(event.clientY, window.innerHeight - wallpaperContextMenu.offsetHeight);
        wallpaperContextMenu.style.left = `${Math.max(0, left)}px`;
        wallpaperContextMenu.style.top = `${Math.max(0, top)}px`;
    });
    document.addEventListener('click', event => {
        if (!wallpaperContextMenu.contains(event.target)) hideWallpaperContextMenu();
    });
    wallpaperInput.addEventListener('change', async () => {
        const file = wallpaperInput.files[0];
        if (!file) return;
        const validType = ['image/png', 'image/jpeg'].includes(file.type);
        const validExtension = /\.(png|jpe?g)$/i.test(file.name);
        if (!validType && !validExtension) {
            alert(translate('wallpaper_file_type_error', 'Lütfen PNG veya JPG biçiminde bir görsel seçin.'));
            wallpaperInput.value = '';
            return;
        }
        try {
            await saveWallpaper(file);
            wallpaperInput.value = '';
        } catch (error) {
            alert(translate('wallpaper_save_failed', 'Duvar kâğıdı kaydedilemedi.'));
        }
    });
    deleteWallpaperBtn.addEventListener('click', async () => {
        hideWallpaperContextMenu();
        const wallpaperId = wallpaperToDeleteId;
        wallpaperToDeleteId = null;
        if (!wallpaperId) return;
        try {
            await removeWallpaperFromGallery(wallpaperId);
        } catch (error) {
            alert(translate('wallpaper_delete_failed', 'Duvar kâğıdı kaldırılamadı.'));
        }
    });

    weatherWidget.addEventListener('click', () => {
        weatherDetails.hidden = false;
        weatherWidget.setAttribute('aria-expanded', 'true');
        loadWeather();
    });
    refreshWeatherBtn.addEventListener('click', loadWeather);
    closeWeatherDetailsBtn.addEventListener('click', () => {
        weatherDetails.hidden = true;
        weatherWidget.setAttribute('aria-expanded', 'false');
    });

    function makeTileDraggable(tile, idx) {
        let startX, startY, origX, origY, pointerId;
        const container = mainPinsContainer;
        if (!container) return;

        function onPointerDown(e) {
            e.preventDefault();
            pointerId = e.pointerId;
            tile.setPointerCapture(pointerId);
            const containerRect = container.getBoundingClientRect();
            const tileRect = tile.getBoundingClientRect();

    
            if (getComputedStyle(tile).position !== 'absolute') {
                tile.style.position = 'absolute';
                tile.style.left = (tileRect.left - containerRect.left) + 'px';
                tile.style.top = (tileRect.top - containerRect.top) + 'px';
            }

            startX = e.clientX; startY = e.clientY;
            origX = parseFloat(tile.style.left || 0); origY = parseFloat(tile.style.top || 0);
            tile.style.cursor = 'grabbing';

            function onPointerMove(ev) {
                const dx = ev.clientX - startX; const dy = ev.clientY - startY;
                if (Math.hypot(dx, dy) > 5) tile._isDragging = true;
                tile.style.left = (origX + dx) + 'px';
                tile.style.top = (origY + dy) + 'px';
            }

            function onPointerUp(ev) {
                try { tile.releasePointerCapture(pointerId); } catch (err) {}
                document.removeEventListener('pointermove', onPointerMove);
                document.removeEventListener('pointerup', onPointerUp);
                tile.style.cursor = 'grab';
                const left = parseFloat(tile.style.left || 0);
                const top = parseFloat(tile.style.top || 0);
                if (!isNaN(idx) && pinnedSites[idx]) {
                    const gridSize = getGridSize();
                    const containerRect = container.getBoundingClientRect();
                    const col = Math.max(0, Math.round((left - 12) / gridSize));
                    const row = Math.max(0, Math.round((top - 12) / gridSize));
                    const dock = document.querySelector('.taskbar');
                    if (dock) {
                        const dockRect = dock.getBoundingClientRect();
                        if (ev.clientY >= dockRect.top && ev.clientY <= dockRect.bottom && ev.clientX >= dockRect.left && ev.clientX <= dockRect.right) {
                            pinnedSites[idx].location = 'dock';
                            delete pinnedSites[idx].x; delete pinnedSites[idx].y;
                            savePins(); renderPins();
                            tile._wasDragged = !!tile._isDragging;
                            tile._isDragging = false;
                            setTimeout(() => { tile._wasDragged = false; }, 100);
                            return;
                        }
                    }
                    const position = gridPosition(idx, col, row);
                    pinnedSites[idx].x = position.x;
                    pinnedSites[idx].y = position.y;
                    savePins();
                    tile.style.left = pinnedSites[idx].x + 'px';
                    tile.style.top = pinnedSites[idx].y + 'px';
                    tile._wasDragged = !!tile._isDragging;
                    tile._isDragging = false;
                    setTimeout(() => { tile._wasDragged = false; }, 100);
                }
            }

            document.addEventListener('pointermove', onPointerMove);
            document.addEventListener('pointerup', onPointerUp);
        }

        tile.addEventListener('pointerdown', onPointerDown);
    }

    startBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAttemptFailed = false;
        powerConfirmMessage.textContent = translate('power_message_try', 'tarayıcıyı kapat');
        confirmPowerBtn.textContent = translate('action_close', 'Kapat');
        powerConfirmBackdrop.style.display = 'flex';
        powerConfirmBackdrop.setAttribute('aria-hidden', 'false');
    });
    cancelPowerBtn.addEventListener('click', () => {
        powerConfirmBackdrop.style.display = 'none';
        powerConfirmBackdrop.setAttribute('aria-hidden', 'true');
    });
    confirmPowerBtn.addEventListener('click', () => {
        if (closeAttemptFailed) {
            powerConfirmBackdrop.style.display = 'none';
            powerConfirmBackdrop.setAttribute('aria-hidden', 'true');
            return;
        }
        powerConfirmMessage.textContent = translate('power_closing', 'Tarayıcı kapatılıyor…');
        try { window.close(); } catch (e) {}
        setTimeout(() => {
            if (!window.closed) {
                closeAttemptFailed = true;
                powerConfirmMessage.textContent = translate('power_close_blocked', 'Tarayıcı bu sekmeyi otomatik kapatmaya izin vermedi.');
                confirmPowerBtn.textContent = translate('power_done', 'Tamam');
            }
        }, 300);
    });
    powerConfirmBackdrop.addEventListener('click', (e) => {
        if (e.target === powerConfirmBackdrop) {
            powerConfirmBackdrop.style.display = 'none';
            powerConfirmBackdrop.setAttribute('aria-hidden', 'true');
        }
    });
    loadPins(); initializeGridPositions(); savePins(); renderPins(); loadWeather();

    try {
        if (typeof browser !== 'undefined' && browser.search && browser.search.get) {
            browser.search.get().then(engine => {
                if (engine && engine.name) {
                    const name = engine.name.toLowerCase();
                    if (name.includes('duck')) setEngine('ddg');
                    else if (name.includes('bing')) setEngine('bing');
                    else if (name.includes('google')) setEngine('google');
                }
            }).catch(() => {});
        }
    } catch (e) {}
});
