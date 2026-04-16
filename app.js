// PackMate — Smart Packing List PWA
(function() {
    'use strict';

    const STORAGE_KEY = 'packmate_data';
    const LANG_KEY = 'packmate_lang';

    const CATEGORY_ICONS = {
        clothing: '👕', toiletries: '🧴', electronics: '🔌',
        documents: '📄', medication: '💊', entertainment: '🎮',
        food: '🍎', other: '📦'
    };

    const TEMPLATES = {
        weekend: {
            name: 'Weekend Trip', icon: '⛱️', desc: '2-3 days, casual',
            items: [
                { name: 'T-shirts', cat: 'clothing', qty: 3, priority: 'normal' },
                { name: 'Underwear', cat: 'clothing', qty: 3, priority: 'essential' },
                { name: 'Socks', cat: 'clothing', qty: 3, priority: 'essential' },
                { name: 'Pants/Shorts', cat: 'clothing', qty: 2, priority: 'normal' },
                { name: 'Pajamas', cat: 'clothing', qty: 1, priority: 'normal' },
                { name: 'Jacket', cat: 'clothing', qty: 1, priority: 'normal' },
                { name: 'Toothbrush & Paste', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'Deodorant', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'Shampoo', cat: 'toiletries', qty: 1, priority: 'normal' },
                { name: 'Phone Charger', cat: 'electronics', qty: 1, priority: 'essential' },
                { name: 'ID / Passport', cat: 'documents', qty: 1, priority: 'essential' },
                { name: 'Wallet & Cash', cat: 'documents', qty: 1, priority: 'essential' },
                { name: 'Snacks', cat: 'food', qty: 3, priority: 'optional' }
            ]
        },
        beach: {
            name: 'Beach Vacation', icon: '🏖️', desc: 'Sun, sand, surf',
            items: [
                { name: 'Swimsuit', cat: 'clothing', qty: 2, priority: 'essential' },
                { name: 'Sunscreen SPF 50', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'Sunglasses', cat: 'clothing', qty: 1, priority: 'essential' },
                { name: 'Beach Towel', cat: 'clothing', qty: 1, priority: 'normal' },
                { name: 'Flip Flops', cat: 'clothing', qty: 1, priority: 'normal' },
                { name: 'Hat / Cap', cat: 'clothing', qty: 1, priority: 'normal' },
                { name: 'T-shirts', cat: 'clothing', qty: 5, priority: 'normal' },
                { name: 'Shorts', cat: 'clothing', qty: 3, priority: 'normal' },
                { name: 'Underwear', cat: 'clothing', qty: 7, priority: 'essential' },
                { name: 'Aloe Vera Gel', cat: 'toiletries', qty: 1, priority: 'optional' },
                { name: 'Phone Charger', cat: 'electronics', qty: 1, priority: 'essential' },
                { name: 'Power Bank', cat: 'electronics', qty: 1, priority: 'normal' },
                { name: 'Kindle / Book', cat: 'entertainment', qty: 1, priority: 'optional' },
                { name: 'Waterproof Phone Case', cat: 'electronics', qty: 1, priority: 'optional' },
                { name: 'Passport', cat: 'documents', qty: 1, priority: 'essential' }
            ]
        },
        business: {
            name: 'Business Trip', icon: '💼', desc: 'Professional & polished',
            items: [
                { name: 'Suit / Blazer', cat: 'clothing', qty: 1, priority: 'essential' },
                { name: 'Dress Shirts', cat: 'clothing', qty: 3, priority: 'essential' },
                { name: 'Dress Pants / Skirt', cat: 'clothing', qty: 2, priority: 'essential' },
                { name: 'Ties / Accessories', cat: 'clothing', qty: 2, priority: 'normal' },
                { name: 'Dress Shoes', cat: 'clothing', qty: 1, priority: 'essential' },
                { name: 'Casual Clothes', cat: 'clothing', qty: 2, priority: 'normal' },
                { name: 'Underwear', cat: 'clothing', qty: 4, priority: 'essential' },
                { name: 'Toiletries Kit', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'Laptop + Charger', cat: 'electronics', qty: 1, priority: 'essential' },
                { name: 'Phone Charger', cat: 'electronics', qty: 1, priority: 'essential' },
                { name: 'Business Cards', cat: 'documents', qty: 1, priority: 'normal' },
                { name: 'ID / Passport', cat: 'documents', qty: 1, priority: 'essential' },
                { name: 'Notepad & Pen', cat: 'other', qty: 1, priority: 'normal' }
            ]
        },
        camping: {
            name: 'Camping', icon: '🏕️', desc: 'Into the wild',
            items: [
                { name: 'Tent', cat: 'other', qty: 1, priority: 'essential' },
                { name: 'Sleeping Bag', cat: 'other', qty: 1, priority: 'essential' },
                { name: 'Headlamp / Flashlight', cat: 'electronics', qty: 1, priority: 'essential' },
                { name: 'Extra Batteries', cat: 'electronics', qty: 2, priority: 'normal' },
                { name: 'Hiking Boots', cat: 'clothing', qty: 1, priority: 'essential' },
                { name: 'Rain Jacket', cat: 'clothing', qty: 1, priority: 'essential' },
                { name: 'Warm Layers', cat: 'clothing', qty: 3, priority: 'essential' },
                { name: 'Hat', cat: 'clothing', qty: 1, priority: 'normal' },
                { name: 'Sunscreen', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'Bug Spray', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'First Aid Kit', cat: 'medication', qty: 1, priority: 'essential' },
                { name: 'Water Bottle', cat: 'other', qty: 2, priority: 'essential' },
                { name: 'Trail Mix / Snacks', cat: 'food', qty: 5, priority: 'normal' },
                { name: 'Pocket Knife', cat: 'other', qty: 1, priority: 'normal' },
                { name: 'Map / Compass', cat: 'other', qty: 1, priority: 'normal' }
            ]
        },
        moving: {
            name: 'Moving / New Apartment', icon: '🏠', desc: 'First apartment essentials',
            items: [
                { name: 'Toilet Paper', cat: 'other', qty: 4, priority: 'essential' },
                { name: 'Hand Soap', cat: 'toiletries', qty: 1, priority: 'essential' },
                { name: 'Shower Curtain', cat: 'other', qty: 1, priority: 'essential' },
                { name: 'Towels', cat: 'clothing', qty: 3, priority: 'essential' },
                { name: 'Bedding / Sheets', cat: 'clothing', qty: 1, priority: 'essential' },
                { name: 'Pillow', cat: 'other', qty: 2, priority: 'essential' },
                { name: 'Trash Bags', cat: 'other', qty: 1, priority: 'essential' },
                { name: 'Dish Soap & Sponge', cat: 'other', qty: 1, priority: 'essential' },
                { name: 'Plates & Utensils', cat: 'other', qty: 4, priority: 'essential' },
                { name: 'Pot / Pan', cat: 'other', qty: 2, priority: 'normal' },
                { name: 'Cleaning Supplies', cat: 'other', qty: 1, priority: 'essential' },
                { name: 'Extension Cords', cat: 'electronics', qty: 2, priority: 'normal' },
                { name: 'Light Bulbs', cat: 'other', qty: 4, priority: 'normal' },
                { name: 'Lease / Documents', cat: 'documents', qty: 1, priority: 'essential' },
                { name: 'First Aid Kit', cat: 'medication', qty: 1, priority: 'normal' }
            ]
        }
    };

    const I18N = {
        en: {
            selectLanguage: 'Select Language', cancel: 'Cancel',
            tripTemplates: 'Trip Templates', addItem: 'Add Item',
            itemName: 'Item name', category: 'Category', quantity: 'Quantity',
            priority: 'Priority', add: 'Add', all: 'All', unpacked: 'Unpacked',
            clothing: 'Clothing', toiletries: 'Toiletries', electronics: 'Electronics',
            documents: 'Documents', medication: 'Medication', entertainment: 'Entertainment',
            food: 'Food & Snacks', other: 'Other',
            normal: 'Normal', essential: 'Essential', optional: 'Optional',
            emptyState: 'No items yet. Tap + to add items or use a template!',
            clearPacked: 'Clear Packed Items', packed: 'packed',
            added: 'Item added!', templateLoaded: 'Template loaded!',
            cleared: 'Packed items cleared!', itemsCleared: 'Items removed',
            clothing: 'Clothing', toiletries: 'Toiletries'
        },
        zh: {
            selectLanguage: '选择语言', cancel: '取消',
            tripTemplates: '旅行模板', addItem: '添加物品',
            itemName: '物品名称', category: '分类', quantity: '数量',
            priority: '优先级', add: '添加', all: '全部', unpacked: '未打包',
            clothing: '衣物', toiletries: '洗漱', electronics: '电子',
            documents: '证件', medication: '药品', entertainment: '娱乐',
            food: '食品零食', other: '其他',
            normal: '普通', essential: '必需', optional: '可选',
            emptyState: '暂无物品。点击 + 添加或使用模板！',
            clearPacked: '清除已打包物品', packed: '已打包',
            added: '物品已添加！', templateLoaded: '模板已加载！',
            cleared: '已打包物品已清除！', itemsCleared: '物品已移除',
            clothing: '衣物', toiletries: '洗漱'
        },
        es: {
            selectLanguage: 'Seleccionar Idioma', cancel: 'Cancelar',
            tripTemplates: 'Plantillas de Viaje', addItem: 'Agregar Artículo',
            itemName: 'Nombre del artículo', category: 'Categoría', quantity: 'Cantidad',
            priority: 'Prioridad', add: 'Agregar', all: 'Todos', unpacked: 'Sin empacar',
            clothing: 'Ropa', toiletries: 'Aseo', electronics: 'Electrónica',
            documents: 'Documentos', medication: 'Medicamentos', entertainment: 'Entretenimiento',
            food: 'Comida', other: 'Otro',
            normal: 'Normal', essential: 'Esencial', optional: 'Opcional',
            emptyState: 'Sin artículos. ¡Toca + para agregar o usa una plantilla!',
            clearPacked: 'Limpiar Artículos Empacados', packed: 'empacados',
            added: '¡Artículo agregado!', templateLoaded: '¡Plantilla cargada!',
            cleared: '¡Artículos limpiados!', itemsCleared: 'Artículos eliminados',
            clothing: 'Ropa', toiletries: 'Aseo'
        },
        ja: {
            selectLanguage: '言語を選択', cancel: 'キャンセル',
            tripTemplates: 'テンプレート', addItem: 'アイテムを追加',
            itemName: 'アイテム名', category: 'カテゴリ', quantity: '数量',
            priority: '優先度', add: '追加', all: 'すべて', unpacked: '未収納',
            clothing: '衣類', toiletries: '洗面用具', electronics: '電子機器',
            documents: '書類', medication: '薬', entertainment: '娯楽',
            food: '食品', other: 'その他',
            normal: '通常', essential: '必須', optional: '任意',
            emptyState: 'アイテムがありません。+ をタップするかテンプレートを使ってください！',
            clearPacked: '収納済みをクリア', packed: '収納済み',
            added: 'アイテムを追加しました！', templateLoaded: 'テンプレートを読み込みました！',
            cleared: '収納済みをクリアしました！', itemsCleared: 'アイテムを削除しました',
            clothing: '衣類', toiletries: '洗面用具'
        },
        de: {
            selectLanguage: 'Sprache wählen', cancel: 'Abbrechen',
            tripTemplates: 'Reisevorlagen', addItem: 'Artikel hinzufügen',
            itemName: 'Artikelname', category: 'Kategorie', quantity: 'Menge',
            priority: 'Priorität', add: 'Hinzufügen', all: 'Alle', unpacked: 'Nicht eingepackt',
            clothing: 'Kleidung', toiletries: 'Kulturbeutel', electronics: 'Elektronik',
            documents: 'Dokumente', medication: 'Medikamente', entertainment: 'Unterhaltung',
            food: 'Essen', other: 'Sonstiges',
            normal: 'Normal', essential: 'Unverzichtbar', optional: 'Optional',
            emptyState: 'Keine Artikel. Tippe + zum Hinzufügen oder nutze eine Vorlage!',
            clearPacked: 'Eingepacktes entfernen', packed: 'eingepackt',
            added: 'Artikel hinzugefügt!', templateLoaded: 'Vorlage geladen!',
            cleared: 'Eingepacktes entfernt!', itemsCleared: 'Artikel entfernt',
            clothing: 'Kleidung', toiletries: 'Kulturbeutel'
        },
        fr: {
            selectLanguage: 'Choisir la langue', cancel: 'Annuler',
            tripTemplates: 'Modèles de Voyage', addItem: 'Ajouter un Article',
            itemName: "Nom de l'article", category: 'Catégorie', quantity: 'Quantité',
            priority: 'Priorité', add: 'Ajouter', all: 'Tous', unpacked: 'Non emballé',
            clothing: 'Vêtements', toiletries: 'Toilette', electronics: 'Électronique',
            documents: 'Documents', medication: 'Médicaments', entertainment: 'Divertissement',
            food: 'Nourriture', other: 'Autre',
            normal: 'Normal', essential: 'Essentiel', optional: 'Optionnel',
            emptyState: "Aucun article. Appuyez sur + pour ajouter ou utilisez un modèle !",
            clearPacked: 'Effacer les articles emballés', packed: 'emballés',
            added: 'Article ajouté !', templateLoaded: 'Modèle chargé !',
            cleared: 'Articles emballés effacés !', itemsCleared: 'Articles supprimés',
            clothing: 'Vêtements', toiletries: 'Toilette'
        }
    };

    let data = { tripName: '', items: [] };
    let currentLang = 'en';
    let currentFilter = 'all';

    const $ = id => document.getElementById(id);

    function loadData() {
        try { data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || { tripName: '', items: [] }; }
        catch { data = { tripName: '', items: [] }; }
    }

    function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    function loadLang() {
        const s = localStorage.getItem(LANG_KEY);
        if (s && I18N[s]) currentLang = s;
    }
    function t(key) { return I18N[currentLang][key] || I18N.en[key] || key; }

    function applyI18n() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
        });
        // Update category select
        $('item-category').querySelectorAll('option').forEach(opt => {
            const k = opt.value;
            if (I18N[currentLang][k]) opt.textContent = I18N[currentLang][k];
        });
        // Update filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            const f = btn.dataset.filter;
            if (f !== 'all' && f !== 'unpacked' && I18N[currentLang][f]) btn.textContent = I18N[currentLang][f];
            else if (f === 'all') btn.textContent = t('all');
            else if (f === 'unpacked') btn.textContent = t('unpacked');
        });
    }

    function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

    function escHtml(str) {
        const d = document.createElement('div');
        d.textContent = str;
        return d.innerHTML;
    }

    function render() {
        const items = data.items;
        const packed = items.filter(i => i.packed).length;
        const total = items.length;
        const pct = total > 0 ? (packed / total * 100) : 0;

        $('trip-name').value = data.tripName;
        $('progress-text').textContent = `${packed}/${total} ${t('packed')}`;
        $('item-count').textContent = `${total} items`;
        $('progress-fill').style.width = pct + '%';

        // Show/hide clear button
        const clearSec = $('clear-section');
        if (packed > 0) clearSec.classList.remove('hidden');
        else clearSec.classList.add('hidden');

        // Filter items
        let filtered = items;
        if (currentFilter === 'unpacked') filtered = items.filter(i => !i.packed);
        else if (currentFilter !== 'all') filtered = items.filter(i => i.category === currentFilter);

        if (filtered.length === 0) {
            $('item-list').innerHTML = '';
            $('empty-state').style.display = 'block';
            $('item-list').appendChild($('empty-state'));
            return;
        }

        $('empty-state').style.display = 'none';

        // Sort: unpacked first, then essential, then by category
        filtered.sort((a, b) => {
            if (a.packed !== b.packed) return a.packed ? 1 : -1;
            const pOrder = { essential: 0, normal: 1, optional: 2 };
            if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
            return 0;
        });

        $('item-list').innerHTML = filtered.map(item => {
            const icon = CATEGORY_ICONS[item.category] || '📦';
            const catLabel = t(item.category) || item.category;
            const prioLabel = item.priority === 'essential' ? `<span class="item-priority-essential">${t('essential')}</span>` : '';

            return `
                <div class="item-card ${item.packed ? 'packed' : ''}" data-id="${item.id}">
                    <button class="item-check ${item.packed ? 'checked' : ''}" data-action="toggle"></button>
                    <div class="item-info">
                        <div class="item-name">${icon} ${escHtml(item.name)}</div>
                        <div class="item-meta">
                            <span>${catLabel}</span>
                            <span class="item-qty">x${item.qty}</span>
                            ${prioLabel}
                        </div>
                    </div>
                    <button class="item-delete" data-action="delete">✕</button>
                </div>
            `;
        }).join('');
    }

    function showToast(msg) {
        const toast = $('toast');
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    function openModal(id) { $(id).classList.add('active'); }
    function closeModal(id) { $(id).classList.remove('active'); }

    function addItem(e) {
        e.preventDefault();
        const name = $('item-name').value.trim();
        if (!name) return;

        data.items.push({
            id: genId(),
            name,
            category: $('item-category').value,
            qty: parseInt($('item-qty').value) || 1,
            priority: $('item-priority').value,
            packed: false
        });

        saveData();
        closeModal('add-modal');
        $('add-form').reset();
        $('item-qty').value = 1;
        showToast(t('added'));
        render();
    }

    function toggleItem(id) {
        const item = data.items.find(i => i.id === id);
        if (item) { item.packed = !item.packed; saveData(); render(); }
    }

    function deleteItem(id) {
        data.items = data.items.filter(i => i.id !== id);
        saveData();
        render();
    }

    function loadTemplate(key) {
        const tpl = TEMPLATES[key];
        if (!tpl) return;

        tpl.items.forEach(i => {
            data.items.push({
                id: genId(),
                name: i.name,
                category: i.cat,
                qty: i.qty,
                priority: i.priority,
                packed: false
            });
        });

        saveData();
        closeModal('templates-modal');
        showToast(t('templateLoaded'));
        render();
    }

    function clearPacked() {
        const count = data.items.filter(i => i.packed).length;
        data.items = data.items.filter(i => !i.packed);
        saveData();
        showToast(`${count} ${t('itemsCleared')}`);
        render();
    }

    function renderTemplates() {
        $('template-list').innerHTML = Object.entries(TEMPLATES).map(([key, tpl]) => `
            <button class="template-btn" data-template="${key}">
                <span class="tpl-icon">${tpl.icon}</span>
                <span class="tpl-name">${tpl.name}</span>
                <div class="tpl-desc">${tpl.desc} · ${tpl.items.length} items</div>
            </button>
        `).join('');
    }

    function init() {
        loadLang();
        loadData();
        applyI18n();
        renderTemplates();
        render();

        // Add button
        $('add-btn').addEventListener('click', () => openModal('add-modal'));

        // Form
        $('add-form').addEventListener('submit', addItem);

        // Templates
        $('templates-btn').addEventListener('click', () => openModal('templates-modal'));
        $('template-list').addEventListener('click', e => {
            const btn = e.target.closest('.template-btn');
            if (btn) loadTemplate(btn.dataset.template);
        });

        // Item list actions
        $('item-list').addEventListener('click', e => {
            const card = e.target.closest('.item-card');
            if (!card) return;
            const id = card.dataset.id;
            const action = e.target.dataset.action;
            if (action === 'toggle') toggleItem(id);
            else if (action === 'delete') deleteItem(id);
        });

        // Clear packed
        $('clear-packed-btn').addEventListener('click', clearPacked);

        // Trip name
        $('trip-name').addEventListener('input', e => {
            data.tripName = e.target.value;
            saveData();
        });

        // Filter
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                render();
            });
        });

        // Language
        $('lang-btn').addEventListener('click', () => openModal('lang-modal'));
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentLang = btn.dataset.lang;
                localStorage.setItem(LANG_KEY, currentLang);
                applyI18n();
                render();
                closeModal('lang-modal');
            });
        });

        // Close modals
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.modal-overlay').forEach(m => closeModal(m.id));
            });
        });
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(overlay.id); });
        });
    }

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js').catch(() => {});
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
