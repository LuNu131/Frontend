<template>
  <div class="quest-card">
    <h3>📜 Nhiệm Vụ Hàng Ngày</h3>
    <div v-if="questStore.isLoading">Đang tải...</div>

    <div class="quest-list" v-else>
      <div v-for="q in questStore.quests" :key="q.id" class="quest-item">
        <div class="q-info">
          <div class="q-desc">{{ q.description }}</div>
          <div class="q-progress">
            <div class="bar-bg">
              <div
                class="bar-fill"
                :style="{ width: (q.progress / q.target) * 100 + '%' }"
              ></div>
            </div>
            <span>{{ q.progress }}/{{ q.target }}</span>
          </div>
        </div>

        <button
          v-if="!q.isClaimed && q.progress >= q.target"
          class="btn-claim"
          @click="questStore.claim(q.id)"
        >
          Nhận {{ q.rewardGold }}G
        </button>
        <span v-else-if="q.isClaimed" class="claimed">✅ Xong</span>
        <span v-else class="reward-info">💎 {{ q.rewardGold }}G</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useQuestStore } from "../stores/questStore";

const questStore = useQuestStore();

onMounted(() => {
  questStore.fetchQuests();
});
</script>

<style scoped>
.quest-card {
  background: #2c3e50;
  border-radius: 12px;
  padding: 15px;
  border: 1px solid #34495e;
  margin-top: 20px; /* Cách Chat Panel một chút */
}

h3 {
  margin: 0 0 15px 0;
  color: #f1c40f;
  font-size: 1em;
  border-bottom: 1px solid #444;
  padding-bottom: 8px;
}

.quest-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px dashed #444;
}
.quest-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.q-info {
  flex: 1;
  margin-right: 10px;
}
.q-desc {
  font-size: 0.9em;
  margin-bottom: 5px;
  color: #ecf0f1;
}

.q-progress {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75em;
  color: #aaa;
}
.bar-bg {
  flex: 1;
  height: 6px;
  background: #1a252f;
  border-radius: 3px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: #3498db;
  transition: width 0.3s;
}

.btn-claim {
  background: #27ae60;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 0.8em;
  cursor: pointer;
  animation: pop 0.3s;
}
.claimed {
  font-size: 0.8em;
  color: #27ae60;
  font-weight: bold;
}
.reward-info {
  font-size: 0.8em;
  color: #f1c40f;
}

@keyframes pop {
  0% {
    transform: scale(0.8);
  }
  100% {
    transform: scale(1);
  }
}
</style>
