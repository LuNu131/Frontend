<template>
  <div class="page-container">
    <GameHeader />

    <div class="battle-wrapper">
      <div v-if="battleStore.status === 'IDLE'" class="start-screen">
        <h2>🔥 Sẵn sàng chiến đấu?</h2>
        <p>Tiến vào ngục tối, đối mặt quái vật!</p>
        <div class="actions">
          <button @click="battleStore.startBattle()" class="btn-start">
            ⚔️ TÌM QUÁI
          </button>
          <button @click="$router.push('/game')" class="btn-back">
            🏃 Về Thành
          </button>
        </div>
      </div>

      <div v-else class="arena">
        <div class="enemy-zone" :class="{ shake: isHit }">
          <div class="hp-bar-container">
            <div
              class="hp-fill enemy-hp"
              :style="{
                width: (battleStore.enemyHp / battleStore.enemy.hp) * 100 + '%',
              }"
            ></div>
            <span class="hp-text"
              >{{ battleStore.enemyHp }} / {{ battleStore.enemy.hp }}</span
            >
          </div>
          <div class="monster-visual">
            <div class="monster-avatar">
              {{ battleStore.enemy.name.charAt(0) }}
            </div>
          </div>
          <h3>
            {{ battleStore.enemy.name }}
            <span class="lvl">Lv.{{ battleStore.enemy.level }}</span>
          </h3>
        </div>

        <div class="combat-log">
          <p
            v-for="(log, i) in battleStore.combatLogs"
            :key="i"
            v-html="formatLog(log)"
          ></p>
        </div>

        <div class="player-zone">
          <div class="status-text" v-if="battleStore.status === 'VICTORY'">
            🎉 CHIẾN THẮNG!
            <button @click="battleStore.resetBattle()" class="btn-next">
              Tiếp tục
            </button>
          </div>
          <div
            class="status-text lose"
            v-else-if="battleStore.status === 'DEFEAT'"
          >
            💀 THẤT BẠI!
            <button @click="battleStore.resetBattle()" class="btn-next">
              Hồi sức
            </button>
          </div>

          <div class="controls" v-else>
            <button
              @click="handleAttack"
              class="btn-atk"
              :disabled="battleStore.isLoading"
            >
              🗡️ TẤN CÔNG
            </button>

            <div class="skill-grid">
              <button
                v-for="skill in battleStore.skills"
                :key="skill.skillId"
                class="btn-skill"
                @click="handleSkill(skill.skillId)"
                :disabled="battleStore.isLoading"
                :title="skill.description"
              >
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-cost">{{ skill.manaCost }} MP</div>
              </button>
            </div>

            <button @click="battleStore.resetBattle()" class="btn-run">
              🏳️ Bỏ Chạy
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useBattleStore } from "../stores/battleStore";
import GameHeader from "../components/GameHeader.vue";

const battleStore = useBattleStore();
const isHit = ref(false);

const handleAttack = async () => {
  triggerShake();
  await battleStore.attack();
};

const handleSkill = async (id) => {
  triggerShake();
  await battleStore.useSkill(id);
};

const triggerShake = () => {
  isHit.value = true;
  setTimeout(() => (isHit.value = false), 200);
};

const formatLog = (text) => {
  // Highlight keyword cho đẹp
  return text
    .replace("CHÍ MẠNG", '<b style="color:yellow">CHÍ MẠNG</b>')
    .replace("bị hạ gục", '<b style="color:red">BỊ HẠ GỤC</b>');
};
</script>

<style scoped>
.page-container {
  background: #1a1a2e;
  min-height: 100vh;
  color: #fff;
}
.battle-wrapper {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}

.start-screen {
  margin-top: 50px;
  padding: 40px;
  background: #16213e;
  border-radius: 15px;
  border: 2px solid #0f3460;
}
.btn-start {
  background: #e94560;
  color: white;
  padding: 15px 30px;
  font-size: 1.5em;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  width: 100%;
  margin-bottom: 10px;
}
.btn-start:hover {
  background: #ff2e63;
  transform: scale(1.05);
  transition: 0.2s;
}
.btn-back {
  background: transparent;
  border: 1px solid #fff;
  color: #fff;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;
}

.arena {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.enemy-zone {
  background: #16213e;
  padding: 20px;
  border-radius: 15px;
  position: relative;
}
.shake {
  animation: shake 0.2s;
}
@keyframes shake {
  0% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
  100% {
    transform: translateX(0);
  }
}

.monster-visual {
  display: flex;
  justify-content: center;
  margin: 15px 0;
}
.monster-avatar {
  width: 80px;
  height: 80px;
  background: #e94560;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  border: 4px solid #fff;
  box-shadow: 0 0 20px rgba(233, 69, 96, 0.5);
}

.hp-bar-container {
  width: 100%;
  height: 20px;
  background: #333;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  margin-bottom: 10px;
  border: 1px solid #555;
}
.hp-fill {
  height: 100%;
  transition: width 0.3s ease;
}
.enemy-hp {
  background: #e74c3c;
}
.hp-text {
  position: absolute;
  width: 100%;
  text-align: center;
  top: 0;
  font-size: 0.8em;
  line-height: 20px;
  text-shadow: 1px 1px 2px black;
}
.lvl {
  background: #f1c40f;
  color: #000;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.7em;
  margin-left: 5px;
}

.combat-log {
  height: 150px;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.3);
  padding: 10px;
  border-radius: 8px;
  text-align: left;
  font-size: 0.9em;
  border: 1px solid #333;
}
.combat-log p {
  margin: 4px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 2px;
}

/* CONTROLS */
.controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.btn-atk {
  padding: 12px;
  background: #e94560;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.2em;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
}
.btn-atk:active {
  background: #c0392b;
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.btn-skill {
  background: #533483;
  color: #fff;
  border: 1px solid #6a4c93;
  border-radius: 6px;
  padding: 8px 5px;
  cursor: pointer;
  transition: 0.2s;
}
.btn-skill:hover {
  background: #6a4c93;
}
.skill-name {
  font-weight: bold;
  font-size: 0.9em;
}
.skill-cost {
  font-size: 0.75em;
  color: #a29bfe;
}

.btn-run {
  background: #95a5a6;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
  margin-top: 5px;
}

.status-text {
  font-size: 1.5em;
  font-weight: bold;
  color: #2ecc71;
  margin-top: 10px;
}
.status-text.lose {
  color: #e74c3c;
}
.btn-next {
  display: block;
  margin: 10px auto;
  padding: 10px 30px;
  background: #fff;
  color: #000;
  border: none;
  border-radius: 50px;
  font-weight: bold;
  cursor: pointer;
}
</style>
