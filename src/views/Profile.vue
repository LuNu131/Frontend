<template>
  <div class="page-container">
    <GameHeader />

    <div class="profile-wrapper">
      <div class="header-bar">
        <button @click="$router.push('/')" class="back-btn">⬅ Trang Chủ</button>
        <h2>👤 Hồ Sơ Cá Nhân</h2>
      </div>

      <div class="profile-layout">
        <div class="card user-card">
          <div class="avatar-section">
            <div class="avatar-preview">
              <span v-if="!userForm.avatarUrl || userForm.avatarUrl.length < 5">
                {{ authStore.user?.username.charAt(0).toUpperCase() }}
              </span>
              <span v-else>{{ userForm.avatarUrl }}</span>
            </div>

            <div class="avatar-picker">
              <label>Chọn Avatar:</label>
              <div class="emoji-grid">
                <span
                  v-for="icon in avatars"
                  :key="icon"
                  @click="userForm.avatarUrl = icon"
                  :class="{ active: userForm.avatarUrl === icon }"
                >
                  {{ icon }}
                </span>
              </div>
            </div>
          </div>

          <form @submit.prevent="updateProfile" class="info-form">
            <div class="form-group">
              <label>Tên hiển thị</label>
              <input v-model="userForm.fullName" placeholder="Tên đầy đủ" />
            </div>
            <div class="form-group">
              <label>Username</label>
              <input
                :value="authStore.user?.username"
                disabled
                class="disabled"
              />
            </div>
            <div class="form-group">
              <label>Ngày tham gia</label>
              <input
                :value="formatDate(authStore.user?.createdAt)"
                disabled
                class="disabled"
              />
            </div>
            <button type="submit" class="btn-save">Lưu Thông Tin</button>
          </form>
        </div>

        <div class="card security-card">
          <h3>🔐 Đổi Mật Khẩu</h3>
          <form @submit.prevent="changePassword" class="security-form">
            <div class="form-group">
              <label>Mật khẩu cũ</label>
              <input
                v-model="passForm.currentPassword"
                type="password"
                required
              />
            </div>
            <div class="form-group">
              <label>Mật khẩu mới</label>
              <input v-model="passForm.newPassword" type="password" required />
            </div>
            <button type="submit" class="btn-change">Cập Nhật Mật Khẩu</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useAuthStore } from "../stores/authStore";
import axiosClient from "../api/axiosClient";
import GameHeader from "../components/GameHeader.vue";

const authStore = useAuthStore();

// Danh sách Avatar mẫu
const avatars = ["🐲", "🐺", "🧚", "🧙", "🥷", "🧟", "🤖", "👽"];

const userForm = reactive({
  fullName: "",
  avatarUrl: "",
});

const passForm = reactive({
  currentPassword: "",
  newPassword: "",
});

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("vi-VN");
};

// Load dữ liệu khi vào trang
onMounted(async () => {
  await authStore.fetchProfile();
  if (authStore.user) {
    userForm.fullName = authStore.user.fullName;
    userForm.avatarUrl = authStore.user.avatarUrl || "🐲";
  }
});

const updateProfile = async () => {
  try {
    await axiosClient.put("/user/update", userForm);
    alert("Cập nhật hồ sơ thành công!");
    authStore.fetchProfile(); // Refresh lại store
  } catch (e) {
    alert("Lỗi: " + (e.response?.data || "Không thể cập nhật"));
  }
};

const changePassword = async () => {
  try {
    const res = await axiosClient.post("/user/change-password", passForm);
    alert(res.data);
    passForm.currentPassword = "";
    passForm.newPassword = "";
  } catch (e) {
    alert("Lỗi: " + (e.response?.data || "Sai mật khẩu cũ"));
  }
};
</script>

<style scoped>
.page-container {
  background-color: #1e1e2e;
  min-height: 100vh;
  color: #fff;
}
.profile-wrapper {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.header-bar {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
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

.profile-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media (max-width: 768px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }
}

.card {
  background: #2c3e50;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

/* Avatar Section */
.avatar-section {
  text-align: center;
  margin-bottom: 20px;
}
.avatar-preview {
  width: 80px;
  height: 80px;
  background: #1e1e2e;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  border: 3px solid #42b983;
  margin-bottom: 15px;
}
.emoji-grid {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 5px;
}
.emoji-grid span {
  font-size: 20px;
  cursor: pointer;
  padding: 5px;
  border-radius: 5px;
  transition: 0.2s;
  border: 1px solid transparent;
}
.emoji-grid span:hover,
.emoji-grid span.active {
  background: rgba(255, 255, 255, 0.1);
  border-color: #42b983;
}

/* Forms */
.form-group {
  margin-bottom: 15px;
}
.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #bdc3c7;
}
input {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #444;
  background: #1a252f;
  color: white;
  font-size: 1em;
}
input.disabled {
  background: #263340;
  color: #7f8c8d;
  cursor: not-allowed;
}

.btn-save {
  width: 100%;
  padding: 12px;
  background: #2ecc71;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: bold;
  cursor: pointer;
}
.btn-save:hover {
  background: #27ae60;
}

.btn-change {
  width: 100%;
  padding: 12px;
  background: #e67e22;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: bold;
  cursor: pointer;
}
.btn-change:hover {
  background: #d35400;
}

h3 {
  margin-top: 0;
  border-bottom: 1px solid #444;
  padding-bottom: 10px;
  margin-bottom: 20px;
}
</style>
