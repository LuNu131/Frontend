<template>
  <div class="auth-page">
    <div class="auth-card glass-panel">
      <div class="auth-header">
        <h2 class="text-gradient">ĐĂNG NHẬP</h2>
        <p class="subtitle">Chào mừng trở lại, Anh Hùng!</p>
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label><i class="fas fa-user"></i> Tên đăng nhập</label>
          <input
            v-model="username"
            type="text"
            placeholder="Nhập username..."
            required
            class="neon-input"
          />
        </div>

        <div class="form-group">
          <label><i class="fas fa-lock"></i> Mật khẩu</label>
          <input
            v-model="password"
            type="password"
            placeholder="Nhập mật khẩu..."
            required
            class="neon-input"
          />
        </div>

        <div v-if="authStore.error" class="error-msg">
          <i class="fas fa-exclamation-triangle"></i> {{ authStore.error }}
        </div>

        <button
          type="submit"
          class="btn-3d w-100"
          :disabled="authStore.isLoading"
        >
          <span v-if="!authStore.isLoading"
            >VÀO GAME NGAY <i class="fas fa-arrow-right"></i
          ></span>
          <span v-else
            ><i class="fas fa-spinner fa-spin"></i> Đang xử lý...</span
          >
        </button>
      </form>

      <div class="auth-footer">
        <router-link to="/forgot-password" class="link"
          >Quên mật khẩu?</router-link
        >
        <span class="divider">|</span>
        <span class="text-muted">Chưa có tài khoản?</span>
        <router-link to="/register" class="link highlight">Đăng ký</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/authStore";

const username = ref("");
const password = ref("");
const authStore = useAuthStore();

const handleLogin = () => {
  authStore.login({ username: username.value, password: password.value });
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  padding: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  animation: slideUp 0.5s ease-out;
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.auth-header h2 {
  font-size: 2.5em;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.subtitle {
  color: #bdc3c7;
  font-size: 0.9em;
  margin-top: 5px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: var(--primary);
  font-weight: 600;
  font-size: 0.9em;
  text-transform: uppercase;
}

.neon-input {
  width: 100%;
  padding: 12px 15px;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: white;
  font-family: "Rajdhani", sans-serif;
  font-size: 1.1em;
  transition: all 0.3s ease;
  box-sizing: border-box; /* Fix lỗi tràn padding */
}

.neon-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 15px rgba(66, 185, 131, 0.3);
}

.error-msg {
  background: rgba(231, 76, 60, 0.2);
  color: #e74c3c;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid rgba(231, 76, 60, 0.3);
  font-size: 0.9em;
  display: flex;
  align-items: center;
  gap: 8px;
}

.w-100 {
  width: 100%;
}

.auth-footer {
  margin-top: 25px;
  text-align: center;
  font-size: 0.95em;
  color: #7f8c8d;
}

.link {
  color: #bdc3c7;
  text-decoration: none;
  transition: 0.2s;
}
.link:hover {
  color: white;
}

.highlight {
  color: var(--primary);
  font-weight: bold;
  margin-left: 5px;
}
.highlight:hover {
  color: #2ecc71;
  text-shadow: 0 0 10px rgba(46, 204, 113, 0.5);
}

.divider {
  margin: 0 10px;
  color: #34495e;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
