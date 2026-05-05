<template>
  <header class="top-nav">
    <a class="brand" href="#" aria-label="华舟海洋 HUAZHOU OCEAN">
      <img
        class="brand-logo"
        src="/assets/logo-huazhou.png"
        alt="华舟海洋 HUAZHOU OCEAN"
        width="350"
        height="60"
      />
    </a>
    <nav class="top-modules" aria-label="主导航">
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
        <span>工作台</span>
      </div>
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
        <span>智能调度</span>
      </div>
      <div class="top-module active">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        <span>船舶管理</span>
      </div>
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>
        <span>业务中台</span>
      </div>
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
        <span>平台管理</span>
      </div>
      <div class="top-module msg-dot">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
        <span>消息中心</span>
      </div>
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.64l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.64l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.64l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
        <span>系统管理</span>
      </div>
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z"/></svg>
        <span>智慧运营</span>
      </div>
      <div class="top-module">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
        <span>工作流程</span>
      </div>
    </nav>
    <div class="top-user">
      <span>管理员</span>
      <div class="avatar" aria-hidden="true">管</div>
    </div>
  </header>

  <div class="shell">
    <aside class="sidebar" aria-label="侧栏导航">
      <div class="sidebar-group" id="sidebar-group-equipment" data-group="equipment">
        <div class="sidebar-parent" role="button" tabindex="0" aria-expanded="true" id="sidebar-parent-equipment">
          <span>设备管理</span>
          <span class="sidebar-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="sidebar-subnav" role="group" aria-label="设备管理子菜单">
          <div class="sidebar-subitem active" role="menuitem" tabindex="0" data-content="equipment">船舶信息管理</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="equipment-org">设备机构维护</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="repair">设备维修管理</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="maintenance">设备保养管理</div>
        </div>
      </div>
      <div class="sidebar-group collapsed" id="sidebar-group-supplies" data-group="supplies">
        <div class="sidebar-parent" role="button" tabindex="0" aria-expanded="false" id="sidebar-parent-supplies">
          <span>物资管理</span>
          <span class="sidebar-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="sidebar-subnav" role="group" aria-label="物资管理子菜单">
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="supplies" data-supplies-tab="stock">备件/物料管理</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="supplies" data-supplies-tab="purchase">备件/物料采购</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="placeholder">统计报表</div>
        </div>
      </div>
      <div class="sidebar-group collapsed" id="sidebar-group-energy" data-group="energy">
        <div class="sidebar-parent" role="button" tabindex="0" aria-expanded="false" id="sidebar-parent-energy">
          <span>能源管理</span>
          <span class="sidebar-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="sidebar-subnav" role="group" aria-label="能源管理子菜单">
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="placeholder">燃油管理</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="placeholder">节油统计</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="placeholder">用电管理</div>
        </div>
      </div>
      <div class="sidebar-group collapsed" id="sidebar-group-supplier" data-group="supplier">
        <div class="sidebar-parent" role="button" tabindex="0" aria-expanded="false" id="sidebar-parent-supplier">
          <span>供应商管理</span>
          <span class="sidebar-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="sidebar-subnav" role="group" aria-label="供应商管理子菜单">
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="placeholder">供应商档案管理</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="placeholder">供应商资质管理</div>
        </div>
      </div>
      <div class="sidebar-group collapsed" id="sidebar-group-shipdata" data-group="shipdata">
        <div class="sidebar-parent" role="button" tabindex="0" aria-expanded="false" id="sidebar-parent-shipdata">
          <span>船舶资料管理</span>
          <span class="sidebar-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="sidebar-subnav" role="group" aria-label="船舶资料管理子菜单">
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="ship">船舶基本信息管理</div>
        </div>
      </div>
      <div class="sidebar-group collapsed" id="sidebar-group-system" data-group="system">
        <div class="sidebar-parent" role="button" tabindex="0" aria-expanded="false" id="sidebar-parent-system">
          <span>系统相关配置</span>
          <span class="sidebar-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="sidebar-subnav" role="group" aria-label="系统相关配置子菜单">
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="system" data-system-tab="basic">基础数据维护</div>
          <div class="sidebar-subitem" role="menuitem" tabindex="0" data-content="system" data-system-tab="approval">审批流程</div>
        </div>
      </div>
    </aside>

    <main class="main" v-html="pageBodyHtml"></main>
  </div>
  <div v-html="modalsHtml" />
</template>

<script setup>
import { nextTick, onMounted } from "vue";
import pageBodyHtmlRaw from "./legacy/page-body.html?raw";
import modalsHtmlRaw from "./legacy/modals.html?raw";
import { loadLegacyMain } from "./bootstrap/loadLegacyMain.js";

const pageBodyHtml = pageBodyHtmlRaw;
const modalsHtml = modalsHtmlRaw;

onMounted(async () => {
  await nextTick();
  await loadLegacyMain();
});
</script>
