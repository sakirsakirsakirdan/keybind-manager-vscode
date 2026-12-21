"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
const TURKISH_LABELS = {
    'editor.action.formatDocument': 'Belgeyi Biçimlendir',
    'editor.action.commentLine': 'Satırı Yorum Yap / Kaldır',
    'editor.action.blockComment': 'Blok Yorum Ekle / Kaldır',
    'editor.action.copyLinesDownAction': 'Satırı Aşağı Kopyala',
    'editor.action.copyLinesUpAction': 'Satırı Yukarı Kopyala',
    'editor.action.moveLinesDownAction': 'Satırı Aşağı Taşı',
    'editor.action.moveLinesUpAction': 'Satırı Yukarı Taşı',
    'editor.action.deleteLines': 'Satırı Sil',
    'editor.action.quickFix': 'Hızlı Düzeltme',
    'editor.action.rename': 'Yeniden Adlandır',
    'editor.action.revealDefinition': 'Tanıma Git',
    'editor.action.goToReferences': 'Referanslara Git',
    'editor.action.clipboardCopyAction': 'Kopyala',
    'editor.action.clipboardPasteAction': 'Yapıştır',
    'editor.action.clipboardCutAction': 'Kes',
    'editor.action.selectAll': 'Tümünü Seç',
    'editor.action.startFindReplaceAction': 'Bul ve Değiştir',
    'actions.find': 'Bul',
    'editor.action.addSelectionToNextFindMatch': 'Sonraki Eşleşmeyi Seç',
    'editor.action.insertLineAfter': 'Aşağıya Yeni Satır Ekle',
    'editor.action.insertLineBefore': 'Yukarıya Yeni Satır Ekle',
    'workbench.action.files.save': 'Dosyayı Kaydet',
    'workbench.action.files.saveAll': 'Tümünü Kaydet',
    'workbench.action.files.newUntitledFile': 'Yeni Dosya Oluştur',
    'workbench.action.files.openFile': 'Dosya Aç',
    'workbench.action.files.openFolder': 'Klasör Aç',
    'workbench.action.closeActiveEditor': 'Aktif Sekmeyi Kapat',
    'workbench.action.closeAllEditors': 'Tüm Sekmeleri Kapat',
    'workbench.action.reopenClosedEditor': 'Kapatılan Sekmeyi Geri Aç',
    'workbench.action.quickOpen': 'Dosya / Komut Ara (Quick Open)',
    'workbench.action.showCommands': 'Komut Paletini Aç',
    'workbench.action.toggleSidebarVisibility': 'Yan Çubuğu Göster / Gizle',
    'workbench.action.terminal.toggleTerminal': 'Terminali Aç / Kapat',
    'workbench.action.terminal.new': 'Yeni Terminal Aç',
    'workbench.action.togglePanel': 'Alt Paneli Göster / Gizle',
    'workbench.action.openSettings': 'Ayarları Aç',
    'workbench.action.openGlobalKeybindings': 'Klavye Kısayollarını Aç',
    'workbench.action.reloadWindow': 'Pencereyi Yeniden Yükle',
    'workbench.action.splitEditor': 'Editörü İkiye Böl',
    'workbench.action.zoomIn': 'Yakınlaştır',
    'workbench.action.zoomOut': 'Uzaklaştır',
    'workbench.action.zoomReset': 'Yakınlaştırmayı Sıfırla',
    'workbench.view.explorer': 'Dosya Gezginini Aç',
    'workbench.view.search': 'Genel Aramayı Aç',
    'workbench.view.scm': 'Kaynak Kontrolünü (Git) Aç',
    'workbench.view.debug': 'Hata Ayıklamayı Aç',
    'workbench.view.extensions': 'Eklentileri Aç',
    'workbench.action.debug.start': 'Hata Ayıklamayı Başlat',
    'workbench.action.debug.stop': 'Hata Ayıklamayı Durdur',
    'workbench.action.debug.restart': 'Hata Ayıklamayı Yeniden Başlat',
    'workbench.action.gotoLine': 'Satıra Git',
    'workbench.action.findInFiles': 'Dosyalarda Ara',
    'workbench.action.replaceInFiles': 'Dosyalarda Değiştir',
    'workbench.action.nextEditor': 'Sonraki Sekmeye Geç',
    'workbench.action.previousEditor': 'Önceki Sekmeye Geç',
    'undo': 'Geri Al',
    'redo': 'İleri Al'
};
const DEFAULT_KEYBINDS = {
    'editor.action.formatDocument': 'shift+alt+f',
    'editor.action.commentLine': 'ctrl+/',
    'editor.action.blockComment': 'shift+alt+a',
    'editor.action.copyLinesDownAction': 'shift+alt+down',
    'editor.action.copyLinesUpAction': 'shift+alt+up',
    'editor.action.moveLinesDownAction': 'alt+down',
    'editor.action.moveLinesUpAction': 'alt+up',
    'editor.action.deleteLines': 'ctrl+shift+k',
    'editor.action.quickFix': 'ctrl+.',
    'editor.action.rename': 'f2',
    'editor.action.revealDefinition': 'f12',
    'editor.action.goToReferences': 'shift+f12',
    'editor.action.clipboardCopyAction': 'ctrl+c',
    'editor.action.clipboardPasteAction': 'ctrl+v',
    'editor.action.clipboardCutAction': 'ctrl+x',
    'editor.action.selectAll': 'ctrl+a',
    'editor.action.startFindReplaceAction': 'ctrl+h',
    'actions.find': 'ctrl+f',
    'editor.action.addSelectionToNextFindMatch': 'ctrl+d',
    'editor.action.insertLineAfter': 'ctrl+enter',
    'editor.action.insertLineBefore': 'ctrl+shift+enter',
    'workbench.action.files.save': 'ctrl+s',
    'workbench.action.files.saveAll': 'ctrl+k s',
    'workbench.action.files.newUntitledFile': 'ctrl+n',
    'workbench.action.files.openFile': 'ctrl+o',
    'workbench.action.files.openFolder': 'ctrl+k ctrl+o',
    'workbench.action.closeActiveEditor': 'ctrl+w',
    'workbench.action.closeAllEditors': 'ctrl+k ctrl+w',
    'workbench.action.reopenClosedEditor': 'ctrl+shift+t',
    'workbench.action.quickOpen': 'ctrl+p',
    'workbench.action.showCommands': 'ctrl+shift+p',
    'workbench.action.toggleSidebarVisibility': 'ctrl+b',
    'workbench.action.terminal.toggleTerminal': 'ctrl+`',
    'workbench.action.terminal.new': 'ctrl+shift+`',
    'workbench.action.togglePanel': 'ctrl+j',
    'workbench.action.openSettings': 'ctrl+,',
    'workbench.action.openGlobalKeybindings': 'ctrl+k ctrl+s',
    'workbench.action.splitEditor': 'ctrl+\\',
    'workbench.action.zoomIn': 'ctrl+=',
    'workbench.action.zoomOut': 'ctrl+-',
    'workbench.action.zoomReset': 'ctrl+numpad0',
    'workbench.view.explorer': 'ctrl+shift+e',
    'workbench.view.search': 'ctrl+shift+f',
    'workbench.view.scm': 'ctrl+shift+g',
    'workbench.view.debug': 'ctrl+shift+d',
    'workbench.view.extensions': 'ctrl+shift+x',
    'workbench.action.debug.start': 'f5',
    'workbench.action.debug.stop': 'shift+f5',
    'workbench.action.debug.restart': 'ctrl+shift+f5',
    'workbench.action.gotoLine': 'ctrl+g',
    'workbench.action.findInFiles': 'ctrl+shift+f',
    'workbench.action.replaceInFiles': 'ctrl+shift+h',
    'workbench.action.nextEditor': 'ctrl+pagedown',
    'workbench.action.previousEditor': 'ctrl+pageup',
    'undo': 'ctrl+z',
    'redo': 'ctrl+y'
};
function getTurkishLabel(command) {
    if (TURKISH_LABELS[command]) {
        return TURKISH_LABELS[command];
    }
    const lower = command.toLowerCase();
    const parts = command.split('.');
    const last = parts[parts.length - 1]
        .replace(/([A-Z])/g, ' $1')
        .replace(/[-_]/g, ' ')
        .trim();
    if (lower.includes('terminal'))
        return `Terminal: ${last}`;
    if (lower.includes('debug'))
        return `Hata Ayıklama: ${last}`;
    if (lower.includes('git') || lower.includes('scm'))
        return `Git: ${last}`;
    if (lower.includes('editor'))
        return `Editör: ${last}`;
    if (lower.includes('files'))
        return `Dosya: ${last}`;
    if (lower.includes('view'))
        return `Görünüm: ${last}`;
    if (lower.includes('workbench'))
        return `Arayüz: ${last}`;
    return last.charAt(0).toUpperCase() + last.slice(1);
}
function getKeybindingsPath() {
    const appData = process.env.APPDATA || (process.platform === 'darwin'
        ? path.join(os.homedir(), 'Library', 'Application Support')
        : path.join(os.homedir(), '.config'));
    return path.join(appData, 'Code', 'User', 'keybindings.json');
}
function readKeybindings() {
    const filePath = getKeybindingsPath();
    if (!fs.existsSync(filePath)) {
        return [];
    }
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const cleaned = content.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '').trim();
        return cleaned ? JSON.parse(cleaned) : [];
    }
    catch {
        return [];
    }
}
function writeKeybindings(bindings) {
    const filePath = getKeybindingsPath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(bindings, null, 4), 'utf8');
}
function activate(context) {
    const disposable = vscode.commands.registerCommand('keybind-manager.open', async () => {
        const panel = vscode.window.createWebviewPanel('keybindManager', 'Keybind Manager', vscode.ViewColumn.One, { enableScripts: true });
        const buildPayload = async () => {
            const allCommands = (await vscode.commands.getCommands(true)).sort();
            const existingBindings = readKeybindings();
            const userBoundMap = new Map();
            const disabledDefaults = new Set();
            for (const b of existingBindings) {
                if (!b.command)
                    continue;
                if (b.command.startsWith('-')) {
                    disabledDefaults.add(b.command.slice(1));
                }
                else {
                    userBoundMap.set(b.command, b.key || '');
                }
            }
            return allCommands.map(cmd => {
                const isUserBound = userBoundMap.has(cmd);
                const isDefaultBound = !isUserBound && !disabledDefaults.has(cmd) && Boolean(DEFAULT_KEYBINDS[cmd]);
                const key = isUserBound
                    ? (userBoundMap.get(cmd) || '')
                    : (isDefaultBound ? DEFAULT_KEYBINDS[cmd] : '');
                let source = 'none';
                if (isUserBound)
                    source = 'user';
                else if (isDefaultBound)
                    source = 'default';
                return {
                    command: cmd,
                    label: getTurkishLabel(cmd),
                    key,
                    isBound: isUserBound || isDefaultBound,
                    source
                };
            });
        };
        const items = await buildPayload();
        panel.webview.html = getWebviewContent(items);
        panel.webview.onDidReceiveMessage(async (message) => {
            let bindings = readKeybindings();
            if (message.type === 'saveKeybind') {
                const { command, key, when } = message;
                const normalizedKey = key.toLowerCase();
                // 1. Kullanıcı çakışma kontrolü
                const userConflict = bindings.find(b => !b.command.startsWith('-') && b.key.toLowerCase() === normalizedKey && b.command !== command);
                if (userConflict) {
                    const answer = await vscode.window.showWarningMessage(`"${key}" zaten senin eklediğin "${getTurkishLabel(userConflict.command)}" (${userConflict.command}) komutuna atanmış. Yine de üzerine yazılsın mı?`, 'Evet, Değiştir', 'İptal');
                    if (answer !== 'Evet, Değiştir')
                        return;
                }
                else {
                    // 2. VS Code varsayılan kısayol çakışma kontrolü
                    const disabledSet = new Set(bindings.filter(b => b.command.startsWith('-')).map(b => b.command.slice(1)));
                    const defaultConflictEntry = Object.entries(DEFAULT_KEYBINDS).find(([defCmd, defKey]) => defKey.toLowerCase() === normalizedKey &&
                        defCmd !== command &&
                        !disabledSet.has(defCmd) &&
                        !bindings.some(b => b.command === defCmd && !b.command.startsWith('-')));
                    if (defaultConflictEntry) {
                        const [defCmd] = defaultConflictEntry;
                        const answer = await vscode.window.showWarningMessage(`Dikkat: "${key}" VS Code'un varsayılan "${getTurkishLabel(defCmd)}" (${defCmd}) kısayoludur. Yine de atamak istiyor musun?`, 'Evet, Ata', 'İptal');
                        if (answer !== 'Evet, Ata')
                            return;
                    }
                }
                bindings = bindings.filter(b => b.command !== '-' + command);
                const idx = bindings.findIndex(b => b.command === command);
                const entry = { key, command };
                if (when && when.trim()) {
                    entry.when = when.trim();
                }
                if (idx >= 0) {
                    bindings[idx] = entry;
                }
                else {
                    bindings.push(entry);
                }
                writeKeybindings(bindings);
                vscode.window.showInformationMessage(`Kaydedildi: ${getTurkishLabel(command)} → ${key}`);
                panel.webview.postMessage({ type: 'refresh', items: await buildPayload() });
            }
            else if (message.type === 'removeKeybind') {
                const { command, source, key } = message;
                if (source === 'default' && key) {
                    bindings = bindings.filter(b => b.command !== command && b.command !== '-' + command);
                    bindings.push({ key, command: '-' + command });
                }
                else {
                    bindings = bindings.filter(b => b.command !== command);
                }
                writeKeybindings(bindings);
                vscode.window.showInformationMessage(`Kısayol kaldırıldı: ${getTurkishLabel(command)}`);
                panel.webview.postMessage({ type: 'refresh', items: await buildPayload() });
            }
            else if (message.type === 'autoAssignAll') {
                const { assignments } = message;
                const usedKeys = new Set([
                    ...Object.values(DEFAULT_KEYBINDS).map(k => k.toLowerCase()),
                    ...bindings.filter(b => !b.command.startsWith('-')).map(b => b.key.toLowerCase())
                ]);
                let added = 0;
                for (const item of assignments) {
                    if (!usedKeys.has(item.key.toLowerCase())) {
                        bindings.push({ key: item.key, command: item.command });
                        usedKeys.add(item.key.toLowerCase());
                        added++;
                    }
                }
                writeKeybindings(bindings);
                vscode.window.showInformationMessage(`${added} komuta çakışmasız kısayol atandı.`);
                panel.webview.postMessage({ type: 'refresh', items: await buildPayload() });
            }
            else if (message.type === 'exportJson') {
                const uri = await vscode.window.showSaveDialog({
                    defaultUri: vscode.Uri.file(path.join(os.homedir(), 'keybindings-backup.json')),
                    filters: { 'JSON Dosyası': ['json'] },
                    saveLabel: 'Yedeği Kaydet'
                });
                if (!uri)
                    return;
                fs.writeFileSync(uri.fsPath, JSON.stringify(bindings, null, 4), 'utf8');
                vscode.window.showInformationMessage(`Kısayollar dışa aktarıldı: ${uri.fsPath}`);
            }
            else if (message.type === 'importJson') {
                const uris = await vscode.window.showOpenDialog({
                    canSelectMany: false,
                    filters: { 'JSON Dosyası': ['json'] },
                    openLabel: 'Yedeği İçe Aktar'
                });
                if (!uris || uris.length === 0)
                    return;
                try {
                    const raw = fs.readFileSync(uris[0].fsPath, 'utf8');
                    const cleaned = raw.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '').trim();
                    const parsed = JSON.parse(cleaned);
                    if (!Array.isArray(parsed)) {
                        vscode.window.showErrorMessage('Geçersiz JSON formatı! Dizi (array) bekleniyor.');
                        return;
                    }
                    writeKeybindings(parsed);
                    vscode.window.showInformationMessage(`${parsed.length} kısayol kaydı başarıyla içe aktarıldı.`);
                    panel.webview.postMessage({ type: 'refresh', items: await buildPayload() });
                }
                catch (err) {
                    vscode.window.showErrorMessage(`JSON okuma hatası: ${err}`);
                }
            }
            else if (message.type === 'resetDefaults') {
                const answer = await vscode.window.showWarningMessage('Tüm özel kısayolların silinip VS Code varsayılanlarına dönülecek. Emin misin?', 'Evet, Sıfırla', 'İptal');
                if (answer !== 'Evet, Sıfırla')
                    return;
                writeKeybindings([]);
                vscode.window.showInformationMessage('Tüm kısayollar VS Code varsayılanlarına sıfırlandı.');
                panel.webview.postMessage({ type: 'refresh', items: await buildPayload() });
            }
        }, undefined, context.subscriptions);
    });
    context.subscriptions.push(disposable);
}
function getWebviewContent(items) {
    const dataJson = JSON.stringify(items);
    return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<style>
    * { box-sizing: border-box; }
    body {
        font-family: var(--vscode-font-family);
        color: var(--vscode-foreground);
        background: var(--vscode-editor-background);
        padding: 20px;
        margin: 0;
    }
    .toolbar {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
    }
    .filters, .tools-right {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
    }
    .tab-btn {
        background: transparent;
        color: var(--vscode-foreground);
        border: 1px solid var(--vscode-panel-border, #3c3c3c);
        padding: 5px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
    }
    .tab-btn.active {
        background: var(--vscode-button-background);
        color: var(--vscode-button-foreground);
        border-color: var(--vscode-button-background);
    }
    input[type="text"] {
        background: var(--vscode-input-background);
        color: var(--vscode-input-foreground);
        border: 1px solid var(--vscode-input-border, #3c3c3c);
        padding: 6px 10px;
        border-radius: 4px;
        outline: none;
        font-size: 12px;
    }
    .search { width: 250px; }
    button {
        background: var(--vscode-button-background);
        color: var(--vscode-button-foreground);
        border: none;
        padding: 5px 11px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
    }
    button:hover { background: var(--vscode-button-hoverBackground); }
    button:disabled { opacity: 0.4; cursor: not-allowed; }
    .btn-secondary {
        background: transparent;
        color: var(--vscode-foreground);
        border: 1px solid var(--vscode-panel-border, #3c3c3c);
    }
    .btn-secondary:hover { background: rgba(255, 255, 255, 0.06); }
    .btn-remove {
        background: transparent;
        color: var(--vscode-errorForeground, #f48771);
        border: 1px solid var(--vscode-errorForeground, #f48771);
    }
    .btn-remove:hover { background: rgba(244, 135, 113, 0.15); }
    table {
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
    }
    th, td {
        text-align: left;
        padding: 8px;
        border-bottom: 1px solid var(--vscode-panel-border, #2d2d2d);
        vertical-align: middle;
    }
    .cmd-id {
        font-family: monospace;
        font-size: 11px;
        opacity: 0.7;
        margin-top: 2px;
    }
    .cmd-tr { font-weight: 600; }
    .badge {
        display: inline-block;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 11px;
        font-family: monospace;
        background: var(--vscode-badge-background);
        color: var(--vscode-badge-foreground);
    }
    .badge-default {
        background: #2b4c6f;
        color: #d6e8ff;
    }
    .source-tag {
        font-size: 10px;
        opacity: 0.75;
        display: block;
        margin-top: 3px;
    }
    .key-input { width: 150px; cursor: pointer; }
    .when-input { width: 130px; }
    .actions { display: flex; gap: 6px; }
    .stats-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        opacity: 0.85;
        margin-bottom: 10px;
    }
    .pagination {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 14px;
        justify-content: flex-end;
    }
</style>
</head>
<body>
    <div class="toolbar">
        <div class="filters">
            <input type="text" id="search" class="search" placeholder="Türkçe veya komut adı ara..." />
            <button class="tab-btn active" data-filter="all">Tümü</button>
            <button class="tab-btn" data-filter="bound">Ekli (Tümü)</button>
            <button class="tab-btn" data-filter="default">Varsayılan</button>
            <button class="tab-btn" data-filter="user">Senin Eklediklerin</button>
            <button class="tab-btn" data-filter="unbound">Atanmamışlar</button>
        </div>
        <div class="tools-right">
            <button id="btnExport" class="btn-secondary">Dışa Aktar</button>
            <button id="btnImport" class="btn-secondary">İçe Aktar</button>
            <button id="btnReset" class="btn-remove">Varsayılana Sıfırla</button>
            <button id="btnAuto">Otomatik Ata</button>
        </div>
    </div>
    <div class="stats-bar">
        <span id="stats"></span>
        <span id="pageInfo"></span>
    </div>
    <table>
        <thead>
            <tr>
                <th>Türkçe Açıklama / Komut</th>
                <th>Durum / Kaynak</th>
                <th>Kısayol (Tıkla ve Bas)</th>
                <th>When (Opsiyonel)</th>
                <th>İşlem</th>
            </tr>
        </thead>
        <tbody id="cmdBody"></tbody>
    </table>
    <div class="pagination">
        <button id="btnPrev" class="btn-secondary">← Önceki</button>
        <span id="pageLabel" style="font-size:12px;"></span>
        <button id="btnNext" class="btn-secondary">Sonraki →</button>
    </div>

<script>
    const vscode = acquireVsCodeApi();
    let allItems = ${dataJson};
    let currentFilter = 'all';
    let searchQuery = '';
    let currentPage = 1;
    const pageSize = 100;

    function getFiltered() {
        const q = searchQuery.toLowerCase();
        const filtered = allItems.filter(item => {
            if (currentFilter === 'bound' && !item.isBound) return false;
            if (currentFilter === 'default' && item.source !== 'default') return false;
            if (currentFilter === 'user' && item.source !== 'user') return false;
            if (currentFilter === 'unbound' && item.isBound) return false;
            if (q && !item.command.toLowerCase().includes(q) && !item.label.toLowerCase().includes(q)) return false;
            return true;
        });
        filtered.sort((a, b) => Number(b.isBound) - Number(a.isBound));
        return filtered;
    }

    function render() {
        const tbody = document.getElementById('cmdBody');
        const filtered = getFiltered();
        const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
        if (currentPage > totalPages) currentPage = totalPages;

        const start = (currentPage - 1) * pageSize;
        const pageItems = filtered.slice(start, start + pageSize);

        const defaultCount = allItems.filter(i => i.source === 'default').length;
        const userCount = allItems.filter(i => i.source === 'user').length;
        const unboundCount = allItems.filter(i => !i.isBound).length;

        document.getElementById('stats').textContent =
            \`Toplam: \${allItems.length} • Varsayılan: \${defaultCount} • Senin Eklediklerin: \${userCount} • Atanmamış: \${unboundCount}\`;
        document.getElementById('pageInfo').textContent =
            \`Filtrelenen: \${filtered.length} komut\`;
        document.getElementById('pageLabel').textContent =
            \`Sayfa \${currentPage} / \${totalPages}\`;

        document.getElementById('btnPrev').disabled = currentPage <= 1;
        document.getElementById('btnNext').disabled = currentPage >= totalPages;

        tbody.innerHTML = pageItems.map(item => \`
            <tr data-cmd="\${item.command}" data-source="\${item.source}" data-key="\${item.key}">
                <td>
                    <div class="cmd-tr">\${item.label}</div>
                    <div class="cmd-id">\${item.command}</div>
                </td>
                <td>
                    \${item.isBound
                        ? \`<span class="badge \${item.source === 'default' ? 'badge-default' : ''}">\${item.key}</span><span class="source-tag">\${item.source === 'default' ? 'VS Code Varsayılan' : 'Kullanıcı'}</span>\`
                        : '<span style="opacity:0.5;">Atanmamış</span>'}
                </td>
                <td>
                    <input type="text" class="key-input" value="\${item.key}" placeholder="Tuşlara basın..." readonly />
                </td>
                <td>
                    <input type="text" class="when-input" placeholder="editorTextFocus" />
                </td>
                <td>
                    <div class="actions">
                        <button class="btn-save">\${item.isBound ? 'Değiştir' : 'Ata'}</button>
                        \${item.isBound ? '<button class="btn-remove">Kaldır</button>' : ''}
                    </div>
                </td>
            </tr>
        \`).join('');

        bindRowEvents();
    }

    function bindRowEvents() {
        document.querySelectorAll('.key-input').forEach(input => {
            input.addEventListener('keydown', e => {
                e.preventDefault();
                const parts = [];
                if (e.ctrlKey) parts.push('ctrl');
                if (e.shiftKey) parts.push('shift');
                if (e.altKey) parts.push('alt');
                const key = e.key.toLowerCase();
                if (!['control', 'shift', 'alt', 'meta'].includes(key)) {
                    parts.push(key === ' ' ? 'space' : key);
                    input.value = parts.join('+');
                }
            });
        });

        document.querySelectorAll('.btn-save').forEach(btn => {
            btn.addEventListener('click', () => {
                const tr = btn.closest('tr');
                const command = tr.getAttribute('data-cmd');
                const key = tr.querySelector('.key-input').value.trim();
                const when = tr.querySelector('.when-input').value.trim();
                if (!key) return;
                vscode.postMessage({ type: 'saveKeybind', command, key, when });
            });
        });

        document.querySelectorAll('.btn-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const tr = btn.closest('tr');
                const command = tr.getAttribute('data-cmd');
                const source = tr.getAttribute('data-source');
                const key = tr.getAttribute('data-key');
                vscode.postMessage({ type: 'removeKeybind', command, source, key });
            });
        });
    }

    document.getElementById('search').addEventListener('input', e => {
        searchQuery = e.target.value;
        currentPage = 1;
        render();
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            currentPage = 1;
            render();
        });
    });

    document.getElementById('btnPrev').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            render();
        }
    });

    document.getElementById('btnNext').addEventListener('click', () => {
        currentPage++;
        render();
    });

    document.getElementById('btnExport').addEventListener('click', () => {
        vscode.postMessage({ type: 'exportJson' });
    });

    document.getElementById('btnImport').addEventListener('click', () => {
        vscode.postMessage({ type: 'importJson' });
    });

    document.getElementById('btnReset').addEventListener('click', () => {
        vscode.postMessage({ type: 'resetDefaults' });
    });

    document.getElementById('btnAuto').addEventListener('click', () => {
        const keys = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('');
        const used = new Set(allItems.filter(i => i.isBound).map(i => i.key.toLowerCase()));
        const available = keys.map(k => 'ctrl+alt+' + k).filter(k => !used.has(k));

        const unboundVisible = Array.from(document.querySelectorAll('#cmdBody tr'))
            .filter(tr => {
                const cmd = tr.getAttribute('data-cmd');
                const found = allItems.find(i => i.command === cmd);
                return found && !found.isBound;
            })
            .slice(0, available.length);

        const assignments = unboundVisible.map((tr, i) => ({
            command: tr.getAttribute('data-cmd'),
            key: available[i]
        }));

        if (assignments.length > 0) {
            vscode.postMessage({ type: 'autoAssignAll', assignments });
        }
    });

    window.addEventListener('message', event => {
        if (event.data.type === 'refresh') {
            allItems = event.data.items;
            render();
        }
    });

    render();
</script>
</body>
</html>`;
}
function deactivate() { }
//# sourceMappingURL=extension.js.map