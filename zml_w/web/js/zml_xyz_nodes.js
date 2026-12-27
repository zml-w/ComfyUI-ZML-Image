// custom_nodes/ComfyUI-ZML-Image/zml_w/web/js/zml_xyz_nodes.js

import { app } from "/scripts/app.js";

// ============================== ZML_XY_LoRA_Loader_V4 动态控件显示 ==============================
// 1. 后端固定声明了 LoRA_1 ~ LoRA_30 共 30 个 LoRA 选择框，
//    前端根据「LoRA数量」控件的值动态显示/隐藏对应数量的 LoRA 选择框。
// 2. 根据「权重对比」开关在「权重模式」和「提示词模式」之间切换：
//    权重模式显示 LoRA权重数量/权重起始值/权重结束值；
//    提示词模式显示 LoRA权重/多行变量提示词。
const ZML_DYNAMIC_LORA_MAX = 30;

app.registerExtension({
    name: "ZML.XY.LoRADynamicSlots",
    async beforeRegisterNodeDef(nodeType, nodeData, app) {
        if (nodeData.name !== "ZML_XY_LoRA_Loader_V4") return;

        const origOnNodeCreated = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function () {
            const r = origOnNodeCreated ? origOnNodeCreated.apply(this, arguments) : undefined;
            const node = this;
            // 延迟执行，确保节点及所有控件完全初始化
            setTimeout(() => {
                try {
                    bindDynamicLoraSlots(node);
                } catch (e) { console.error("ZML_XY_LoRA_Loader_V4 init error:", e); }
            }, 0);
            return r;
        };

        const origOnConfigure = nodeType.prototype.onConfigure;
        nodeType.prototype.onConfigure = function () {
            const r = origOnConfigure ? origOnConfigure.apply(this, arguments) : undefined;
            // 工作流加载完成后，按保存的控件值恢复显示
            try {
                bindDynamicLoraSlots(this);
            } catch (e) { console.error("ZML_XY_LoRA_Loader_V4 configure error:", e); }
            return r;
        };

        function bindDynamicLoraSlots(node) {
            const widgets = node.widgets || [];
            const countWidget = widgets.find(w => w.name === "LoRA数量");
            if (!countWidget) return;

            const refreshLayout = (allowShrink = true) => {
                if (allowShrink) {
                    node.size = node.computeSize(node.size);
                } else {
                    // 切换模式时不自动缩小，仅在控件需要更多空间时增大
                    const needed = node.computeSize();
                    if (needed[0] > node.size[0]) node.size[0] = needed[0];
                    if (needed[1] > node.size[1]) node.size[1] = needed[1];
                }
                app.graph?.setDirtyCanvas(true, true);
            };

            const applyLoraVisibility = () => {
                const raw = parseInt(countWidget.value, 10);
                const count = Math.max(1, Math.min(ZML_DYNAMIC_LORA_MAX, Number.isFinite(raw) ? raw : 1));
                for (let i = 1; i <= ZML_DYNAMIC_LORA_MAX; i++) {
                    const w = widgets.find(w => w.name === `LoRA_${i}`);
                    if (w) w.hidden = i > count;
                }
            };

            const weightWidget = widgets.find(w => w.name === "权重对比");
            const weightModeNames = ["LoRA权重数量", "权重起始值", "权重结束值"];
            const promptModeNames = ["LoRA权重", "多行变量提示词"];
            const applyModeVisibility = () => {
                if (!weightWidget) return;
                const weightMode = !!weightWidget.value;
                for (const w of widgets) {
                    if (weightModeNames.includes(w.name)) {
                        w.hidden = !weightMode;
                    } else if (promptModeNames.includes(w.name)) {
                        w.hidden = weightMode;
                    }
                }
            };

            const applyAll = (allowShrink = true) => {
                applyLoraVisibility();
                applyModeVisibility();
                refreshLayout(allowShrink);
            };

            if (!countWidget.__zml_dynamic_lora_hooked) {
                countWidget.__zml_dynamic_lora_hooked = true;
                const origCb = countWidget.callback;
                countWidget.callback = function () {
                    const res = origCb ? origCb.apply(this, arguments) : undefined;
                    applyAll(true);
                    return res;
                };
            }
            if (weightWidget && !weightWidget.__zml_weight_mode_hooked) {
                weightWidget.__zml_weight_mode_hooked = true;
                const origCb = weightWidget.callback;
                weightWidget.callback = function () {
                    const res = origCb ? origCb.apply(this, arguments) : undefined;
                    // 切换模式不自动缩小尺寸
                    applyAll(false);
                    return res;
                };
            }
            applyAll(true);
        }
    }
});
