<template>
  <header class="game-header glass-panel">
    <div class="user-section" v-if="charStore.character">
      <router-link to="/profile" class="avatar-wrapper">
        <div class="avatar-circle">
          <span v-if="authStore.user?.avatarUrl?.length < 5">{{
            charStore.character.name.charAt(0)
          }}</span>
          <span v-else>{{ authStore.user.avatarUrl }}</span>
        </div>
        <div class="online-dot"></div>
      </router-link>

      <div class="char-info">
        <div class="char-name text-gradient">
          {{ charStore.character.name }}
        </div>
        <div class="xp-container">
          <span class="lvl-badge">Lv.{{ charStore.character.level }}</span>
          <div class="xp-bar-bg">
            <div class="xp-bar-fill" :style="{ width: xpPercent + '%' }"></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="user-section">Loading...</div>

    <div class="res-section">
      <router-link
        to="/notifications"
        class="icon-btn"
        :class="{ 'has-noti': notiStore.unreadCount > 0 }"
      >
        <i class="fas fa-bell"></i>
        <span class="noti-badge" v-if="notiStore.unreadCount > 0">{{
          notiStore.unreadCount
        }}</span>
      </router-link>

      <div class="res-pill energy">
        <i class="fas fa-bolt"></i> {{ charStore.character?.energy }}/{{
          charStore.character?.maxEnergy
        }}
      </div>
      <div class="res-pill gold">
        <i class="fas fa-coins"></i>
        {{ formatNumber(authStore.wallet?.gold || 0) }}
      </div>
      <div class="res-pill diamond mobile-hide">
        <i class="fas fa-gem"></i>
        {{ formatNumber(authStore.wallet?.diamonds || 0) }}
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useAuthStore } from "../stores/authStore";
import { useCharacterStore } from "../stores/characterStore";
import { useNotificationStore } from "../stores/notificationStore";

const authStore = useAuthStore();
const charStore = useCharacterStore();
const notiStore = useNotificationStore();

const xpPercent = computed(() => {
  if (!charStore.character) return 0;
  const needed = charStore.character.level * 100;
  return Math.min((charStore.character.currentExp / needed) * 100, 100);
});

const formatNumber = (num) => Number(num).toLocaleString("en-US");

onMounted(() => {
  if (authStore.token) {
    authStore.fetchProfile();
    charStore.fetchCharacter();
    notiStore.fetchUnreadCount();
  }
});
</script>

<style scoped>
.game-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  position: sticky;
  top: 10px;
  margin: 0 10px;
  z-index: 100;
  border-radius: 12px;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
  cursor: pointer;
}
.avatar-circle {
  width: 48px;
  height: 48px;
  background: linear-gradient(45deg, #2c3e50, #4ca1af);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5em;
  border: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 10px rgba(76, 161, 175, 0.5);
}
.online-dot {
  width: 10px;
  height: 10px;
  background: #2ecc71;
  border-radius: 50%;
  border: 2px solid #1e1e2e;
  position: absolute;
  bottom: 0;
  right: 0;
}

.char-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.char-name {
  font-size: 1.1em;
  text-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
}

.xp-container {
  display: flex;
  align-items: center;
  gap: 8px;
}
.lvl-badge {
  font-size: 0.8em;
  background: #34495e;
  padding: 1px 5px;
  border-radius: 4px;
  font-weight: bold;
}
.xp-bar-bg {
  width: 80px;
  height: 6px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 3px;
  overflow: hidden;
}
.xp-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #00f260, #0575e6);
  transition: width 0.5s;
}

.res-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  position: relative;
  color: #bdc3c7;
  font-size: 1.2em;
  margin-right: 10px;
  transition: 0.2s;
}
.icon-btn:hover {
  color: white;
  transform: scale(1.1);
}
.has-noti {
  color: var(--accent);
  animation: swing 1s infinite;
}
.noti-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--danger);
  color: white;
  font-size: 0.6em;
  padding: 2px 5px;
  border-radius: 10px;
}

.res-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(0, 0, 0, 0.3);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.9em;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.energy {
  color: #f1c40f;
  border-color: rgba(241, 196, 15, 0.3);
}
.gold {
  color: #ffd700;
  border-color: rgba(255, 215, 0, 0.3);
}
.diamond {
  color: #00d2ff;
  border-color: rgba(0, 210, 255, 0.3);
}

@media (max-width: 600px) {
  .mobile-hide {
    display: none;
  }
  .game-header {
    padding: 8px 12px;
    top: 0;
    margin: 0;
    border-radius: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
}
@keyframes swing {
  0%,
  100% {
    transform: rotate(0);
  }
  20% {
    transform: rotate(15deg);
  }
  40% {
    transform: rotate(-15deg);
  }
  60% {
    transform: rotate(5deg);
  }
  80% {
    transform: rotate(-5deg);
  }
}
</style>
