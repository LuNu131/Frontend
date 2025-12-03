<template>
  <div class="dashboard">
    <div class="welcome-banner glass-panel">
      <div class="banner-content">
        <h1>{{ $t("menu.home") }}</h1>
        <p>
          Chào mừng
          <span class="highlight">{{ authStore.user?.username }}</span> trở lại
          thế giới EchoMMO.
        </p>
      </div>
      <div class="banner-actions">
        <span class="role-tag">{{ authStore.user?.role }}</span>
      </div>
    </div>

    <div class="menu-grid">
      <router-link
        to="/game"
        class="menu-card glass-panel hover-scale primary-glow"
      >
        <div class="icon-box"><i class="fas fa-dragon"></i></div>
        <h3>{{ $t("menu.game") }}</h3>
        <p>Săn quái, cày cấp và khám phá thế giới.</p>
      </router-link>

      <router-link
        to="/inventory"
        class="menu-card glass-panel hover-scale blue-glow"
      >
        <div class="icon-box"><i class="fas fa-dungeon"></i></div>
        <h3>{{ $t("menu.inventory") }}</h3>
        <p>Quản lý trang bị và vật phẩm.</p>
      </router-link>

      <router-link
        to="/market"
        class="menu-card glass-panel hover-scale gold-glow"
      >
        <div class="icon-box"><i class="fas fa-store-alt"></i></div>
        <h3>{{ $t("menu.market") }}</h3>
        <p>Giao dịch P2P và cửa hàng hệ thống.</p>
      </router-link>

      <router-link
        to="/friends"
        class="menu-card glass-panel hover-scale green-glow"
      >
        <div class="icon-box"><i class="fas fa-user-friends"></i></div>
        <h3>{{ $t("menu.friends") }}</h3>
        <p>Kết bạn và trò chuyện.</p>
      </router-link>

      <router-link
        to="/leaderboard"
        class="menu-card glass-panel hover-scale purple-glow"
      >
        <div class="icon-box"><i class="fas fa-chart-line"></i></div>
        <h3>{{ $t("menu.rank") }}</h3>
        <p>Vinh danh những anh hùng mạnh nhất.</p>
      </router-link>

      <router-link
        to="/admin"
        v-if="authStore.user?.role === 'ADMIN'"
        class="menu-card glass-panel hover-scale red-glow"
      >
        <div class="icon-box"><i class="fas fa-cogs"></i></div>
        <h3>{{ $t("menu.admin") }}</h3>
        <p>Khu vực quản trị viên.</p>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from "../stores/authStore";
const authStore = useAuthStore();
</script>

<style scoped>
.dashboard {
  max-width: 1000px;
  margin: 0 auto;
  padding-bottom: 50px;
}

.welcome-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px 40px;
  margin-bottom: 40px;
  background: linear-gradient(
    90deg,
    rgba(66, 185, 131, 0.2),
    rgba(30, 41, 59, 0.7)
  );
}
.banner-content h1 {
  margin: 0;
  font-size: 2.5em;
  text-transform: uppercase;
  letter-spacing: 2px;
}
.highlight {
  color: var(--primary);
  font-weight: bold;
  text-shadow: 0 0 10px var(--primary);
}
.role-tag {
  background: rgba(255, 255, 255, 0.1);
  padding: 5px 15px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.8em;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
}

.menu-card {
  text-decoration: none;
  color: var(--text-main);
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
}

.icon-box {
  font-size: 3.5em;
  margin-bottom: 15px;
  background: -webkit-linear-gradient(#eee, #333);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.5));
  transition: transform 0.3s;
}

.menu-card:hover .icon-box {
  transform: scale(1.2) rotate(5deg);
}

.menu-card h3 {
  margin: 10px 0;
  font-size: 1.5em;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.menu-card p {
  font-size: 0.9em;
  color: #95a5a6;
  margin: 0;
}

/* Glow Effects */
.primary-glow:hover {
  box-shadow: 0 0 25px rgba(66, 185, 131, 0.4);
  border-color: var(--primary);
}
.blue-glow:hover {
  box-shadow: 0 0 25px rgba(52, 152, 219, 0.4);
  border-color: #3498db;
}
.gold-glow:hover {
  box-shadow: 0 0 25px rgba(241, 196, 15, 0.4);
  border-color: #f1c40f;
}
.green-glow:hover {
  box-shadow: 0 0 25px rgba(46, 204, 113, 0.4);
  border-color: #2ecc71;
}
.purple-glow:hover {
  box-shadow: 0 0 25px rgba(155, 89, 182, 0.4);
  border-color: #9b59b6;
}
.red-glow:hover {
  box-shadow: 0 0 25px rgba(231, 76, 60, 0.4);
  border-color: #e74c3c;
}

@media (max-width: 768px) {
  .welcome-banner {
    flex-direction: column;
    text-align: center;
    gap: 15px;
    padding: 20px;
  }
  .menu-grid {
    grid-template-columns: 1fr;
  }
}
</style>
