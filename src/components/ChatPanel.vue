<template>
  <div class="chat-panel">
    <div class="chat-header">
      💬 Kênh Thế Giới
      <span class="live-dot">●</span>
    </div>

    <div class="chat-messages" ref="msgContainer">
      <div
        v-for="(msg, index) in chatStore.messages"
        :key="index"
        class="msg-row"
      >
        <span class="time">[{{ msg.time }}]</span>
        <span
          :class="['sender', msg.role === 'ADMIN' ? 'admin-name' : 'user-name']"
        >
          {{ msg.senderName }}:
        </span>
        <span class="content" :class="{ 'admin-msg': msg.role === 'ADMIN' }">{{
          msg.content
        }}</span>
      </div>
    </div>

    <form @submit.prevent="handleSend" class="chat-input">
      <input v-model="inputMsg" placeholder="Chém gió tí..." maxlength="100" />
      <button type="submit">➤</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from "vue";
import { useChatStore } from "../stores/chatStore";

const chatStore = useChatStore();
const inputMsg = ref("");
const msgContainer = ref(null);
let pollingInterval = null;

const scrollToBottom = () => {
  if (msgContainer.value) {
    msgContainer.value.scrollTop = msgContainer.value.scrollHeight;
  }
};

const handleSend = async () => {
  if (!inputMsg.value.trim()) return;
  await chatStore.sendMessage(inputMsg.value);
  inputMsg.value = "";
  scrollToBottom();
};

onMounted(async () => {
  await chatStore.fetchMessages();
  scrollToBottom();

  // Tự động tải tin nhắn mỗi 3 giây (Polling)
  pollingInterval = setInterval(async () => {
    await chatStore.fetchMessages();
  }, 3000);
});

onUnmounted(() => {
  if (pollingInterval) clearInterval(pollingInterval);
});

// Khi có tin nhắn mới thì cuộn xuống
watch(
  () => chatStore.messages,
  () => {
    nextTick(() => scrollToBottom());
  },
  { deep: true }
);
</script>

<style scoped>
.chat-panel {
  background: #2c3e50;
  border: 1px solid #34495e;
  border-radius: 8px;
  height: 300px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.chat-header {
  background: #1a252f;
  color: #ecf0f1;
  padding: 8px 12px;
  font-size: 0.9em;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.live-dot {
  color: #2ecc71;
  animation: blink 2s infinite;
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  font-size: 0.9em;
  color: #bdc3c7;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* Scrollbar */
.chat-messages::-webkit-scrollbar {
  width: 5px;
}
.chat-messages::-webkit-scrollbar-thumb {
  background: #46607a;
  border-radius: 3px;
}

.msg-row {
  line-height: 1.4;
  word-break: break-word;
}
.time {
  color: #7f8c8d;
  font-size: 0.8em;
  margin-right: 5px;
}
.user-name {
  color: #3498db;
  font-weight: bold;
  cursor: pointer;
}
.admin-name {
  color: #e74c3c;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(231, 76, 60, 0.5);
}
.admin-msg {
  color: #ffcccc;
  font-style: italic;
}

.chat-input {
  display: flex;
  border-top: 1px solid #34495e;
}
.chat-input input {
  flex: 1;
  background: #2c3e50;
  border: none;
  padding: 10px;
  color: white;
  outline: none;
}
.chat-input button {
  background: #2980b9;
  color: white;
  border: none;
  padding: 0 15px;
  cursor: pointer;
}
.chat-input button:hover {
  background: #3498db;
}
</style>
