<template>
  <div class="page-container">
    <GameHeader />
    <div class="friends-wrapper">
      <div class="header-box glass-panel">
        <h2 class="text-gradient">🤝 Hảo Hữu</h2>
        <div class="add-box">
          <input
            v-model="searchName"
            placeholder="Tên người chơi..."
            class="neon-input"
          />
          <button @click="addFriend" class="btn-3d small">Thêm</button>
        </div>
      </div>

      <div v-if="friendStore.requests.length" class="section glass-panel">
        <h3>Lời mời ({{ friendStore.requests.length }})</h3>
        <div
          v-for="req in friendStore.requests"
          :key="req.id"
          class="friend-row"
        >
          <span>{{ req.requester.username }}</span>
          <div class="actions">
            <button @click="friendStore.accept(req.id)" class="btn-icon accept">
              <i class="fas fa-check"></i>
            </button>
            <button @click="friendStore.remove(req.id)" class="btn-icon deny">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="section glass-panel">
        <h3>Bạn bè ({{ friendStore.friends.length }})</h3>
        <div v-if="friendStore.friends.length === 0" class="empty">
          Chưa có bạn bè.
        </div>

        <div v-for="f in friendStore.friends" :key="f.id" class="friend-row">
          <div class="f-info">
            <div class="avatar-mini">{{ getFriendName(f).charAt(0) }}</div>
            <span class="name">{{ getFriendName(f) }}</span>
          </div>
          <div class="actions">
            <button @click="openChat(f)" class="btn-icon chat">
              <i class="fas fa-comment-dots"></i>
            </button>
            <button @click="friendStore.remove(f.id)" class="btn-icon del">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>

      <div v-if="showChatModal" class="chat-modal glass-panel">
        <div class="chat-head">
          <span>Chat với {{ chatTargetName }}</span>
          <button @click="showChatModal = false">✖</button>
        </div>
        <div class="chat-body custom-scroll" ref="msgBox">
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="msg-bubble"
            :class="{ me: msg.sender.username === authStore.user.username }"
          >
            {{ msg.content }}
          </div>
        </div>
        <div class="chat-foot">
          <input
            v-model="chatInput"
            @keyup.enter="sendDM"
            placeholder="Nhập tin nhắn..."
          />
          <button @click="sendDM">➤</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { useFriendStore } from "../stores/friendStore";
import { useAuthStore } from "../stores/authStore";
import axiosClient from "../api/axiosClient";
import GameHeader from "../components/GameHeader.vue";

const friendStore = useFriendStore();
const authStore = useAuthStore();
const searchName = ref("");

// Chat state
const showChatModal = ref(false);
const chatTargetId = ref(null);
const chatTargetName = ref("");
const messages = ref([]);
const chatInput = ref("");
const msgBox = ref(null);

onMounted(() => friendStore.fetchAll());

const addFriend = async () => {
  await friendStore.sendRequest(searchName.value);
  searchName.value = "";
};

const getFriendName = (f) => {
  return f.requester.userId === authStore.user.userId
    ? f.addressee.username
    : f.requester.username;
};

const getFriendUserId = (f) => {
  return f.requester.userId === authStore.user.userId
    ? f.addressee.userId
    : f.requester.userId;
};

// Mở Chat
const openChat = async (f) => {
  const friendId = getFriendUserId(f);
  chatTargetId.value = friendId;
  chatTargetName.value = getFriendName(f);

  // Load tin nhắn cũ
  const res = await axiosClient.get(`/dm/${friendId}`);
  messages.value = res.data;
  showChatModal.value = true;
  scrollToBottom();
};

const sendDM = async () => {
  if (!chatInput.value) return;
  const res = await axiosClient.post("/dm/send", {
    friendId: chatTargetId.value,
    content: chatInput.value,
  });
  messages.value.push(res.data); // Push tin mới vào list
  chatInput.value = "";
  scrollToBottom();
};

const scrollToBottom = () => {
  nextTick(() => {
    if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight;
  });
};
</script>

<style scoped>
.friends-wrapper {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}
.header-box {
  padding: 20px;
  margin-bottom: 20px;
  text-align: center;
}
.add-box {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}
.neon-input {
  flex: 1;
  padding: 8px;
  background: #1a252f;
  border: 1px solid #444;
  color: white;
  border-radius: 4px;
}
.btn-3d.small {
  padding: 8px 20px;
  font-size: 0.9em;
}

.section {
  padding: 20px;
  margin-bottom: 20px;
}
.section h3 {
  margin-top: 0;
  color: var(--primary);
  border-bottom: 1px solid #444;
  padding-bottom: 5px;
}

.friend-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #444;
}
.f-info {
  display: flex;
  align-items: center;
  gap: 10px;
}
.avatar-mini {
  width: 30px;
  height: 30px;
  background: #3498db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
.name {
  font-weight: bold;
}

.btn-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  color: white;
  cursor: pointer;
  margin-left: 5px;
}
.accept {
  background: #2ecc71;
}
.deny,
.del {
  background: #e74c3c;
}
.chat {
  background: #f1c40f;
  color: black;
}

/* CHAT MODAL */
.chat-modal {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 300px;
  height: 400px;
  display: flex;
  flex-direction: column;
  z-index: 2000;
  border: 1px solid var(--primary);
}
.chat-head {
  padding: 10px;
  background: var(--primary);
  color: black;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
}
.chat-body {
  flex: 1;
  padding: 10px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.msg-bubble {
  padding: 5px 10px;
  border-radius: 10px;
  max-width: 80%;
  background: #444;
  align-self: flex-start;
  font-size: 0.9em;
}
.msg-bubble.me {
  background: var(--primary);
  color: black;
  align-self: flex-end;
}
.chat-foot {
  display: flex;
  padding: 5px;
  border-top: 1px solid #444;
}
.chat-foot input {
  flex: 1;
  background: transparent;
  border: none;
  color: white;
  padding: 5px;
  outline: none;
}
.chat-foot button {
  background: transparent;
  border: none;
  color: var(--primary);
  cursor: pointer;
  font-size: 1.2em;
}
</style>
