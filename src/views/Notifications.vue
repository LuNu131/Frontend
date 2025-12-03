<template>
  <div class="page-container">
    <GameHeader />

    <div class="noti-wrapper">
      <div class="header-bar">
        <button @click="$router.push('/')" class="back-btn">⬅ Trang Chủ</button>
        <h2>🔔 Thông Báo</h2>
        <button @click="notiStore.markAllRead()" class="read-all-btn">
          Đọc tất cả
        </button>
      </div>

      <div v-if="notiStore.isLoading" class="loading">Đang tải...</div>

      <div v-else class="noti-list">
        <div
          v-for="noti in notiStore.notifications"
          :key="noti.id"
          class="noti-card"
          :class="{
            unread: !noti.isRead,
            success: noti.type === 'SUCCESS',
            warn: noti.type === 'WARNING',
          }"
          @click="notiStore.markRead(noti.id)"
        >
          <div class="icon">
            <span v-if="noti.type === 'SUCCESS'">🎁</span>
            <span v-else-if="noti.type === 'WARNING'">⚠️</span>
            <span v-else>ℹ️</span>
          </div>
          <div class="content">
            <div class="title">
              {{ noti.title }}
              <span v-if="!noti.isRead" class="dot">●</span>
            </div>
            <div class="message">{{ noti.message }}</div>
            <div class="time">
              {{ new Date(noti.createdAt).toLocaleString() }}
            </div>
          </div>
        </div>

        <div v-if="notiStore.notifications.length === 0" class="empty-msg">
          Không có thông báo nào.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useNotificationStore } from "../stores/notificationStore";
import GameHeader from "../components/GameHeader.vue";

const notiStore = useNotificationStore();

onMounted(() => {
  notiStore.fetchNotifications();
});
</script>

<style scoped>
.page-container {
  background-color: #1e1e2e;
  min-height: 100vh;
  color: #fff;
}
.noti-wrapper {
  max-width: 700px;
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
.read-all-btn {
  background: transparent;
  color: #3498db;
  border: 1px solid #3498db;
  padding: 5px 10px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 0.9em;
}
.read-all-btn:hover {
  background: rgba(52, 152, 219, 0.1);
}

.noti-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.noti-card {
  background: #2c3e50;
  padding: 15px;
  border-radius: 10px;
  border-left: 5px solid #95a5a6;
  display: flex;
  gap: 15px;
  cursor: pointer;
  transition: background 0.2s;
}
.noti-card:hover {
  background: #34495e;
}

/* Styling Unread */
.noti-card.unread {
  background: #304050;
  border-left-width: 5px;
}
.noti-card.unread .title {
  font-weight: bold;
  color: #fff;
}

/* Types */
.noti-card.success {
  border-left-color: #2ecc71;
}
.noti-card.warn {
  border-left-color: #f1c40f;
}

.icon {
  font-size: 1.5em;
  display: flex;
  align-items: center;
}
.content {
  flex: 1;
}
.title {
  font-size: 1.1em;
  margin-bottom: 5px;
  color: #ecf0f1;
  display: flex;
  justify-content: space-between;
}
.dot {
  color: #e74c3c;
  font-size: 0.8em;
}
.message {
  color: #bdc3c7;
  font-size: 0.95em;
  line-height: 1.4;
}
.time {
  font-size: 0.75em;
  color: #7f8c8d;
  margin-top: 8px;
  text-align: right;
}

.empty-msg {
  text-align: center;
  margin-top: 50px;
  color: #7f8c8d;
}
</style>
