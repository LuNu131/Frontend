<template>
  <div class="app-container">
    <aside
      class="sidebar glass-panel"
      :class="{ 'sidebar-open': isSidebarOpen }"
    >
      <div class="logo-area">
        <h1 class="text-gradient">EchoMMO</h1>
        <button class="close-btn mobile-only" @click="isSidebarOpen = false">
          ✖
        </button>
      </div>

      <nav class="nav-links">
        <router-link to="/" class="nav-item" @click="closeNav"
          ><i class="fas fa-home"></i> {{ $t("menu.home") }}</router-link
        >
        <router-link to="/game" class="nav-item" @click="closeNav"
          ><i class="fas fa-gamepad"></i> {{ $t("menu.game") }}</router-link
        >
        <router-link to="/inventory" class="nav-item" @click="closeNav"
          ><i class="fas fa-briefcase"></i>
          {{ $t("menu.inventory") }}</router-link
        >
        <router-link to="/market" class="nav-item" @click="closeNav"
          ><i class="fas fa-store"></i> {{ $t("menu.market") }}</router-link
        >
        <router-link to="/friends" class="nav-item" @click="closeNav"
          ><i class="fas fa-users"></i> {{ $t("menu.friends") }}</router-link
        >
        <router-link to="/leaderboard" class="nav-item" @click="closeNav"
          ><i class="fas fa-trophy"></i> {{ $t("menu.rank") }}</router-link
        >

        <router-link
          to="/admin"
          v-if="authStore.user?.role === 'ADMIN'"
          class="nav-item admin-link"
          @click="closeNav"
        >
          <i class="fas fa-cogs"></i> {{ $t("menu.admin") }}
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <button class="lang-btn" @click="toggleLang">
          <i class="fas fa-globe"></i> {{ $i18n.locale.toUpperCase() }}
        </button>

        <button class="logout-btn" @click="authStore.logout">
          <i class="fas fa-sign-out-alt"></i> {{ $t("menu.logout") }}
        </button>
      </div>
    </aside>

    <div
      class="overlay mobile-only"
      v-if="isSidebarOpen"
      @click="isSidebarOpen = false"
    ></div>

    <main class="main-content">
      <div class="mobile-header mobile-only">
        <button @click="isSidebarOpen = true" class="menu-btn">
          <i class="fas fa-bars"></i>
        </button>
        <span class="text-gradient">EchoMMO</span>
        <div style="width: 30px"></div>
      </div>
      <slot></slot>
    </main>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/authStore";
import { useI18n } from "vue-i18n";

const authStore = useAuthStore();
const { locale } = useI18n();
const isSidebarOpen = ref(false);

const closeNav = () => {
  if (window.innerWidth <= 768) isSidebarOpen.value = false;
};

const toggleLang = () => {
  const newLang = locale.value === "vi" ? "en" : "vi";
  locale.value = newLang;
  localStorage.setItem("user_lang", newLang); // Lưu ngôn ngữ
};
</script>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  padding: 20px;
  display: flex;
  flex-direction: column;
  z-index: 1000;
  background: rgba(15, 23, 42, 0.95);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s ease;
}

.logo-area {
  margin-bottom: 30px;
  font-size: 1.8em;
  font-weight: bold;
  letter-spacing: 2px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-links {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  padding: 12px 15px;
  color: #bdc3c7;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: 0.2s;
}
.nav-item i {
  width: 25px;
  text-align: center;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: rgba(66, 185, 131, 0.15);
  color: #42b983;
  box-shadow: 0 0 10px rgba(66, 185, 131, 0.1);
}
.admin-link {
  color: #e74c3c;
}
.admin-link:hover,
.admin-link.router-link-active {
  background: rgba(231, 76, 60, 0.15);
  color: #ff6b6b;
}

/* FOOTER */
.sidebar-footer {
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  gap: 10px;
}
.lang-btn,
.logout-btn {
  flex: 1;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: #ccc;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.lang-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}
.logout-btn:hover {
  background: rgba(231, 76, 60, 0.2);
  border-color: #e74c3c;
  color: #e74c3c;
}

/* MAIN CONTENT */
.main-content {
  flex: 1;
  margin-left: 260px;
  padding: 20px;
  transition: margin 0.3s;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
    padding-top: 70px;
  }
  .sidebar {
    transform: translateX(-100%);
    width: 80%;
  }
  .sidebar-open {
    transform: translateX(0);
  }
  .overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 999;
    backdrop-filter: blur(3px);
  }

  .mobile-header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 60px;
    background: rgba(15, 23, 42, 0.95);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    z-index: 900;
    border-bottom: 1px solid #333;
    box-sizing: border-box;
  }
  .menu-btn,
  .close-btn {
    background: none;
    border: none;
    color: white;
    font-size: 1.5em;
  }
}
</style>
