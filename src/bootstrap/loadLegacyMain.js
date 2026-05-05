/**
 * 在 Vue 将 DOM 注入后再执行原 main.js，避免 querySelector 拿不到节点。
 * 防 HMR/重复挂载导致重复绑定。
 */
export function loadLegacyMain() {
  if (typeof window !== "undefined" && window.__HZ_LEGACY_MAIN_LOADED) {
    return Promise.resolve();
  }
  if (typeof window !== "undefined") {
    window.__HZ_LEGACY_MAIN_LOADED = true;
  }
  return import("../../js/main.js");
}
