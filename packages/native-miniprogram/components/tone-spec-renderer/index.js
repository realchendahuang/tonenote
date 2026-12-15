"use strict";

const { createMiniProgramGenUIRuntime } = require("../../src/engine.js");
const { toneMiniProgramCatalog } = require("../../src/catalog.js");

function resolveMiniProgramTheme(themeProp) {
  if (themeProp === "dark" || themeProp === "light") return themeProp;
  const wxApi = typeof globalThis !== "undefined" ? globalThis.wx : null;
  if (wxApi) {
    try {
      if (typeof wxApi.getAppBaseInfo === "function") {
        const info = wxApi.getAppBaseInfo();
        if (info && info.theme === "dark") return "dark";
      } else if (typeof wxApi.getSystemInfoSync === "function") {
        const info = wxApi.getSystemInfoSync();
        if (info && info.theme === "dark") return "dark";
      }
    } catch {
      // Fallback to light
    }
  }
  return "light";
}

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
    spec: {
      type: Object,
      value: null,
    },
    patches: {
      type: Array,
      value: [],
    },
    state: {
      type: Object,
      value: null,
    },
    isStreaming: {
      type: Boolean,
      value: false,
    },
    theme: {
      type: String,
      value: "auto",
    },
    /**
     * Approval policy: `{ mode: "event" | "modal" | "deny", showBuiltinModal?: boolean }`
     * Destructive actions ALWAYS fail closed unless explicitly approved.
     */
    approval: {
      type: Object,
      value: null,
    },
    allowDestructiveWithoutApproval: {
      type: Boolean,
      value: false,
    },
    customCatalog: {
      type: Object,
      value: null,
    },
  },

  data: {
    renderTree: null,
    resolvedTheme: "light",
    pendingApproval: null,
    violationCount: 0,
  },

  lifetimes: {
    attached() {
      this._pendingResolvers = new Map();
      this._approvalSeq = 0;
      this._lastPatchCount = 0;
      const catalog = this.properties.customCatalog
        ? toneMiniProgramCatalog.extend(this.properties.customCatalog)
        : toneMiniProgramCatalog;

      this._runtime = createMiniProgramGenUIRuntime({
        spec: this.properties.spec || undefined,
        state: this.properties.state || undefined,
        isStreaming: Boolean(this.properties.isStreaming),
        catalog,
        allowDestructiveWithoutApproval: Boolean(this.properties.allowDestructiveWithoutApproval),
        onStateChange: (nextState, changes) => {
          this.triggerEvent("statechange", { state: nextState, changes });
        },
        onApprovalRequired: (request) => this._requestHumanApproval(request),
      });

      this.setData({ resolvedTheme: resolveMiniProgramTheme(this.properties.theme) });
      this._commitCompile();
    },

    detached() {
      if (this._pendingResolvers) {
        for (const [, resolve] of this._pendingResolvers.entries()) {
          resolve({ approved: false, reason: "Component detached (fail-closed)." });
        }
        this._pendingResolvers.clear();
      }
    },
  },

  observers: {
    "spec, isStreaming"(nextSpec, nextStreaming) {
      if (!this._runtime || !nextSpec) return;
      this._runtime.setSpec(nextSpec, {
        isStreaming: Boolean(nextStreaming),
        externalState: this.properties.state || undefined,
      });
      this._commitCompile();
    },

    patches(nextPatches) {
      if (!this._runtime || !Array.isArray(nextPatches) || nextPatches.length === 0) return;
      const delta = nextPatches.slice(this._lastPatchCount);
      if (delta.length === 0) return;
      this._lastPatchCount = nextPatches.length;
      this._runtime.applyPatches(delta);
      this._commitCompile();
    },

    theme(nextTheme) {
      this.setData({ resolvedTheme: resolveMiniProgramTheme(nextTheme) });
    },
  },

  methods: {
    _commitCompile() {
      if (!this._runtime) return;
      const compiled = this._runtime.compile();
      const diff = compiled.setDataDiff;
      const keys = Object.keys(diff);
      if (keys.length > 0) {
        this.setData({
          ...diff,
          violationCount: compiled.violations.length,
        });
      }
      if (compiled.violations.length > 0) {
        this.triggerEvent("validationerror", { violations: compiled.violations });
      }
    },

    _requestHumanApproval(request) {
      const cfg = this.properties.approval || {};
      if (cfg.mode === "deny") {
        return Promise.resolve({ approved: false, reason: "Denied by approval policy." });
      }
      this._approvalSeq += 1;
      const requestId = `tone_appr_${this._approvalSeq}`;
      const enriched = { ...request, requestId };

      return new Promise((resolve) => {
        this._pendingResolvers.set(requestId, resolve);
        this.triggerEvent("approvalrequest", enriched);
        if (cfg.showBuiltinModal !== false) {
          this.setData({ pendingApproval: enriched });
        }
      });
    },

    resolveApproval(requestId, approved, reason) {
      if (!this._pendingResolvers || !this._pendingResolvers.has(requestId)) return false;
      const resolve = this._pendingResolvers.get(requestId);
      this._pendingResolvers.delete(requestId);
      if (this.data.pendingApproval && this.data.pendingApproval.requestId === requestId) {
        this.setData({ pendingApproval: null });
      }
      resolve({ approved: approved === true, reason });
      return true;
    },

    onApprovePendingApproval() {
      if (!this.data.pendingApproval) return;
      this.resolveApproval(this.data.pendingApproval.requestId, true, "user_confirmed");
    },

    onRejectPendingApproval() {
      if (!this.data.pendingApproval) return;
      this.resolveApproval(this.data.pendingApproval.requestId, false, "user_rejected");
    },

    async onNodeInput(e) {
      if (!this._runtime) return;
      const { statePath, value, eventName, bindings, elementKey } = e.detail || {};
      if (typeof statePath === "string" && statePath.startsWith("/")) {
        await this._runtime.setState(statePath, value);
      }
      if (Array.isArray(bindings)) {
        for (const binding of bindings) {
          const result = await this._runtime.dispatchAction(binding, {
            eventPayload: { value },
            elementKey,
            eventName: eventName || "change",
          });
          this.triggerEvent("action", result);
        }
      }
      this._commitCompile();
    },

    async onNodeAction(e) {
      if (!this._runtime) return;
      const { bindings, eventName, elementKey, eventPayload, validateFormId } = e.detail || {};
      if (Array.isArray(bindings) && bindings.length > 0) {
        for (const binding of bindings) {
          const result = await this._runtime.dispatchAction(binding, {
            eventPayload: eventPayload || {},
            elementKey,
            eventName: eventName || "press",
            validateFormId,
          });
          this.triggerEvent("action", result);
        }
      } else {
        this.triggerEvent("action", {
          ok: true,
          action: eventName || "event",
          elementKey,
          params: eventPayload || {},
        });
      }
      this._commitCompile();
    },

    onNodeUi(e) {
      if (!this._runtime) return;
      const { nodeKey, patch } = e.detail || {};
      if (typeof nodeKey === "string" && patch) {
        this._runtime.setLocalUiState(nodeKey, patch);
        this._commitCompile();
      }
    },

    // Public imperative methods for host page via `this.selectComponent()`
    pushChunk(chunk) {
      if (!this._runtime) return null;
      const res = this._runtime.pushChunk(chunk);
      this._commitCompile();
      return res;
    },

    finishStream() {
      if (!this._runtime) return null;
      const res = this._runtime.finishStream();
      this._commitCompile();
      return res;
    },

    applyPatches(patches) {
      if (!this._runtime) return null;
      const res = this._runtime.applyPatches(patches);
      this._commitCompile();
      return res;
    },

    getState(pointer) {
      return this._runtime ? this._runtime.getState(pointer) : undefined;
    },

    async setState(pointer, value) {
      if (!this._runtime) return;
      await this._runtime.setState(pointer, value);
      this._commitCompile();
    },

    validateForm(formElementId) {
      if (!this._runtime) return { valid: true, errors: {}, errorList: [] };
      const res = this._runtime.validateForm(formElementId);
      this._commitCompile();
      return res;
    },

    getMetrics() {
      return this._runtime ? this._runtime.getMetrics() : null;
    },
  },
});
