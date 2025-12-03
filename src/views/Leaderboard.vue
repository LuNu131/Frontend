<template>
  <div class="page-container">
    <GameHeader />

    <div class="leaderboard-wrapper">
      <div class="header-bar">
        <button @click="$router.push('/')" class="back-btn">⬅ Trang Chủ</button>
        <h2>🏆 Bảng Xếp Hạng</h2>
      </div>

      <div class="tabs">
        <button
          :class="{ active: activeTab === 'level' }"
          @click="switchTab('level')"
        >
          ⚔️ Cao Thủ (Level)
        </button>
        <button
          :class="{ active: activeTab === 'wealth' }"
          @click="switchTab('wealth')"
        >
          💰 Đại Gia (Vàng)
        </button>
      </div>

      <div v-if="lbStore.isLoading" class="loading">
        Đang cập nhật danh sách...
      </div>

      <div v-else class="rank-list">
        <div
          v-for="(entry, index) in currentList"
          :key="index"
          class="rank-item"
          :class="{
            'top-1': index === 0,
            'top-2': index === 1,
            'top-3': index === 2,
          }"
        >
          <div class="rank-num">{{ entry.rank }}</div>
          <div class="player-info">
            <div class="avatar">{{ entry.avatar }}</div>
            <div class="name">{{ entry.name }}</div>
          </div>
          <div class="value">{{ entry.value }}</div>
        </div>

        <div v-if="currentList.length === 0" class="empty-msg">
          Chưa có dữ liệu xếp hạng
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useLeaderboardStore } from "../stores/leaderboardStore";
import GameHeader from "../components/GameHeader.vue";

const activeTab = ref("level");
const lbStore = useLeaderboardStore();

const currentList = computed(() => {
  return activeTab.value === "level" ? lbStore.topLevels : lbStore.topWealth;
});

const switchTab = async (tab) => {
  activeTab.value = tab;
  if (tab === "level") await lbStore.fetchLevelBoard();
  else await lbStore.fetchWealthBoard();
};

onMounted(() => {
  // Mặc định load tab level
  lbStore.fetchLevelBoard();
});
</script>

<style scoped>
.page-container {
  background-color: #1e1e2e;
  min-height: 100vh;
  color: #fff;
}
.leaderboard-wrapper {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  border-bottom: 1px solid #34495e;
  padding-bottom: 15px;
}
.back-btn {
  background: #34495e;
  color: white;
  border: none;
  padding: 8px 15px;
  cursor: pointer;
  border-radius: 6px;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.tabs button {
  flex: 1;
  padding: 12px;
  background: #2c3e50;
  border: 1px solid #34495e;
  color: #bdc3c7;
  font-size: 1em;
  cursor: pointer;
  border-radius: 8px;
  transition: 0.2s;
}
.tabs button.active {
  background: #42b983;
  color: white;
  border-color: #42b983;
  font-weight: bold;
}

/* Rank List */
.rank-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rank-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #2a2a3c;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #34495e;
}

.rank-num {
  font-size: 1.2em;
  font-weight: bold;
  width: 40px;
  color: #7f8c8d;
}
.player-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 15px;
}
.avatar {
  width: 40px;
  height: 40px;
  background: #35495e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
.name {
  font-size: 1.1em;
  font-weight: 600;
}
.value {
  font-weight: bold;
  color: #f1c40f;
}

/* Top 3 Styling */
.top-1 {
  border: 2px solid #f1c40f;
  background: linear-gradient(45deg, #2a2a3c, #3e3e20);
}
.top-1 .rank-num {
  color: #f1c40f;
  font-size: 1.5em;
}
.top-1 .avatar {
  background: #f1c40f;
  color: #000;
}

.top-2 {
  border: 2px solid #bdc3c7;
}
.top-2 .rank-num {
  color: #bdc3c7;
}

.top-3 {
  border: 2px solid #d35400;
}
.top-3 .rank-num {
  color: #d35400;
}

.empty-msg {
  text-align: center;
  padding: 40px;
  color: #777;
}
</style>
