// In-plugin English / Spanish runtime translation for ComfyUI-ZML-Image.
// Native locales/nodeDefs cover node names, input/output labels and tooltips.
// This extension covers the remaining display-only text: menu categories,
// combo option labels, boolean on/off labels and placeholders.
import { app } from "/scripts/app.js";
import { UI_TEXT } from "./zml_english_data.js";
import { UI_TEXT_ES } from "./zml_spanish_data.js";
import { DOM_TEXT_EN, DOM_TEXT_ES } from "./zml_dom_text_data.js";

const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

// Texts used by the DOM UI of ZML_SelectTextV3 (read through its getText helper).
const SELECT_TEXT_V3 = {
    en: {
        title: "Select Text V3",
        separator: "Separator",
        newTextBox: "New Text Box",
        inputName: "Enter name...",
        inputContent: "Enter content...",
        lockDrag: "Lock/unlock text box order",
        titleWidth: "Name width",
        newFolder: "New Folder",
        moveOut: "Move out",
        deleteFolder: "Delete Folder",
        presetText: "Preset Text",
    },
    es: {
        title: "Seleccionar texto V3",
        separator: "Separador",
        newTextBox: "Nuevo cuadro de texto",
        inputName: "Introduce un nombre...",
        inputContent: "Introduce contenido...",
        lockDrag: "Bloquear/desbloquear orden de los cuadros de texto",
        titleWidth: "Ancho del nombre",
        newFolder: "Nueva carpeta",
        moveOut: "Mover fuera",
        deleteFolder: "Eliminar carpeta",
        presetText: "Texto preestablecido",
    },
};

function currentLanguage() {
    const lang = (typeof document !== "undefined" && document.documentElement.lang)
        || (typeof navigator !== "undefined" && navigator.language)
        || "en";
    return lang.toLowerCase().split("-")[0] === "es" ? "es" : "en";
}

function dictionary() {
    return currentLanguage() === "es" ? UI_TEXT_ES : UI_TEXT;
}

function translate(text) {
    if (typeof text !== "string" || !text) return text;
    const dict = dictionary();
    if (hasOwn(dict, text)) return dict[text];
    const trimmed = text.trim();
    if (trimmed !== text && hasOwn(dict, trimmed)) return dict[trimmed];
    return text;
}

function isZmlName(name) {
    return typeof name === "string" && name.toLowerCase().startsWith("zml");
}

function translateCategory(category) {
    if (typeof category !== "string" || !category) return category;
    return category.split("/").map(translate).join("/");
}

function translateWidget(widget) {
    if (!widget || !widget.options) return;
    const options = widget.options;
    if (!options.__zmlOriginals) {
        options.__zmlOriginals = { on: options.on, off: options.off, placeholder: options.placeholder };
    }
    const originals = options.__zmlOriginals;
    if (typeof originals.on === "string") options.on = translate(originals.on);
    if (typeof originals.off === "string") options.off = translate(originals.off);
    if (typeof originals.placeholder === "string") {
        options.placeholder = translate(originals.placeholder);
    } else if (widget.name && (options.multiline || widget.type === "customtext" || widget.type === "textarea")) {
        options.placeholder = translate(widget.name);
    }
    const values = options.values;
    if (Array.isArray(values) && typeof options.getOptionLabel !== "function") {
        options.getOptionLabel = (value) => translate(value);
    }
}

function applyNodeTranslation(node) {
    if (!node) return;
    const name = node.comfyClass || node.type;
    if (!isZmlName(name)) return;
    for (const input of node.inputs || []) {
        if (!input) continue;
        if (input.__zmlOriginalLabel === undefined) input.__zmlOriginalLabel = input.label ?? input.name;
        const label = input.__zmlOriginalLabel;
        if (typeof label !== "string") continue;
        const translated = translate(label);
        if (translated !== label) input.label = translated;
    }
    for (const widget of node.widgets || []) translateWidget(widget);
}

function translateRegisteredNodeTypes() {
    const registered = globalThis.LiteGraph?.registered_node_types;
    if (!registered) return;
    for (const [name, definition] of Object.entries(registered)) {
        if (!isZmlName(name) || !definition) continue;
        if (typeof definition.category === "string") {
            if (definition.__zmlOriginalCategory === undefined) definition.__zmlOriginalCategory = definition.category;
            definition.category = translateCategory(definition.__zmlOriginalCategory);
        }
    }
}

const zmlNodeDatas = new Set();

function translateNodeDataCategories() {
    for (const nodeData of zmlNodeDatas) {
        if (typeof nodeData.category !== "string") continue;
        if (nodeData.__zmlOriginalCategory === undefined) nodeData.__zmlOriginalCategory = nodeData.category;
        nodeData.category = translateCategory(nodeData.__zmlOriginalCategory);
    }
}

function translateExistingGraph() {
    const graph = app.graph;
    const nodes = graph?._nodes || graph?.nodes || [];
    for (const node of nodes) applyNodeTranslation(node);
}

const MANUAL_DOM_TEXT = {
    en: {
        "预设文本管理器": "Preset Text Manager",
        "添加/编辑预设": "Add / Edit Preset",
        "名称:": "Name:",
        "输入预设名称 (如: 人物描述)": "Enter preset name (e.g. character description)",
        "内容:": "Content:",
        "输入预设内容 (如: 1girl, solo, long hair, blue eyes)": "Enter preset content (e.g. 1girl, solo, long hair, blue eyes)",
        "保存/新增预设": "Save / Add Preset",
        "新建文件夹": "New Folder",
        "批量管理": "Batch Manage",
        "退出批量管理": "Exit Batch Manage",
        "现有预设": "Existing Presets",
        "关闭": "Close",
        "🎨 暂无预设文本，赶快添加一个吧！": "🎨 No preset text yet. Add one now!",
        "请输入预设名称！": "Please enter a preset name!",
        "已进入批量管理模式，点击预设项进行选择.": "Batch management mode enabled. Click presets to select them.",
        "已退出批量管理模式.": "Exited batch management mode.",
        "已取消预设编辑.": "Preset editing cancelled.",
        "请输入新文件夹的名称:": "Enter the new folder name:",
        "名称宽度": "Name Width",
        "文本宽度": "Text Width",
        "预设": "Presets",
        "输入名称...": "Enter name...",
        "输入文本": "Enter text",
        "批量添加 LoRA": "Batch Add LoRA",
        "＋ 添加 Lora": "＋ Add LoRA",
        "LoRA预设": "LoRA Presets",
        "暂无保存的预设": "No saved presets",
        "加载预设失败，暂无可用预设": "Failed to load presets; no presets available",
        "未命名预设": "Unnamed Preset",
        "保存文件夹内的LoRA预设": "Save LoRA presets in folder",
    },
    es: {
        "预设文本管理器": "Gestor de textos preestablecidos",
        "添加/编辑预设": "Añadir / Editar preestablecido",
        "名称:": "Nombre:",
        "输入预设名称 (如: 人物描述)": "Introduce el nombre del preestablecido (p. ej. descripción del personaje)",
        "内容:": "Contenido:",
        "输入预设内容 (如: 1girl, solo, long hair, blue eyes)": "Introduce el contenido del preestablecido (p. ej. 1girl, solo, long hair, blue eyes)",
        "保存/新增预设": "Guardar / Añadir preestablecido",
        "新建文件夹": "Nueva carpeta",
        "批量管理": "Gestión por lotes",
        "退出批量管理": "Salir de gestión por lotes",
        "现有预设": "Preestablecidos existentes",
        "关闭": "Cerrar",
        "🎨 暂无预设文本，赶快添加一个吧！": "🎨 Aún no hay textos preestablecidos. ¡Añade uno!",
        "请输入预设名称！": "¡Introduce un nombre para el preestablecido!",
        "已进入批量管理模式，点击预设项进行选择.": "Modo de gestión por lotes activado. Haz clic en los preestablecidos para seleccionarlos.",
        "已退出批量管理模式.": "Se ha salido del modo de gestión por lotes.",
        "已取消预设编辑.": "Edición del preestablecido cancelada.",
        "请输入新文件夹的名称:": "Introduce el nombre de la nueva carpeta:",
        "名称宽度": "Ancho del nombre",
        "文本宽度": "Ancho del texto",
        "预设": "Preestablecidos",
        "输入名称...": "Introduce un nombre...",
        "输入文本": "Introduce texto",
        "批量添加 LoRA": "Añadir LoRA por lotes",
        "＋ 添加 Lora": "＋ Añadir LoRA",
        "LoRA预设": "Preestablecidos de LoRA",
        "暂无保存的预设": "No hay preestablecidos guardados",
        "加载预设失败，暂无可用预设": "Error al cargar los preestablecidos; no hay ninguno disponible",
        "未命名预设": "Preestablecido sin nombre",
        "保存文件夹内的LoRA预设": "Guardar preestablecidos de LoRA en la carpeta",
    },
};

const DOM_TEXT = {
    en: { ...DOM_TEXT_EN, ...MANUAL_DOM_TEXT.en },
    es: { ...DOM_TEXT_ES, ...MANUAL_DOM_TEXT.es },
};

function domDictionary() {
    return currentLanguage() === "es" ? DOM_TEXT.es : DOM_TEXT.en;
}

function translateDomTextNode(node) {
    if (!node || !node.parentElement || !node.parentElement.closest("[class*='zml-']")) return;
    if (node.__zmlOriginalText === undefined || (node.__zmlLastApplied !== undefined && node.nodeValue !== node.__zmlLastApplied)) {
        node.__zmlOriginalText = node.nodeValue;
    }
    const raw = node.__zmlOriginalText;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const dict = domDictionary();
    const translated = hasOwn(dict, trimmed) ? raw.replace(trimmed, dict[trimmed]) : raw;
    node.__zmlLastApplied = translated;
    if (node.nodeValue !== translated) node.nodeValue = translated;
}

function translateDomAttributes(element) {
    if (!element || element.nodeType !== 1) return;
    if (!element.closest("[class*='zml-']")) return;
    for (const attr of ["placeholder", "title"]) {
        const current = element.getAttribute(attr);
        if (current === null) continue;
        const store = element.__zmlOriginalAttrs || (element.__zmlOriginalAttrs = {});
        const applied = element.__zmlAppliedAttrs || (element.__zmlAppliedAttrs = {});
        if (store[attr] === undefined || (applied[attr] !== undefined && current !== applied[attr])) store[attr] = current;
        const raw = store[attr];
        const trimmed = raw.trim();
        if (!trimmed) continue;
        const dict = domDictionary();
        const translated = hasOwn(dict, trimmed) ? raw.replace(trimmed, dict[trimmed]) : raw;
        applied[attr] = translated;
        if (current !== translated) element.setAttribute(attr, translated);
    }
}

function translateDomTree(root) {
    if (typeof document === "undefined" || !root || typeof document.createTreeWalker !== "function") return;
    if (root.nodeType === 3) {
        translateDomTextNode(root);
        return;
    }
    if (root.nodeType === 1) {
        translateDomAttributes(root);
        for (const element of root.querySelectorAll("[placeholder], [title]")) translateDomAttributes(element);
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateDomTextNode(node);
}

function startDomObserver() {
    if (typeof document === "undefined" || !document.body || typeof MutationObserver === "undefined") return;
    translateDomTree(document.body);
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.type === "childList") {
                for (const node of mutation.addedNodes) translateDomTree(node);
            } else if (mutation.type === "characterData") {
                translateDomTextNode(mutation.target);
            } else if (mutation.type === "attributes") {
                translateDomAttributes(mutation.target);
            }
        }
    });
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["placeholder", "title"],
    });
}

let lastLanguage = currentLanguage();

app.registerExtension({
    name: "ZML.Image.MultilingualI18n",
    beforeRegisterNodeDef(nodeType, nodeData) {
        if (!isZmlName(nodeData?.name)) return;
        zmlNodeDatas.add(nodeData);
        translateNodeDataCategories();
        const proto = nodeType?.prototype;
        if (!proto || proto.__zmlI18nHooked) return;
        proto.__zmlI18nHooked = true;
        if (nodeData.name === "ZML_SelectTextV3") {
            Object.defineProperty(proto, "getText", {
                configurable: true,
                get() { return this.__zmlGetText; },
                set(fn) {
                    this.__zmlGetText = (key) => {
                        const texts = SELECT_TEXT_V3[currentLanguage()] || SELECT_TEXT_V3.en;
                        if (hasOwn(texts, key)) return texts[key];
                        return typeof fn === "function" ? fn(key) : key;
                    };
                },
            });
        }
        const originalConfigure = proto.onConfigure;
        proto.onConfigure = function () {
            const result = originalConfigure ? originalConfigure.apply(this, arguments) : undefined;
            setTimeout(() => applyNodeTranslation(this), 0);
            return result;
        };
    },
    setup() {
        lastLanguage = currentLanguage();
        translateRegisteredNodeTypes();
        translateNodeDataCategories();
        translateExistingGraph();
        startDomObserver();
        setInterval(() => {
            const language = currentLanguage();
            if (language === lastLanguage) return;
            lastLanguage = language;
            translateRegisteredNodeTypes();
            translateNodeDataCategories();
            translateExistingGraph();
            if (typeof document !== "undefined" && document.body) translateDomTree(document.body);
        }, 1000);
    },
    nodeCreated(node) {
        setTimeout(() => applyNodeTranslation(node), 0);
    },
    loadedGraphNode(node) {
        setTimeout(() => applyNodeTranslation(node), 0);
    },
});
