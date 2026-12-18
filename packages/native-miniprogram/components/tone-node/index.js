"use strict";

const { renderChartToWxCanvas } = require("../../src/charts-canvas.js");

const registerComponent =
  typeof globalThis !== "undefined" && typeof globalThis.Component === "function"
    ? globalThis.Component
    : () => {};

registerComponent({
  options: {
    styleIsolation: "apply-shared",
    multipleSlots: false,
  },

  properties: {
    node: {
      type: Object,
      value: null,
    },
    theme: {
      type: String,
      value: "light",
    },
    isStreaming: {
      type: Boolean,
      value: false,
    },
  },

  lifetimes: {
    ready() {
      this._scheduleChartDraw();
    },
  },

  observers: {
    "node, theme"() {
      this._scheduleChartDraw();
    },
  },

  methods: {
    _emitUp(name, detail) {
      this.triggerEvent(name, detail, { bubbles: true, composed: true });
    },

    _scheduleChartDraw() {
      const node = this.properties.node;
      if (!node || !node.isChartCanvas) return;
      void renderChartToWxCanvas(this, "#tone-chart-canvas", node.type, node.props || {}, {
        theme: this.properties.theme || "light",
      });
    },

    _dispatchEvent(eventName, eventPayload = {}, extra = {}) {
      const node = this.properties.node;
      if (!node) return;
      const bindings = (node.on && node.on[eventName]) || [];
      this._emitUp("nodeaction", {
        elementKey: node.id,
        nodeKey: node.nodeKey,
        eventName,
        bindings,
        eventPayload,
        ...extra,
      });
    },

    _emitInput(bindProp, value, eventName = "change") {
      const node = this.properties.node;
      if (!node) return;
      const statePath = node.binds && node.binds[bindProp];
      const bindings = (node.on && node.on[eventName]) || [];
      this._emitUp("nodeinput", {
        elementKey: node.id,
        nodeKey: node.nodeKey,
        statePath: statePath || null,
        value,
        eventName,
        bindings,
      });
    },

    _emitUi(patch) {
      const node = this.properties.node;
      if (!node) return;
      this._emitUp("nodeui", { nodeKey: node.nodeKey, patch });
    },

    // ── Generic & Layout Actions ───────────────────────────────────────────
    onPress() {
      const node = this.properties.node;
      if (node && node.type === "Button" && node.props && node.props.type === "submit") {
        this._dispatchEvent("press", {}, { validateFormId: null });
        return;
      }
      this._dispatchEvent("press", {});
    },

    onToggleCollapsible() {
      const node = this.properties.node;
      if (!node) return;
      const nextOpen = !(node.props && node.props.open);
      if (node.binds && node.binds.open) {
        this._emitInput("open", nextOpen, "change");
      } else {
        this._emitUi({ open: nextOpen });
        this._dispatchEvent("change", { open: nextOpen });
      }
    },

    onDismiss() {
      this._emitUi({ dismissed: true });
      this._dispatchEvent("dismiss", { dismissed: true });
    },

    onStatusPrimary() {
      this._dispatchEvent("primaryAction", {});
    },

    onStatusSecondary() {
      this._dispatchEvent("secondaryAction", {});
    },

    // ── Form & Input Controls ──────────────────────────────────────────────
    onFormSubmit() {
      const node = this.properties.node;
      if (!node) return;
      this._dispatchEvent(
        "submit",
        { formId: node.props && node.props.formId },
        {
          validateFormId: node.id,
        }
      );
    },

    onFormReset() {
      this._dispatchEvent("reset", {});
    },

    onInput(e) {
      this._emitInput("value", e.detail ? e.detail.value : "", "change");
    },

    onClearInput() {
      this._emitInput("value", "", "clear");
    },

    onSwitchChange(e) {
      this._emitInput("checked", Boolean(e.detail && e.detail.value), "change");
    },

    onCheckboxTap() {
      const node = this.properties.node;
      if (!node || (node.props && node.props.disabled)) return;
      const next = !(node.props && node.props.checked);
      this._emitInput("checked", next, "change");
    },

    onSliderChange(e) {
      const val = Number(e.detail && e.detail.value);
      if (Number.isFinite(val)) {
        this._emitInput("value", val, "change");
      }
    },

    onColorInput(e) {
      const val = e.detail ? String(e.detail.value) : "";
      this._emitInput("value", val, "change");
    },

    onColorFormatTap(e) {
      const node = this.properties.node;
      if (!node || (node.props && node.props.disabled)) return;
      const fmt = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.format;
      if (fmt) {
        this._emitInput("format", fmt, "formatChange");
      }
    },

    onColorSwatchTap(e) {
      const node = this.properties.node;
      if (!node || (node.props && node.props.disabled)) return;
      const val = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.value;
      if (val) {
        this._emitInput("value", val, "change");
      }
    },

    onPickerChange(e) {
      const node = this.properties.node;
      if (!node) return;
      const idx = Number(e.detail && e.detail.value);
      const options = (node.props && node.props.options) || [];
      const selected = options[idx];
      if (selected && !selected.disabled) {
        this._emitInput("value", selected.value, "change");
      }
    },

    onSegmentTap(e) {
      const { value, disabled } = e.currentTarget.dataset;
      if (disabled) return;
      const node = this.properties.node;
      if (node && node.binds && node.binds.value) {
        this._emitInput("value", value, "change");
      } else {
        this._emitUi({ value });
        this._dispatchEvent("change", { value });
      }
    },

    // ── Navigation ─────────────────────────────────────────────────────────
    onTabTap(e) {
      const { value, disabled } = e.currentTarget.dataset;
      if (disabled) return;
      const node = this.properties.node;
      if (node && node.binds && node.binds.value) {
        this._emitInput("value", value, "change");
      } else {
        this._emitUi({ value });
        this._dispatchEvent("change", { value });
      }
    },

    onAccordionTap(e) {
      const { id, disabled } = e.currentTarget.dataset;
      if (disabled) return;
      const node = this.properties.node;
      if (!node) return;
      const current = (node.props && node.props.openValues) || [];
      const isMultiple = node.props && node.props.type === "multiple";
      let next;
      if (current.includes(id)) {
        next = current.filter((v) => v !== id);
      } else {
        next = isMultiple ? [...current, id] : [id];
      }
      if (node.binds && node.binds.value) {
        this._emitInput("value", next, "change");
      } else {
        this._emitUi({ value: next });
        this._dispatchEvent("change", { value: next });
      }
    },

    onBreadcrumbTap(e) {
      const { href, label, current, ellipsis } = e.currentTarget.dataset;
      if (current || ellipsis) return;
      this._dispatchEvent("navigate", { to: href || label, label });
    },

    // ── Data Display & Virtual Scroll ──────────────────────────────────────
    onTableSearch(e) {
      const val = e.detail ? e.detail.value : "";
      this._emitUi({ searchValue: val, page: 1 });
    },

    onTableSort(e) {
      const { key } = e.currentTarget.dataset;
      const node = this.properties.node;
      const prev = node && node.props && node.props.sort;
      const direction = prev && prev.key === key && prev.direction === "asc" ? "desc" : "asc";
      this._emitUi({ sort: { key, direction } });
      this._dispatchEvent("sortChange", { key, direction });
    },

    onTablePrevPage() {
      const node = this.properties.node;
      const page = Math.max(1, Number((node && node.props && node.props.page) || 1) - 1);
      this._emitUi({ page });
      this._dispatchEvent("pageChange", { page });
    },

    onTableNextPage() {
      const node = this.properties.node;
      const total = Number((node && node.props && node.props.totalPages) || 1);
      const page = Math.min(total, Number((node && node.props && node.props.page) || 1) + 1);
      this._emitUi({ page });
      this._dispatchEvent("pageChange", { page });
    },

    onTableRowTap(e) {
      const { rowkey, index } = e.currentTarget.dataset;
      this._dispatchEvent("rowPress", { rowKey: rowkey, index: Number(index) });
    },

    onVirtualScroll(e) {
      const scrollTop = Number(e.detail && e.detail.scrollTop);
      if (Number.isFinite(scrollTop)) {
        this._emitUi({ scrollTop });
      }
    },

    onCodeTabTap(e) {
      const idx = Number(e.currentTarget.dataset.index);
      if (Number.isFinite(idx)) this._emitUi({ activeTabIndex: idx });
    },

    onCodeExpandToggle() {
      const node = this.properties.node;
      const expanded = !(node && node.props && node.props.expanded);
      this._emitUi({ expanded });
    },

    onCopyCode() {
      const node = this.properties.node;
      const code = (node && node.props && node.props.rawCode) || "";
      const wxApi = typeof globalThis !== "undefined" ? globalThis.wx : null;
      if (wxApi && typeof wxApi.setClipboardData === "function") {
        wxApi.setClipboardData({ data: code });
      }
      this._dispatchEvent("copy", { length: code.length });
    },

    // ── Charts ─────────────────────────────────────────────────────────────
    onChartViewToggle(e) {
      const { view } = e.currentTarget.dataset;
      this._emitUi({ view });
      this._dispatchEvent("viewChange", { view });
    },

    // ── Overlays ───────────────────────────────────────────────────────────
    onOverlayBackdropTap() {
      const node = this.properties.node;
      if (
        !node ||
        !node.props ||
        node.props.closeOnBackdropClick === false ||
        node.props.closeDisabled
      ) {
        return;
      }
      this.onOverlayClose();
    },

    onOverlayClose() {
      const node = this.properties.node;
      if (!node) return;
      if (node.binds && node.binds.open) {
        this._emitInput("open", false, "close");
      } else {
        this._dispatchEvent("close", { open: false });
      }
    },

    onConfirmDialogConfirm() {
      this._dispatchEvent("confirm", { confirmed: true });
    },

    onConfirmDialogCancel() {
      const node = this.properties.node;
      if (node && node.binds && node.binds.open) {
        this._emitInput("open", false, "cancel");
      } else {
        this._dispatchEvent("cancel", { confirmed: false });
      }
    },

    // ── AI Components ──────────────────────────────────────────────────────
    onToggleSources() {
      const node = this.properties.node;
      this._emitUi({ expanded: !(node && node.props && node.props.expanded) });
    },

    onSelectSource(e) {
      const { id, url, title } = e.currentTarget.dataset;
      this._dispatchEvent("selectSource", { id, url, title });
    },

    onSelectDiffFile(e) {
      const { id } = e.currentTarget.dataset;
      this._emitUi({ activeFileId: id });
    },

    onDiffAcceptHunk(e) {
      this._dispatchEvent("acceptHunk", { hunkId: e.currentTarget.dataset.id });
    },

    onDiffRejectHunk(e) {
      this._dispatchEvent("rejectHunk", { hunkId: e.currentTarget.dataset.id });
    },

    onToggleToolExpand() {
      const node = this.properties.node;
      this._emitUi({ expanded: !(node && node.props && node.props.expanded) });
    },

    onApproveAction() {
      this._dispatchEvent("approve", { approved: true });
    },

    onRejectAction() {
      this._dispatchEvent("reject", { approved: false });
    },

    onCancelAction() {
      this._dispatchEvent("cancel", {});
    },

    onRetryAction() {
      this._dispatchEvent("retry", {});
    },

    onTogglePlanStep(e) {
      this._dispatchEvent("toggleStep", { id: e.currentTarget.dataset.id });
    },

    onOpenContextTray() {
      this._dispatchEvent("openTray", {});
    },

    onToggleContextItem(e) {
      const { id, enabled } = e.currentTarget.dataset;
      this._dispatchEvent("toggleItem", { id, enabled: !enabled });
    },

    onCompactContext() {
      this._dispatchEvent("compact", {});
    },

    onPruneContext() {
      this._dispatchEvent("prune", {});
    },

    onNoop() {},
  },
});
