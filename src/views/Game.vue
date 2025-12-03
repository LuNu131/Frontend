<template>
  <div class="game-layout-container">
    <GameHeader />

    <div class="game-wrapper">
      <div class="left-column">
        <div class="stats-box glass-panel">
          <h3 class="panel-title">
            <i class="fas fa-user-shield"></i> {{ charStore.character?.name }}
          </h3>

          <div class="stat-grid">
            <div class="stat-item">
              <span class="icon atk"><i class="fas fa-khanda"></i></span>
              <div class="stat-info">
                <span class="label">{{ $t("stats.atk") }}</span>
                <span class="val">{{ charStore.character?.atk }}</span>
              </div>
            </div>
            <div class="stat-item">
              <span class="icon def"><i class="fas fa-shield-alt"></i></span>
              <div class="stat-info">
                <span class="label">{{ $t("stats.def") }}</span>
                <span class="val">{{ charStore.character?.def }}</span>
              </div>
            </div>
            <div class="stat-item">
              <span class="icon spd"><i class="fas fa-wind"></i></span>
              <div class="stat-info">
                <span class="label">{{ $t("stats.spd") }}</span>
                <span class="val">{{ charStore.character?.speed }}</span>
              </div>
            </div>
            <div class="stat-item">
              <span class="icon crit"><i class="fas fa-bolt"></i></span>
              <div class="stat-info">
                <span class="label">{{ $t("stats.crit") }}</span>
                <span class="val">{{ charStore.character?.critRate }}%</span>
              </div>
            </div>
            <div class="stat-item full-width">
              <div class="hp-header">
                <span class="icon hp"
                  ><i class="fas fa-heart"></i> {{ $t("stats.hp") }}</span
                >
                <span
                  >{{ charStore.character?.hp }} /
                  {{ charStore.character?.maxHp }}</span
                >
              </div>
              <div class="hp-bar-wrapper">
                <div class="hp-fill" :style="{ width: hpPercent + '%' }"></div>
              </div>
            </div>
          </div>

          <button
            class="btn-3d btn-explore"
            @click="handleExplore"
            :disabled="charStore.character?.energy < 1"
          >
            <div class="btn-content">
              <i class="fas fa-walking big-icon"></i>
              <div>
                <div class="main-text">{{ $t("actions.explore") }}</div>
                <div class="sub-text">-1 {{ $t("stats.energy") }}</div>
              </div>
            </div>
          </button>

          <div class="sub-actions">
            <router-link to="/battle" class="sub-btn dungeon">
              <i class="fas fa-skull"></i> Dungeon
            </router-link>
            <router-link to="/market" class="sub-btn market">
              <i class="fas fa-shopping-cart"></i> Market
            </router-link>
          </div>
        </div>

        <div class="quest-wrapper">
          <QuestPanel />
        </div>
      </div>

      <div class="right-column">
        <div class="log-panel glass-panel">
          <h3 class="panel-title"><i class="fas fa-scroll"></i> Nhật Ký</h3>
          <div class="log-list custom-scroll" ref="logList">
            <transition-group name="list">
              <div
                v-for="log in charStore.logs"
                :key="log.id"
                class="log-entry"
                :class="log.type"
              >
                <span class="time"
                  >[{{
                    new Date(log.id).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  }}]</span
                >
                <span class="msg" v-html="log.message"></span>
              </div>
            </transition-group>
            <div v-if="charStore.logs.length === 0" class="empty-state">
              Chưa có hoạt động...
            </div>
          </div>
        </div>

        <div class="chat-wrapper">
          <ChatPanel />
        </div>
      </div>
    </div>

    <CaptchaModal ref="captchaModal" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useCharacterStore } from "../stores/characterStore";
import { useAuthStore } from "../stores/authStore";
import CaptchaModal from "../components/CaptchaModal.vue";
import ChatPanel from "../components/ChatPanel.vue";
import QuestPanel from "../components/QuestPanel.vue";
import GameHeader from "../components/GameHeader.vue";

const charStore = useCharacterStore();
const authStore = useAuthStore();
const captchaModal = ref(null);

const hpPercent = computed(() => {
  if (!charStore.character) return 0;
  return (charStore.character.hp / charStore.character.maxHp) * 100;
});

const handleExplore = async () => {
  try {
    await charStore.explore();
    authStore.fetchProfile();
  } catch (e) {
    if (e.message === "CAPTCHA") {
      captchaModal.value.open();
    }
  }
};

onMounted(() => {
  charStore.fetchCharacter();
});
</script>

<style scoped>
.game-layout-container {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 20px;
  max-width: 1100px;
  margin: 0 auto;
}
.panel-title {
  margin: 0 0 15px 0;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--primary);
  font-size: 1.2em;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.stats-box {
  padding: 20px;
}
.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 25px;
}
.stat-item {
  background: rgba(0, 0, 0, 0.3);
  padding: 10px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.stat-item.full-width {
  grid-column: span 2;
  display: block;
}
.icon {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 0.9em;
}
.atk {
  background: rgba(231, 76, 60, 0.2);
  color: #e74c3c;
}
.def {
  background: rgba(52, 152, 219, 0.2);
  color: #3498db;
}
.spd {
  background: rgba(241, 196, 15, 0.2);
  color: #f1c40f;
}
.crit {
  background: rgba(155, 89, 182, 0.2);
  color: #9b59b6;
}
.hp {
  color: #e74c3c;
  margin-right: 5px;
}
.label {
  font-size: 0.7em;
  opacity: 0.7;
  display: block;
  text-transform: uppercase;
}
.val {
  font-weight: bold;
  font-size: 1.1em;
}

.hp-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  font-size: 0.9em;
}
.hp-bar-wrapper {
  height: 10px;
  background: #333;
  border-radius: 5px;
  overflow: hidden;
}
.hp-fill {
  height: 100%;
  background: #e74c3c;
  transition: width 0.3s;
}

/* Buttons */
.btn-explore {
  width: 100%;
  padding: 15px;
  margin-bottom: 15px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.btn-content {
  display: flex;
  align-items: center;
  gap: 15px;
}
.big-icon {
  font-size: 2em;
}
.main-text {
  font-size: 1.4em;
  font-weight: 800;
}
.sub-text {
  font-size: 0.8em;
  opacity: 0.8;
}

.sub-actions {
  display: flex;
  gap: 10px;
}
.sub-btn {
  flex: 1;
  padding: 12px;
  text-align: center;
  text-decoration: none;
  color: white;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  font-weight: bold;
  transition: 0.2s;
}
.sub-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}
.dungeon {
  color: #e74c3c;
  border-color: rgba(231, 76, 60, 0.3);
}
.market {
  color: #f1c40f;
  border-color: rgba(241, 196, 15, 0.3);
}

/* Right Col */
.log-panel {
  padding: 20px;
  height: 350px;
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}
.log-list {
  flex: 1;
  overflow-y: auto;
  padding-right: 5px;
}
.log-entry {
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 0.95em;
  display: flex;
  gap: 10px;
}
.time {
  color: #7f8c8d;
  font-size: 0.8em;
  min-width: 50px;
}
.empty-state {
  text-align: center;
  color: #7f8c8d;
  padding: 20px;
}

/* Log Colors */
.GOLD {
  color: #f1c40f;
}
.EXP {
  color: #2ecc71;
}
.LEVEL_UP {
  color: #e74c3c;
  font-weight: bold;
}
.MATERIAL {
  color: #3498db;
}

@media (max-width: 768px) {
  .game-layout-container {
    grid-template-columns: 1fr;
  }
  .log-panel {
    height: 250px;
  }
}
</style>
