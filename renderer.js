function readJsonStorage(key, fallback) {
    try {
        const rawValue = localStorage.getItem(key);
        if (rawValue === null) return fallback;

        const parsedValue = JSON.parse(rawValue);
        if (parsedValue === null) return fallback;

        if (Array.isArray(fallback)) {
            if (!Array.isArray(parsedValue)) return fallback;
            return parsedValue.filter(item => item && typeof item === 'object' && !Array.isArray(item));
        }

        return parsedValue;
    } catch (error) {
        console.warn(`CodeSnip could not read "${key}" from local storage:`, error);
        return fallback;
    }
}

window.readJsonStorage = readJsonStorage;

if (window.codeSnipAPI?.platform === 'darwin') {
    document.documentElement.classList.add('platform-macos');
}

function copyTextFallback(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        return document.execCommand('copy');
    } catch (error) {
        console.warn('CodeSnip could not copy text with the legacy clipboard API:', error);
        return false;
    } finally {
        textarea.remove();
    }
}

let currentCategory = 'all';
let currentLang = 'tr';

const spanishTranslations = {
        "All Snippets": "Todos los fragmentos",
        "Favorites": "Favoritos",
        "Add Category": "Añadir categoría",
        "Settings": "Ajustes",
        "Reload Application": "Recargar aplicación",
        "Instantly reloads the application.": "Recarga la aplicación al instante.",
        "Appearance Design": "Diseño de apariencia",
        "Interface Theme": "Tema de interfaz",
        "Changes the color palette of the app.": "Cambia la paleta de colores de la aplicación.",
        "Dark Theme": "Tema oscuro",
        "Light Theme": "Tema claro",
        "Liquid Glass Effect": "Efecto Liquid Glass",
        "Controls frosted glass and transparency effects.": "Controla los efectos de cristal esmerilado y transparencia.",
        "Glass Blur": "Desenfoque del cristal",
        "Adjusts the background blur level.": "Ajusta el nivel de desenfoque del fondo.",
        "Glass Opacity": "Opacidad del cristal",
        "Determines the opacity of the glass layer.": "Determina la opacidad de la capa de cristal.",
        "Theme Accent Color": "Color de acento",
        "Changes the color of buttons and active elements.": "Cambia el color de los botones y elementos activos.",
        "Background Type": "Tipo de fondo",
        "Determines if the background is a color or an image.": "Determina si el fondo es un color o una imagen.",
        "Solid Color": "Color sólido",
        "Custom Image (URL / Path)": "Imagen personalizada (URL / ruta)",
        "Background Color": "Color de fondo",
        "Sets the main background color of the app.": "Establece el color de fondo principal de la aplicación.",
        "Background Image": "Imagen de fondo",
        "Enter image link (URL) or local file path.": "Introduce un enlace de imagen (URL) o una ruta local.",
        "Font Size (Codes)": "Tamaño de fuente (código)",
        "Adjusts text size of code blocks.": "Ajusta el tamaño del texto de los bloques de código.",
        "Small (12px)": "Pequeño (12px)",
        "Normal (14px)": "Normal (14px)",
        "Large (16px)": "Grande (16px)",
        "Smart Features": "Funciones inteligentes",
        "Application Language": "Idioma de la aplicación",
        "Changes the display language.": "Cambia el idioma de visualización.",
        "Save": "Guardar",
        "Cancel": "Cancelar",
        "Update": "Actualizar",
        "Create New Snippet Card": "Crear nueva tarjeta de fragmento",
        "Add New Code": "Añadir código",
        "Search code or prompt...": "Buscar código o prompt...",
        "Copied!": "¡Copiado!",
        "Copy": "Copiar",
        "Delete": "Eliminar",
        "Edit": "Editar",
        "Share": "Compartir",
        "Quick Add:": "Añadir rápido:",
        "No matching code found.": "No se encontraron coincidencias.",
        "Successfully added to": "Añadido correctamente a",
        "Invalid import code!": "¡Código de importación no válido!",
        "Data successfully restored! App will reload.": "¡Datos restaurados correctamente! La aplicación se recargará.",
};

function t(tr, en) {
    if (currentLang === 'es') return spanishTranslations[en] || tr;
    return currentLang === 'tr' ? tr : en;
}

const defaultInitialSnips = [
    { id: 'snip-1', title: 'HTML Koyu Mod Temeli', category: 'web', code: '<!DOCTYPE html>\n<html>\n<body style="background:#1e1e1e; color:#fff;">\n   <h1>Hello, World!</h1>\n</body>\n</html>', isFavorite: false },
    { id: 'snip-2', title: 'CSS Flexbox Ortalaması', category: 'web', code: '.ortala {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n}', isFavorite: false },
    { id: 'snip-3', title: 'CSS Cam Efekti (Liquid Glass)', category: 'web', code: '.liquid_glass {\n    background: rgba(255, 255, 255, 0.05);\n    backdrop-filter: blur(10px);\n    border-radius: 12px;\n    border: 1px solid rgba(255, 255, 255, 0.1);\n}', isFavorite: false },
    { id: 'snip-4', title: 'AI Kod Düzenleyici Promptu', category: 'ai', code: '"Sen uzman bir yazılımcısın. Sana vereceğim kod bloklarındaki hataları bul, optimize et ve en temiz haliyle bana sadece kod olarak ver."', isFavorite: false },
    { id: 'snip-5', title: 'Karakter Simülasyon Promptu', category: 'ai', code: '"Seninle bir rol yapacağız. Sen tamamen bir işletim sistemi (örneğin bilge bir Linux Terminali) gibi davranacaksın."', isFavorite: false },
    { id: 'snip-6', title: 'Otomatik Eritici Malzemeleri', category: 'minecraft', code: '- 2x Sandık (Chest)\n- 2x Huni (Hopper)\n- 1x Fırın (Furnace)', isFavorite: false },
    { id: 'snip-7', title: 'Köylü Zombiyi İyileştirme', category: 'minecraft', code: '1. Zombi köylüye "Halsizlik İksiri" fırlat.\n2. "Büyülü Altın Elma" ile sağ tıkla.', isFavorite: false },
    { id: 'snip-8', title: 'Hızlı Sistem Özeti (Fastfetch)', category: 'unix', code: 'sudo apt install fastfetch && fastfetch', isFavorite: false },
    { id: 'snip-9', title: 'Paket Güncelleme Komutu', category: 'unix', code: 'sudo apt update && sudo apt upgrade', isFavorite: false },
    { id: 'snip-10', title: 'Windows Terminal List Comprehension', category: 'windows_terminal', code: 'numbers = [1, 2, 3, 4, 5]\nsquares = [x**2 for x in numbers]\nprint(squares)', isFavorite: false }
];

// Tek bir merkezi DOMContentLoaded yönetimi
document.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem('all_snippets_data')) {
        localStorage.setItem('all_snippets_data', JSON.stringify(defaultInitialSnips));
    }

    if (!localStorage.getItem('codesnip_categories')) {
        const defaultCategories = [
            { id: 'web', name: { tr: 'HTML / CSS', en: 'HTML / CSS' }, icon: 'bi-globe' },
            { id: 'ai', name: { tr: 'AI Promptları', en: 'AI Prompts' }, icon: 'bi-robot' },
            { id: 'minecraft', name: { tr: 'Minecraft', en: 'Minecraft' }, icon: 'bi-box' },
            { id: 'unix', name: { tr: 'Unix', en: 'Unix' }, icon: 'bi-terminal' },
            { id: 'windows_terminal', name: { tr: 'Windows Terminal', en: 'Windows Terminal' }, icon: 'bi-pc-display' }
        ];
        localStorage.setItem('codesnip_categories', JSON.stringify(defaultCategories));
    }

    loadSettings();
    renderCategories();
    renderSnips();
    loadNotes();

    // Pencere Kontrolleri
    const minBtn = document.getElementById('min-btn');
    const maxBtn = document.getElementById('max-btn');
    const closeBtn = document.getElementById('close-btn');

    if (minBtn) minBtn.addEventListener('click', () => window.codeSnipAPI.minimize());
    if (maxBtn) maxBtn.addEventListener('click', () => window.codeSnipAPI.maximize());
    if (closeBtn) closeBtn.addEventListener('click', () => window.codeSnipAPI.close());

    const allCodesBtn = document.getElementById('nav-all');
    if (allCodesBtn) allCodesBtn.classList.add('active');

    // ⚡ IPC Dinleyici Bellek Temizliği (Global Spotlight)
    window.codeSnipAPI.onGlobalSpotlight(() => {
        const spotlightOverlay = document.getElementById('spotlight-overlay');
        const spotlightInput = document.getElementById('spotlight-input');
        if (spotlightOverlay && spotlightInput) {
            spotlightOverlay.classList.remove('spotlight-hidden');
            spotlightInput.value = '';
            spotlightInput.focus();
        }
    });

    // ⚡ Slider Dinleyicileri (Tek seferlik ve bellek dostu yükleme)
    document.querySelectorAll('input[type="range"]').forEach(slider => {
        const update = () => {
            const percent = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
            slider.style.setProperty('--slider-progress', percent + '%');
        };
        update();
        slider.addEventListener('input', update);
    });

    const blurSlider = document.getElementById("setting-glass-blur");
    const blurValue = document.getElementById("blur-value");
    if (blurSlider && blurValue) {
        blurSlider.addEventListener("input", () => {
            blurValue.textContent = blurSlider.value;
        });
    }
});

function renderSnips() {
    const allSnips = readJsonStorage('all_snippets_data', []);
    const container = document.getElementById('snip-list-container');
    if (!container) return;
    container.replaceChildren();

    const settingGlass = document.getElementById('setting-glass');
    const settingFontSize = document.getElementById('setting-font-size');
    const settingWrap = document.getElementById('setting-wrap');
    const glassEnabled = settingGlass ? settingGlass.checked : true;
    const fontSize = settingFontSize ? settingFontSize.value : '14px';
    const wrapEnabled = settingWrap ? settingWrap.checked : false;
    const fragment = document.createDocumentFragment();

    allSnips.forEach(snip => {
        if (typeof snip.id !== 'string' || typeof snip.title !== 'string' ||
            typeof snip.category !== 'string' || typeof snip.code !== 'string') return;
        if (currentCategory === 'favorites' && !snip.isFavorite) return;
        if (currentCategory !== 'all' && currentCategory !== 'favorites' && snip.category !== currentCategory) return;

        const card = document.createElement('article');
        card.className = `snip-card ${glassEnabled ? 'liquid_glass' : 'no-glass'} fade-in`;
        card.dataset.category = snip.category;

        const header = document.createElement('div');
        header.className = 'snip-header';
        const heading = document.createElement('h3');
        heading.textContent = snip.title;
        const actions = document.createElement('div');
        actions.className = 'card-actions';

        const addButton = (className, label, action, title = label) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = className;
            button.textContent = label;
            button.title = title;
            button.addEventListener('click', action);
            actions.appendChild(button);
        };

        addButton(`fav-btn ${snip.isFavorite ? 'fav-active' : ''}`, snip.isFavorite ? '★' : '☆',
            () => window.toggleFavorite(snip.id), 'Favori');
        addButton('share-btn', t('Paylaş', 'Share'),
            () => window.kartiKopruyeDonustur(snip.id));
        addButton('edit-btn', t('Düzenle', 'Edit'),
            () => window.editCard(snip.id));
        addButton('copy-btn', t('Kopyala', 'Copy'),
            event => window.copyCode(snip.id, event));
        addButton('delete-btn', t('Sil', 'Delete'),
            () => window.deleteSnip(snip.id));

        header.append(heading, actions);

        let langClass = 'language-none';
        if (snip.category === 'web') {
            langClass = snip.code.trim().startsWith('<') ? 'language-html' : 'language-css';
        } else if (snip.category === 'unix' || snip.category === 'windows_terminal') {
            langClass = 'language-bash';
        } else if (snip.category === 'ai') {
            langClass = 'language-javascript';
        }

        const pre = document.createElement('pre');
        pre.style.whiteSpace = wrapEnabled ? 'pre-wrap' : 'pre';
        pre.className = langClass;
        const code = document.createElement('code');
        code.id = snip.id;
        code.style.fontSize = fontSize;
        code.className = langClass;
        code.textContent = snip.code;
        pre.appendChild(code);

        const stats = document.createElement('div');
        stats.className = 'code-stats';
        stats.style.cssText = 'text-align:right;font-size:11px;color:#888;margin-top:5px;font-family:monospace;';
        const lineCount = snip.code.split('\n').length;
        const charCount = snip.code.length;
        const linesTxt = currentLang === 'tr' ? 'satır' : currentLang === 'es' ? 'líneas' : 'lines';
        const charsTxt = currentLang === 'tr' ? 'karakter' : currentLang === 'es' ? 'caracteres' : 'characters';
        stats.textContent = `${lineCount} ${linesTxt} • ${charCount} ${charsTxt}`;

        card.append(header, pre, stats);
        fragment.appendChild(card);
    });

    container.appendChild(fragment);
    updateBadges(allSnips);

    if (typeof Prism !== 'undefined') {
        Prism.highlightAllUnder(container);
    }
}
function renderCategories() {
    const categories = readJsonStorage('codesnip_categories', []);
    const container = document.getElementById('dynamic-categories');
    const selectCategory = document.getElementById('new-category');
    if (!container || !selectCategory) return;

    container.replaceChildren();
    selectCategory.replaceChildren();
    const fragment = document.createDocumentFragment();

    categories.forEach(cat => {
        if (typeof cat.id !== 'string' || !cat.id || typeof cat.name !== 'object' || !cat.name) return;
        const catName = String(cat.name[currentLang] || cat.name.tr || cat.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `nav-item ${currentCategory === cat.id ? 'active' : ''}`;
        btn.id = `nav-${cat.id}`;
        btn.addEventListener('click', function () { filterCategory(cat.id, this); });

        const labelGroup = document.createElement('span');
        const icon = document.createElement('i');
        icon.className = `bi ${typeof cat.icon === 'string' ? cat.icon : 'bi-folder'}`;
        const label = document.createElement('span');
        label.textContent = catName;
        labelGroup.append(icon, document.createTextNode(' '), label);

        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.id = `badge-${cat.id}`;
        badge.textContent = '0';
        btn.append(labelGroup, badge);

        const deleteBtn = document.createElement('i');
        deleteBtn.className = 'bi bi-trash';
        deleteBtn.style.marginLeft = 'auto';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.style.paddingLeft = '10px';
        deleteBtn.addEventListener('click', event => deleteCategory(event, cat.id));
        btn.appendChild(deleteBtn);
        fragment.appendChild(btn);

        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = catName;
        selectCategory.appendChild(option);
    });

    container.appendChild(fragment);
    updateBadges(readJsonStorage('all_snippets_data', []));
}
function kartiKopruyeDonustur(id) {
    const allSnips = readJsonStorage('all_snippets_data', []);
    const snip = allSnips.find(s => s.id === id);

    if (!snip) return;

    const kartVerisi = { title: snip.title, code: snip.code, category: snip.category };

    try {
        const jsonMetni = JSON.stringify(kartVerisi);
        const sifreliKopru = btoa(Array.from(new TextEncoder().encode(jsonMetni), byte => String.fromCharCode(byte)).join(''));
        const tamPaylasimMetni = `import:${sifreliKopru}`;

        const successMessage = currentLang === 'tr'
            ? "Kod paylaşım köprüsü panoya kopyalandı! Arkadaşına gönderebilirsin."
            : currentLang === 'es'
                ? "¡El código para compartir se copió al portapapeles!"
                : "Code share bridge copied to clipboard!";
        const copy = navigator.clipboard && navigator.clipboard.writeText
            ? navigator.clipboard.writeText(tamPaylasimMetni).then(() => true).catch(() => copyTextFallback(tamPaylasimMetni))
            : Promise.resolve(copyTextFallback(tamPaylasimMetni));
        copy.then(success => alert(success
            ? successMessage
            : currentLang === 'tr' ? 'Paylaşım kodu panoya kopyalanamadı.'
                : currentLang === 'es' ? 'No se pudo copiar el código para compartir.'
                    : 'Could not copy the share code.'));
    } catch (err) {
        console.error("Paylaşım kodu oluşturulamadı:", err);
    }
}

function hariciKartEkle(title, code, category) {
    let allSnips = readJsonStorage('all_snippets_data', []);
    if (allSnips.length >= 10000) {
        alert(currentLang === 'tr' ? 'En fazla 10.000 kod parçacığı eklenebilir.' : 'You can save up to 10,000 snippets.');
        return false;
    }
    const newId = `snip-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    allSnips.push({ id: newId, title, category, code, isFavorite: false });
    localStorage.setItem('all_snippets_data', JSON.stringify(allSnips));
    renderSnips();
    return true;
}

window.toggleFavorite = function (id) {
    let allSnips = readJsonStorage('all_snippets_data', []);
    const snip = allSnips.find(s => s.id === id);
    if (snip) {
        snip.isFavorite = !snip.isFavorite;
        localStorage.setItem('all_snippets_data', JSON.stringify(allSnips));
        renderSnips();
    }
};

window.deleteSnip = function (id) {
    const confirmMsg = currentLang === 'tr' ? 'Bu kod kartını silmek istediğinize emin misiniz?' : 'Are you sure you want to delete this snippet?';
    if (confirm(confirmMsg)) {
        let allSnips = readJsonStorage('all_snippets_data', []);
        allSnips = allSnips.filter(snip => snip.id !== id);
        localStorage.setItem('all_snippets_data', JSON.stringify(allSnips));
        renderSnips();
    }
};

window.editCard = function (cardId) {
    const allSnips = readJsonStorage('all_snippets_data', []);
    const snip = allSnips.find(s => s.id === cardId);

    if (snip) {
        document.getElementById('edit-snip-id').value = snip.id;
        document.getElementById('new-title').value = snip.title;
        document.getElementById('new-category').value = snip.category;
        document.getElementById('new-code').value = snip.code;

        document.getElementById('panel-form-title').innerText = currentLang === 'tr' ? 'Kod Kartını Düzenle' : 'Edit Snippet Card';
        document.getElementById('form-save-btn').innerText = currentLang === 'tr' ? 'Güncelle' : 'Update';

        document.getElementById('add-form-panel').style.display = 'block';
        document.getElementById('new-title').focus();
    }
};

window.saveSnipAction = function () {
    const editId = document.getElementById('edit-snip-id').value;
    const title = document.getElementById('new-title').value.trim();
    const category = document.getElementById('new-category').value;
    const code = document.getElementById('new-code').value;

    if (!title || !code.trim()) return;

    let allSnips = readJsonStorage('all_snippets_data', []);

    if (editId) {
        allSnips = allSnips.map(snip => snip.id === editId ? { ...snip, title, category, code } : snip);
    } else {
        if (allSnips.length >= 10000) {
            alert(currentLang === 'tr' ? 'En fazla 10.000 kod parçacığı eklenebilir.' : 'You can save up to 10,000 snippets.');
            return;
        }
        const newId = `snip-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        allSnips.push({ id: newId, title, category, code, isFavorite: false });
    }

    localStorage.setItem('all_snippets_data', JSON.stringify(allSnips));
    closeFormPanel();
    renderSnips();
};

window.toggleAddForm = function () {
    document.getElementById('edit-snip-id').value = '';
    document.getElementById('new-title').value = '';
    document.getElementById('new-code').value = '';
    document.getElementById('panel-form-title').innerText = currentLang === 'tr' ? 'Yeni Kod Kartı Oluştur' : 'Create New Snippet Card';
    document.getElementById('form-save-btn').innerText = currentLang === 'tr' ? 'Kaydet' : 'Save';

    const panel = document.getElementById('add-form-panel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
};

window.closeFormPanel = function () {
    document.getElementById('add-form-panel').style.display = 'none';
};

window.toggleSettingsModal = function () {
    const modal = document.getElementById('settings-modal');
    if (!modal) return;
    modal.style.display = modal.style.display === 'none' ? 'flex' : 'none';
};

window.reloadApp = function () {
    window.location.reload();
};

function applySettings() {
    const settingTheme = document.getElementById('setting-theme');
    const settingGlass = document.getElementById('setting-glass');
    const settingFontSize = document.getElementById('setting-font-size');
    const settingLang = document.getElementById('setting-lang');
    const settingToast = document.getElementById('setting-toast');
    const settingWrap = document.getElementById('setting-wrap');

    const settingGlassBlur = document.getElementById('setting-glass-blur');
    const settingGlassOpacity = document.getElementById('setting-glass-opacity');
    const settingThemeColor = document.getElementById('setting-theme-color');
    const settingBgType = document.getElementById('setting-bg-type');
    const settingBgColor = document.getElementById('setting-bg-color');
    const settingBgImage = document.getElementById('setting-bg-image');

    const theme = settingTheme ? settingTheme.value : 'dark';
    const glass = settingGlass ? settingGlass.checked : true;
    const fontSize = settingFontSize ? settingFontSize.value : '14px';
    const lang = settingLang ? settingLang.value : 'tr';
    const toastEnabled = settingToast ? settingToast.checked : true;
    const wrapEnabled = settingWrap ? settingWrap.checked : false;

    const glassBlur = settingGlassBlur ? settingGlassBlur.value : '16';
    const glassOpacity = settingGlassOpacity ? settingGlassOpacity.value : '16';
    const themeColor = settingThemeColor ? settingThemeColor.value : '#256ccd';
    const bgType = settingBgType ? settingBgType.value : 'color';
    const bgColor = settingBgColor ? settingBgColor.value : '#070b11';
    const bgImage = settingBgImage ? settingBgImage.value.trim() : '';

    document.body.classList.toggle('dark-theme', theme === 'dark');
    document.body.classList.toggle('light-theme', theme === 'light');
    const root = document.documentElement;
    root.style.setProperty('--theme-color', themeColor);
    root.style.setProperty('--glow-color', `${themeColor}33`);

    const bgColorContainer = document.getElementById('bg-color-container');
    const bgImageContainer = document.getElementById('bg-image-container');

    if (bgType === 'image') {
        if (bgColorContainer) bgColorContainer.style.display = 'none';
        if (bgImageContainer) bgImageContainer.style.display = 'flex';

        if (bgImage.trim() !== '') {
            document.body.style.backgroundImage = `url('${bgImage}')`;
            document.body.style.backgroundSize = 'cover';
            document.body.style.backgroundPosition = 'center';
            document.body.style.backgroundAttachment = 'fixed';
        } else {
            document.body.style.backgroundImage = 'none';
            document.body.style.backgroundColor = theme === 'dark' ? '#070b11' : '#e0f2e9';
        }
    } else {
        if (bgColorContainer) bgColorContainer.style.display = 'flex';
        if (bgImageContainer) bgImageContainer.style.display = 'none';

        document.body.style.backgroundImage = 'none';
        document.body.style.backgroundColor = bgColor;
    }

    const sidebar = document.querySelector('.sidebar');
    const addPanel = document.getElementById('add-form-panel');
    const modalContent = document.querySelector('#settings-modal .modal-content');

    if (sidebar) sidebar.classList.toggle('liquid_glass', glass);
    if (addPanel) addPanel.classList.toggle('liquid_glass', glass);
    if (modalContent) modalContent.classList.toggle('liquid_glass', glass);

    if (glass) {
        document.body.classList.add('liquid-glass');
        root.style.setProperty('--glass-blur', `${glassBlur}px`);
        root.style.setProperty('--glass-opacity', (glassOpacity / 100));
    } else {
        document.body.classList.remove('liquid-glass');
        root.style.setProperty('--glass-blur', '0px');
        root.style.setProperty('--glass-opacity', '0');
    }

    currentLang = lang;
    document.querySelectorAll('.lang-txt').forEach(el => {
        el.innerText = lang === 'es' ? (spanishTranslations[el.getAttribute('data-en')] || el.innerText) : (el.getAttribute(`data-${lang}`) || el.innerText);
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = lang === 'tr' ? 'Kod veya prompt ara...' : lang === 'es' ? 'Buscar código o prompt...' : 'Search code or prompt...';

    localStorage.setItem('app_settings', JSON.stringify({
        theme, glass, fontSize, lang, toastEnabled, wrapEnabled,
        glassBlur, glassOpacity, themeColor, bgType, bgColor,
        bgImage: bgImage.startsWith('data:image/') && localStorage.getItem('codesnip_custom_background') === bgImage ? '' : bgImage
    }));

    renderSnips();

    const bValEl = document.getElementById("blur-value");
    const oValEl = document.getElementById("opacity-value");
    if (bValEl) bValEl.textContent = glassBlur;
    if (oValEl) oValEl.textContent = glassOpacity;
}

function loadSettings() {
    const defaultBackgroundImage = '';
    let saved = readJsonStorage('app_settings', null);

    if (!saved) {
        saved = {
            theme: 'dark', glass: true, fontSize: '14px', lang: 'tr',
            toastEnabled: true, wrapEnabled: false, glassBlur: '16',
            glassOpacity: '16', themeColor: '#256ccd', bgType: 'color',
            bgColor: '#070b11', bgImage: ''
        };
        localStorage.setItem('app_settings', JSON.stringify(saved));
    }

    if (saved.theme && document.getElementById('setting-theme')) document.getElementById('setting-theme').value = saved.theme;
    if (saved.glass !== undefined && document.getElementById('setting-glass')) document.getElementById('setting-glass').checked = saved.glass;
    if (saved.fontSize && document.getElementById('setting-font-size')) document.getElementById('setting-font-size').value = saved.fontSize;
    if (saved.lang && document.getElementById('setting-lang')) document.getElementById('setting-lang').value = saved.lang;
    if (saved.toastEnabled !== undefined && document.getElementById('setting-toast')) document.getElementById('setting-toast').checked = saved.toastEnabled;
    if (saved.wrapEnabled !== undefined && document.getElementById('setting-wrap')) document.getElementById('setting-wrap').checked = saved.wrapEnabled;

    if (saved.glassBlur !== undefined && document.getElementById('setting-glass-blur')) document.getElementById('setting-glass-blur').value = saved.glassBlur;
    if (saved.glassOpacity !== undefined && document.getElementById('setting-glass-opacity')) document.getElementById('setting-glass-opacity').value = saved.glassOpacity;
    if (saved.themeColor && document.getElementById('setting-theme-color')) document.getElementById('setting-theme-color').value = saved.themeColor;

    if (saved.bgType && document.getElementById('setting-bg-type')) document.getElementById('setting-bg-type').value = saved.bgType;
    if (saved.bgColor && document.getElementById('setting-bg-color')) document.getElementById('setting-bg-color').value = saved.bgColor;
    if (document.getElementById('setting-bg-image')) {
        let customBackground = localStorage.getItem('codesnip_custom_background');
        if (!customBackground && typeof saved.bgImage === 'string' && saved.bgImage.startsWith('data:image/')) {
            try {
                localStorage.setItem('app_settings', JSON.stringify({ ...saved, bgImage: '' }));
                localStorage.setItem('codesnip_custom_background', saved.bgImage);
                customBackground = saved.bgImage;
            } catch (error) {
                localStorage.setItem('app_settings', JSON.stringify(saved));
                console.warn('CodeSnip could not migrate its saved background image:', error);
            }
        }
        document.getElementById('setting-bg-image').value = customBackground || saved.bgImage || defaultBackgroundImage;
    }

    applySettings();
}

window.copyCode = async function (id, event) {
    const codeElem = document.getElementById(id);
    if (!codeElem) return;

    const text = codeElem.textContent;
    let copied = false;
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            copied = true;
        }
    } catch (error) {
        console.warn('CodeSnip clipboard API failed; trying the legacy clipboard API:', error);
    }
    if (!copied) copied = copyTextFallback(text);
    if (!copied) {
        alert(currentLang === 'tr' ? 'Kod panoya kopyalanamadı.' : 'Could not copy the code.');
        return;
    }

    const btn = event && event.currentTarget ? event.currentTarget : event && event.target;
    if (!btn) return;
    btn.innerText = currentLang === 'es' ? '¡Copiado!' : t('Kopyalandı!', 'Copied!');

    const settingToast = document.getElementById('setting-toast');
    const toastEnabled = settingToast ? settingToast.checked : true;
    if (toastEnabled) {
        const toast = document.getElementById('toast-notification');
        if (toast) {
            toast.innerText = t('Kod panoya kopyalandı!', 'Code copied to clipboard!');
            toast.classList.add('show');
            window.clearTimeout(toast.hideTimer);
            toast.hideTimer = window.setTimeout(() => toast.classList.remove('show'), 2000);
        }
    }

    window.clearTimeout(btn.resetTimer);
    btn.resetTimer = window.setTimeout(() => {
        btn.innerText = currentLang === 'tr' ? "Kopyala" : currentLang === 'es' ? "Copiar" : "Copy";
    }, 1500);
};

window.filterCategory = function (category, element) {
    currentCategory = category;
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';

    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    if (element) element.classList.add('active');

    const titleMap = {
        all: { tr: 'Tüm Kodlar', en: 'All Snippets', es: 'Todos los fragmentos' },
        favorites: { tr: 'Favori Kodlarım', en: 'Favorite Snippets', es: 'Fragmentos favoritos' }
    };

    const pageTitle = document.getElementById('page-title');
    if (pageTitle) {
        if (category === 'all' || category === 'favorites') {
            pageTitle.innerText = titleMap[category][currentLang] || titleMap[category].en;
        } else {
            const categories = readJsonStorage('codesnip_categories', []);
            const cat = categories.find(c => c.id === category);
            if (cat) pageTitle.innerText = cat.name[currentLang] || cat.name.tr;
        }
    }
    renderSnips();
};

window.searchSnips = function () {
    const query = document.getElementById('search-input').value.toLowerCase();
    document.querySelectorAll('.snip-card').forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const code = card.querySelector('code').innerText.toLowerCase();

        const matchesCategory = (currentCategory === 'all') ||
            (currentCategory === 'favorites' && card.querySelector('.fav-btn').classList.contains('fav-active')) ||
            (card.getAttribute('data-category') === currentCategory);

        card.style.display = (matchesCategory && (title.includes(query) || code.includes(query))) ? 'block' : 'none';
    });
};

function updateBadges(allSnips) {
    const badgeAll = document.getElementById(`badge-all`);
    const badgeFav = document.getElementById(`badge-favorites`);

    if (badgeAll) badgeAll.innerText = allSnips.length;
    if (badgeFav) badgeFav.innerText = allSnips.reduce((count, snip) => count + (snip.isFavorite ? 1 : 0), 0);

    const categories = readJsonStorage('codesnip_categories', []);
    const counts = new Map(categories.map(category => [category.id, 0]));
    categories.forEach(cat => {
        const bEl = document.getElementById(`badge-${cat.id}`);
        if (bEl) bEl.innerText = '0';
    });
    allSnips.forEach(snip => counts.set(snip.category, (counts.get(snip.category) || 0) + 1));
    counts.forEach((count, categoryId) => {
        const badge = document.getElementById(`badge-${categoryId}`);
        if (badge) badge.innerText = count;
    });
}

let saveTimeout;
window.saveNotes = function () {
    const scratchPad = document.getElementById('scratchpad');
    if (!scratchPad) return;

    clearTimeout(saveTimeout);
    const saveStatus = document.getElementById("save-status");

    saveTimeout = setTimeout(() => {
        localStorage.setItem('codesnip_notes', scratchPad.value);
        if (saveStatus) {
            saveStatus.style.opacity = "1";
            setTimeout(() => { saveStatus.style.opacity = "0"; }, 1200);
        }
    }, 300);
};

function loadNotes() {
    const scratchPad = document.getElementById('scratchpad');
    if (!scratchPad) return;
    const n = localStorage.getItem('codesnip_notes');
    if (n) scratchPad.value = n;
}

window.clearAllData = function () {
    const confirmMsg = currentLang === 'tr' ? 'DİKKAT: Kayıtlı bütün kod blokların ve notların kalıcı olarak silinecektir. Emin misiniz?' : 'WARNING: All saved codes and notes will be deleted permanently. Are you sure?';
    if (confirm(confirmMsg)) {
        localStorage.clear();
        reloadApp();
    }
};

// 🧠 Spotlight Canlı Arama Motoru
let seciliIndeks = -1;
let filtrelenmisKartlar = [];

const spInputEl = document.getElementById('spotlight-input');
if (spInputEl) {
    spInputEl.addEventListener('input', () => {
        const girdi = spInputEl.value.trim().toLowerCase();
        const resultsDiv = document.getElementById('spotlight-results');
        if (!resultsDiv) return;

        if (!girdi || girdi.startsWith('+') || girdi.startsWith('import:')) {
            resultsDiv.innerHTML = `<div class="spotlight-hint">${currentLang === 'tr' ? 'Hızlı Ekleme:' : 'Quick Add:'} <span>+dil kod_içeriği</span></div>`;
            return;
        }

        filtrelenmisKartlar = [];
        resultsDiv.classList.remove('spotlight-results-hidden');
        readJsonStorage('all_snippets_data', []).some(snip => {
            if (!snip || typeof snip.title !== 'string' || typeof snip.code !== 'string' ||
                typeof snip.category !== 'string') return false;
            if (currentCategory === 'favorites' && !snip.isFavorite) return false;
            if (currentCategory !== 'all' && currentCategory !== 'favorites' && snip.category !== currentCategory) return false;
            if (snip.title.toLowerCase().includes(girdi) || snip.category.toLowerCase().includes(girdi)) {
                filtrelenmisKartlar.push({ title: snip.title, category: snip.category, code: snip.code });
            }
            return filtrelenmisKartlar.length >= 100;
        });

        if (filtrelenmisKartlar.length > 0) {
            resultsDiv.classList.remove('spotlight-results-hidden');
            seciliIndeks = 0;

            const list = document.createElement('div');
            list.className = 'spotlight-list';
            filtrelenmisKartlar.forEach((item, index) => {
                const resultItem = document.createElement('div');
                resultItem.className = `spotlight-item ${index === 0 ? 'active' : ''}`;
                resultItem.dataset.index = String(index);

                const title = document.createElement('span');
                title.textContent = item.title;
                const category = document.createElement('span');
                category.className = 'item-category';
                category.textContent = item.category.toUpperCase();

                resultItem.append(title, category);
                list.appendChild(resultItem);
            });

            const preview = document.createElement('div');
            preview.id = 'spotlight-ql';
            preview.className = 'spotlight-quick-preview';
            const previewCode = document.createElement('code');
            previewCode.id = 'spotlight-ql-code';
            const previewPre = document.createElement('pre');
            previewPre.appendChild(previewCode);
            preview.appendChild(previewPre);
            resultsDiv.replaceChildren(list, preview);
        } else {
            resultsDiv.innerHTML = `<div class="spotlight-hint">${currentLang === 'tr' ? 'Eşleşen kod bulunamadı.' : currentLang === 'es' ? 'No se encontraron resultados.' : 'No matching code found.'}</div>`;
        }
    });
}

// 🎹 Klavye Dinleyicisi
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const settingsModal = document.getElementById('settings-modal');
        if (settingsModal && settingsModal.style.display !== 'none') {
            settingsModal.style.display = 'none';
            return;
        }
        const categoryModal = document.getElementById('category-modal');
        if (categoryModal && categoryModal.style.display !== 'none') {
            categoryModal.style.display = 'none';
            return;
        }
    }

    const spotlightOverlay = document.getElementById('spotlight-overlay');
    const spotlightInput = document.getElementById('spotlight-input');
    const resultsDiv = document.getElementById('spotlight-results');

    if (!spotlightOverlay || !spotlightInput) return;

    if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();

        spotlightOverlay.classList.toggle('spotlight-hidden');

        if (!spotlightOverlay.classList.contains('spotlight-hidden')) {
            spotlightInput.value = '';
            if (resultsDiv) {
                resultsDiv.innerHTML = `<div class="spotlight-hint">${currentLang === 'tr' ? 'Hızlı Ekleme:' : 'Quick Add:'} <span>+dil kod_içeriği</span></div>`;
            }
            setTimeout(() => { spotlightInput.focus(); }, 50);
        }
        return;
    }

    if (e.key === 'Escape' && !spotlightOverlay.classList.contains('spotlight-hidden')) {
        spotlightOverlay.classList.add('spotlight-hidden');
        return;
    }

    if (spotlightOverlay.classList.contains('spotlight-hidden')) return;

    const items = document.querySelectorAll('.spotlight-item');

    if (e.key === 'ArrowDown' && items.length > 0) {
        e.preventDefault();
        items[seciliIndeks].classList.remove('active');
        seciliIndeks = (seciliIndeks + 1) % items.length;
        items[seciliIndeks].classList.add('active');
        items[seciliIndeks].scrollIntoView({ block: 'nearest' });
        guncelleSpotlightQuickLook();
    }
    else if (e.key === 'ArrowUp' && items.length > 0) {
        e.preventDefault();
        items[seciliIndeks].classList.remove('active');
        seciliIndeks = (seciliIndeks - 1 + items.length) % items.length;
        items[seciliIndeks].classList.add('active');
        items[seciliIndeks].scrollIntoView({ block: 'nearest' });
        guncelleSpotlightQuickLook();
    }
    else if (e.code === 'Space' && items.length > 0) {
        const girdi = spotlightInput.value.trim();
        if (!girdi.startsWith('+') && !girdi.startsWith('import:')) {
            e.preventDefault();
            const qlPanel = document.getElementById('spotlight-ql');
            if (qlPanel) {
                qlPanel.style.display = qlPanel.style.display === 'flex' ? 'none' : 'flex';
                guncelleSpotlightQuickLook();
            }
        }
    }
    else if (e.key === 'Enter') {
        const girdi = spotlightInput.value.trim();
        if (!girdi) return;

        if (girdi.startsWith('+')) {
            e.preventDefault();
            const ilkBosluk = girdi.indexOf(' ');
            if (ilkBosluk !== -1) {
                const kategori = girdi.substring(1, ilkBosluk).toLowerCase();
                const kodIcerigi = girdi.substring(ilkBosluk + 1);
                const varsayilanBaslik = `Quick Snippet (${kategori.toUpperCase()})`;
                const categories = readJsonStorage('codesnip_categories', []);
                const existingCategory = categories.find(category => category.id === kategori);
                const targetCategory = existingCategory ? existingCategory.id : (categories[0]?.id || 'uncategorized');
                if (!hariciKartEkle(varsayilanBaslik, kodIcerigi, targetCategory)) return;

                spotlightInput.value = '';
                spotlightOverlay.classList.add('spotlight-hidden');
                alert(currentLang === 'tr' ? `Başarıyla ${kategori.toUpperCase()} kategorisine eklendi!` : `Successfully added to ${kategori.toUpperCase()}!`);
            } else {
                alert(currentLang === 'tr' ? "Lütfen formata uygun yazın: +kategori kod" : "Format: +category code");
            }
            return;
        }

        if (girdi.startsWith('import:')) {
            e.preventDefault();
            try {
                const sifreliKisim = girdi.replace('import:', '');
                const binary = atob(sifreliKisim);
                const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
                const cozulmusMetin = new TextDecoder().decode(bytes);

                const gelenKart = JSON.parse(cozulmusMetin);
                if (!gelenKart || typeof gelenKart !== 'object' ||
                    typeof gelenKart.title !== 'string' || !gelenKart.title.trim() ||
                    typeof gelenKart.code !== 'string' ||
                    typeof gelenKart.category !== 'string' || !gelenKart.category.trim()) {
                    throw new Error('Invalid shared snippet structure');
                }
                if (!hariciKartEkle(`${gelenKart.title} (Gelen)`, gelenKart.code, gelenKart.category)) return;

                spotlightInput.value = '';
                spotlightOverlay.classList.add('spotlight-hidden');
                alert(currentLang === 'tr' ? `"${gelenKart.title}" başarıyla listene eklendi!` : `"${gelenKart.title}" successfully imported!`);
            } catch (hata) {
                alert(currentLang === 'tr' ? "Geçersiz paylaşım kodu!" : "Invalid import code!");
                console.error(hata);
            }
            return;
        }

        e.preventDefault();
        const anaAramaCubugu = document.getElementById('search-input');
        if (anaAramaCubugu) {
            anaAramaCubugu.value = seciliIndeks >= 0 && filtrelenmisKartlar[seciliIndeks]
                ? filtrelenmisKartlar[seciliIndeks].title
                : girdi;
            if (typeof searchSnips === 'function') searchSnips();
        }

        spotlightInput.value = '';
        if (resultsDiv) resultsDiv.classList.add('spotlight-results-hidden');
        spotlightOverlay.classList.add('spotlight-hidden');
    }
});

// 🖱️ Dışarı Tıklayınca Kapanma
window.addEventListener('click', (e) => {
    const spotlightOverlay = document.getElementById('spotlight-overlay');
    const spotlightWindow = document.querySelector('.spotlight-window');

    if (spotlightOverlay && !spotlightOverlay.classList.contains('spotlight-hidden')) {
        if (spotlightWindow && !spotlightWindow.contains(e.target)) {
            spotlightOverlay.classList.add('spotlight-hidden');
        }
    }
});

function guncelleSpotlightQuickLook() {
    const qlPanel = document.getElementById('spotlight-ql');
    const qlCode = document.getElementById('spotlight-ql-code');

    if (qlPanel && qlPanel.style.display === 'flex' && filtrelenmisKartlar[seciliIndeks]) {
        qlCode.innerText = filtrelenmisKartlar[seciliIndeks].code;
        if (typeof Prism !== 'undefined') {
            Prism.highlightElement(qlCode);
        }
    }
}

// 💾 JSON Dışa Aktarma (Export) - Çift tıklama korumalı
window.exportCodeSnipData = async function () {
    try {
        const snippets = readJsonStorage('all_snippets_data', []);
        const backup = {
            version: 1,
            snippets,
            categories: readJsonStorage('codesnip_categories', []),
            settings: readJsonStorage('app_settings', null),
            customBackground: localStorage.getItem('codesnip_custom_background') || '',
            notes: localStorage.getItem('codesnip_notes') || ''
        };
        const result = await window.codeSnipAPI.exportData(JSON.stringify(backup));
        if (result && result.success) alert(result.message);
        else if (result && !result.canceled && result.message) alert(result.message);
    } catch (error) {
        console.error("Export hatası:", error);
        alert(currentLang === 'tr' ? 'Yedek oluşturulamadı.' : 'The backup could not be created.');
    }
};

// 📂 JSON İçe Aktarma (Import) - Çift pencere çakışması engellendi
window.importCodeSnipData = async function () {
    const onay = confirm(currentLang === 'tr' ? "Mevcut verilerinizin üzerine yazılacak. Emin misiniz?" : "This will overwrite your existing data. Are you sure?");
    if (!onay) return;

    try {
        const result = await window.codeSnipAPI.importData();
        if (result && result.success) {
            const importedData = JSON.parse(result.data);
            const importedSnippets = Array.isArray(importedData) ? importedData : importedData && importedData.snippets;
            const validBackup = Array.isArray(importedSnippets) &&
                importedSnippets.length <= 10000 &&
                new Set(importedSnippets.map(snippet => snippet && snippet.id)).size === importedSnippets.length &&
                importedSnippets.every(snippet =>
                    snippet && typeof snippet === 'object' && !Array.isArray(snippet) &&
                    typeof snippet.id === 'string' && snippet.id.trim().length > 0 &&
                    typeof snippet.title === 'string' &&
                    typeof snippet.category === 'string' &&
                    typeof snippet.code === 'string' &&
                    (snippet.isFavorite === undefined || typeof snippet.isFavorite === 'boolean')
                );

            if (!validBackup) {
                alert(currentLang === 'tr' ? 'Yedek dosyasının içeriği geçersiz.' : 'The backup file contents are invalid.');
                return;
            }

            const fullBackup = !Array.isArray(importedData);
            const customBackground = fullBackup ? importedData.customBackground : undefined;
            if (customBackground !== undefined && customBackground !== '' &&
                (typeof customBackground !== 'string' ||
                    !/^data:image\/(?:png|jpeg|webp|avif);base64,[A-Za-z0-9+/]+={0,2}$/.test(customBackground) ||
                    customBackground.length > 1536 * 1024)) {
                alert(currentLang === 'tr' ? 'Yedek dosyasındaki arka plan görseli geçersiz.' : 'The backup background image is invalid.');
                return;
            }

            const updates = new Map([['all_snippets_data', JSON.stringify(importedSnippets)]]);
            if (fullBackup && Array.isArray(importedData.categories)) updates.set('codesnip_categories', JSON.stringify(importedData.categories));
            if (fullBackup && importedData.settings && typeof importedData.settings === 'object') updates.set('app_settings', JSON.stringify(importedData.settings));
            if (fullBackup && typeof importedData.notes === 'string') updates.set('codesnip_notes', importedData.notes);
            if (fullBackup) updates.set('codesnip_custom_background', customBackground || '');
            const previous = new Map(Array.from(updates.keys(), key => [key, localStorage.getItem(key)]));
            try {
                updates.forEach((value, key) => {
                    if (key === 'codesnip_custom_background' && !value) localStorage.removeItem(key);
                    else localStorage.setItem(key, value);
                });
            } catch (error) {
                previous.forEach((value, key) => {
                    if (value === null) localStorage.removeItem(key);
                    else localStorage.setItem(key, value);
                });
                throw error;
            }
            alert(currentLang === 'tr' ? 'Verileriniz başarıyla geri yüklendi! Uygulama yenilenecektir.' : 'Data successfully restored! App will reload.');
            window.location.reload();
        } else if (result && result.message) {
            alert(result.message);
        }
    } catch (error) {
        console.error("Import hatası:", error);
        alert('İçe aktarma sırasında bir hata oluştu.');
    }
};

function addCategoryProcess() {
    const nameTr = document.getElementById('cat-name-tr').value.trim();
    const icon = document.getElementById('cat-icon-select').value;

    if (!nameTr) return;

    let categories = readJsonStorage('codesnip_categories', []);
    const slugify = value => value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('tr')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || `category-${Date.now()}`;
    let id = slugify(nameTr);
    let suffix = 2;
    while (categories.some(category => category.id === id)) {
        id = `${slugify(nameTr)}-${suffix++}`;
    }

    categories.push({
        id,
        name: { tr: nameTr, en: nameTr, es: nameTr },
        icon: icon
    });

    localStorage.setItem('codesnip_categories', JSON.stringify(categories));
    document.getElementById('category-modal').style.display = 'none';
    document.getElementById('cat-name-tr').value = '';
    renderCategories();
}

function deleteCategory(event, categoryId) {
    event.stopPropagation();

    if (!confirm("Bu kategoriyi silmek istediğine emin misin?")) return;

    let categories = readJsonStorage('codesnip_categories', []);
    if (categories.length <= 1) {
        alert(currentLang === 'tr' ? 'En az bir kategori kalmalıdır.' : 'At least one category must remain.');
        return;
    }
    const updatedCategories = categories.filter(c => c.id !== categoryId);
    const fallbackCategory = updatedCategories[0];

    if (fallbackCategory) {
        const allSnips = readJsonStorage('all_snippets_data', []);
        let changed = false;
        allSnips.forEach(snip => {
            if (snip.category === categoryId) {
                snip.category = fallbackCategory.id;
                changed = true;
            }
        });
        if (changed) localStorage.setItem('all_snippets_data', JSON.stringify(allSnips));
    }

    localStorage.setItem('codesnip_categories', JSON.stringify(updatedCategories));
    renderCategories();
    renderSnips();
}

function toggleAboutModal() {
    const modal = document.getElementById('about-modal');
    if (!modal) return;
    modal.style.display = (modal.style.display === 'none' || modal.style.display === '') ? 'flex' : 'none';
}

