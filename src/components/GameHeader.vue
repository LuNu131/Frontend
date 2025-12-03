<template>
  <header class="game-header glass-panel">
    <div class="header-glow"></div>

    <div class="user-section" v-if="charStore.character">
      <router-link to="/profile" class="avatar-wrapper">
        <div class="avatar-circle" :class="{ pulsing: isLevelUp }">
          <span v-if="authStore.user?.avatarUrl?.length < 5">{{
            charStore.character.name.charAt(0)
          }}</span>
          <span v-else class="emoji-avatar">{{
            authStore.user.avatarUrl
          }}</span>
          <div class="level-ring">{{ charStore.character.level }}</div>
        </div>
        <div class="online-dot"></div>
      </router-link>

      <div class="char-info">
        <div class="char-name text-gradient">
          {{ charStore.character.name }}
        </div>
        <div class="xp-container">
          <span class="lvl-badge" data-tooltip="Current Level">
            <i class="fas fa-star"></i> {{ charStore.character.level }}
          </span>
          <div class="xp-bar-bg">
            <div
              class="xp-bar-fill"
              :style="{ width: xpPercent + '%' }"
              :class="{ 'xp-glow': xpPercent > 90 }"
            >
              <div class="xp-shine"></div>
            </div>
            <span class="xp-text">{{ xpPercent.toFixed(0) }}%</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="user-section skeleton-loader">
      <div class="skeleton avatar-skeleton"></div>
      <div class="skeleton-text">
        <div class="skeleton" style="width: 120px; height: 20px"></div>
        <div
          class="skeleton"
          style="width: 80px; height: 16px; margin-top: 8px"
        ></div>
      </div>
    </div>

    <div class="res-section">
      <router-link
        to="/notifications"
        class="icon-btn noti-btn"
        :class="{ 'has-noti': notiStore.unreadCount > 0 }"
        data-tooltip="Notifications"
      >
        <i class="fas fa-bell"></i>
        <span class="noti-badge" v-if="notiStore.unreadCount > 0">
          {{ notiStore.unreadCount > 99 ? "99+" : notiStore.unreadCount }}
        </span>
      </router-link>

      <div class="res-pill energy" data-tooltip="Energy regenerates over time">
        <i class="fas fa-bolt"></i>
        <span class="res-value">
          {{ charStore.character?.energy }}/{{ charStore.character?.maxEnergy }}
        </span>
        <div class="pill-glow"></div>
      </div>

      <div class="res-pill gold" data-tooltip="Gold Currency">
        <i class="fas fa-coins"></i>
        <span class="res-value">
          {{ formatNumber(authStore.wallet?.gold || 0) }}
        </span>
        <div class="pill-glow gold-glow"></div>
      </div>

      <div class="res-pill diamond mobile-hide" data-tooltip="Premium Currency">
        <i class="fas fa-gem"></i>
        <span class="res-value">
          {{ formatNumber(authStore.wallet?.diamonds || 0) }}
        </span>
        <div class="pill-glow diamond-glow"></div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useAuthStore } from "../stores/authStore";
import { useCharacterStore } from "../stores/characterStore";
import { useNotificationStore } from "../stores/notificationStore";

const authStore = useAuthStore();
const charStore = useCharacterStore();
const notiStore = useNotificationStore();
const isLevelUp = ref(false);

const xpPercent = computed(() => {
  if (!charStore.character) return 0;
  const needed = charStore.character.level * 100;
  return Math.min((charStore.character.currentExp / needed) * 100, 100);
});

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return Number(num).toLocaleString("en-US");
};

// Watch for level ups
watch(
  () => charStore.character?.level,
  (newLevel, oldLevel) => {
    if (oldLevel && newLevel > oldLevel) {
      isLevelUp.value = true;
      setTimeout(() => (isLevelUp.value = false), 2000);
    }
  }
);

onMounted(() => {
  if (authStore.token) {
    authStore.fetchProfile();
    charStore.fetchCharacter();
    notiStore.fetchUnreadCount();

    // Refresh notifications every 30s
    setInterval(() => {
      notiStore.fetchUnreadCount();
    }, 30000);
  }
});
</script>

<style scoped>
.game-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 243, 255, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  overflow: visible;
  background: rgba(10, 14, 39, 0.85);
}

.header-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle,
    rgba(0, 243, 255, 0.1) 0%,
    transparent 70%
  );
  animation: headerPulse 4s ease-in-out infinite;
  pointer-events: none;
}

@keyframes headerPulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

.user-section {
  display: flex;
  align-items: center;
  gap: 15px;
  position: relative;
  z-index: 2;
}

.avatar-wrapper {
  position: relative;
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.avatar-wrapper:hover {
  transform: scale(1.1) rotate(5deg);
}

.avatar-circle {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8em;
  border: 3px solid rgba(0, 243, 255, 0.5);
  box-shadow: 0 0 20px rgba(0, 243, 255, 0.4),
    inset 0 2px 0 rgba(255, 255, 255, 0.2);
  position: relative;
  transition: all 0.3s ease;
}

.avatar-circle:hover {
  box-shadow: 0 0 30px rgba(0, 243, 255, 0.6),
    inset 0 2px 0 rgba(255, 255, 255, 0.3);
}

.pulsing {
  animation: levelUpPulse 1s ease-out;
}

@keyframes levelUpPulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
    box-shadow: 0 0 40px rgba(245, 158, 11, 0.8);
  }
}

.emoji-avatar {
  font-size: 2em;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.level-ring {
  position: absolute;
  bottom: -5px;
  right: -5px;
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7em;
  font-weight: 900;
  border: 2px solid #0a0e27;
  box-shadow: 0 0 10px rgba(245, 158, 11, 0.6);
  font-family: "Orbitron", sans-serif;
}

.online-dot {
  width: 12px;
  height: 12px;
  background: #10b981;
  border-radius: 50%;
  border: 2px solid #0a0e27;
  position: absolute;
  bottom: 2px;
  left: 2px;
  animation: pulse 2s infinite;
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.8);
}

.char-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.char-name {
  font-size: 1.2em;
  font-weight: 900;
  text-shadow: 0 2px 10px rgba(0, 243, 255, 0.5);
  letter-spacing: 1px;
}

.xp-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.lvl-badge {
  font-size: 0.85em;
  background: linear-gradient(
    135deg,
    rgba(0, 243, 255, 0.2),
    rgba(124, 58, 237, 0.2)
  );
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 700;
  border: 1px solid rgba(0, 243, 255, 0.3);
  box-shadow: 0 0 10px rgba(0, 243, 255, 0.2);
  font-family: "Orbitron", sans-serif;
  white-space: nowrap;
}

.xp-bar-bg {
  width: 100px;
  height: 8px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.xp-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #00f3ff, #7c3aed);
  transition: width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  box-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
}

.xp-glow {
  animation: xpGlow 1s ease-in-out infinite;
}

@keyframes xpGlow {
  0%,
  100% {
    box-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(0, 243, 255, 0.8);
  }
}

.xp-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.4),
    transparent
  );
  animation: shine 2s infinite;
}

@keyframes shine {
  to {
    left: 150%;
  }
}

.xp-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 0.7em;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
  pointer-events: none;
}

.res-section {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
}

.icon-btn {
  position: relative;
  color: #94a3b8;
  font-size: 1.3em;
  margin-right: 10px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.2);
}

.icon-btn:hover {
  color: white;
  transform: scale(1.15) rotate(10deg);
  background: rgba(0, 243, 255, 0.1);
  box-shadow: 0 0 15px rgba(0, 243, 255, 0.3);
}

.has-noti {
  color: var(--accent);
  animation: swing 1.5s ease-in-out infinite;
}

@keyframes swing {
  0%,
  100% {
    transform: rotate(0);
  }
  25% {
    transform: rotate(15deg);
  }
  75% {
    transform: rotate(-15deg);
  }
}

.noti-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  font-size: 0.55em;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: 700;
  border: 2px solid #0a0e27;
  box-shadow: 0 0 10px rgba(239, 68, 68, 0.6);
  min-width: 18px;
  text-align: center;
}

.res-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 0, 0, 0.3);
  padding: 8px 16px;
  border-radius: 25px;
  font-size: 0.95em;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  font-family: "Orbitron", sans-serif;
}

.res-pill:hover {
  transform: translateY(-2px);
  border-color: currentColor;
}

.pill-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, currentColor 0%, transparent 70%);
  opacity: 0.1;
  transition: opacity 0.3s;
}

.res-pill:hover .pill-glow {
  opacity: 0.2;
}

.energy {
  color: #f59e0b;
  border-color: rgba(245, 158, 11, 0.3);
}

.gold {
  color: #fbbf24;
  border-color: rgba(251, 191, 36, 0.3);
}

.diamond {
  color: #00f3ff;
  border-color: rgba(0, 243, 255, 0.3);
}

.res-value {
  font-weight: 900;
  letter-spacing: 0.5px;
}

/* Skeleton Loader */
.skeleton-loader {
  display: flex;
  gap: 15px;
}

.avatar-skeleton {
  width: 56px;
  height: 56px;
  border-radius: 50%;
}

.skeleton-text {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .game-header {
    padding: 10px 15px;
  }

  .avatar-circle {
    width: 48px;
    height: 48px;
    font-size: 1.5em;
  }

  .level-ring {
    width: 20px;
    height: 20px;
    font-size: 0.6em;
  }

  .char-name {
    font-size: 1em;
  }

  .xp-bar-bg {
    width: 60px;
  }

  .res-pill {
    padding: 6px 12px;
    font-size: 0.85em;
  }

  .mobile-hide {
    display: none !important;
  }
}

@media (max-width: 480px) {
  .lvl-badge {
    display: none;
  }

  .xp-bar-bg {
    width: 50px;
  }
}
</style>
