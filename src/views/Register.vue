<template>
  <div class="auth-page">
    <div class="auth-card glass-panel">
      <div class="auth-header">
        <h2 class="text-gradient">KHỞI TẠO</h2>
        <p class="subtitle">Tham gia vào thế giới EchoMMO</p>
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label><i class="fas fa-user-tag"></i> Tên tài khoản</label>
          <input
            v-model="form.username"
            type="text"
            placeholder="Username..."
            required
            class="neon-input"
          />
        </div>

        <div class="form-group">
          <label><i class="fas fa-envelope"></i> Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="Email..."
            required
            class="neon-input"
          />
        </div>

        <div class="form-group">
          <label><i class="fas fa-id-card"></i> Tên hiển thị</label>
          <input
            v-model="form.fullName"
            type="text"
            placeholder="Full Name..."
            class="neon-input"
          />
        </div>

        <div class="form-group">
          <label><i class="fas fa-key"></i> Mật khẩu</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Password..."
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
          <span v-if="!authStore.isLoading">ĐĂNG KÝ TÀI KHOẢN</span>
          <span v-else><i class="fas fa-spinner fa-spin"></i> Đang tạo...</span>
        </button>
      </form>

      <div class="auth-footer">
        <span class="text-muted">Đã có tài khoản?</span>
        <router-link to="/login" class="link highlight"
          >Đăng nhập ngay</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useAuthStore } from "../stores/authStore";

const authStore = useAuthStore();
const form = reactive({
  username: "",
  email: "",
  fullName: "",
  password: "",
});

const handleRegister = () => {
  authStore.register(form);
};
</script>

<style scoped>
/* Sử dụng chung style với trang Login cho đồng bộ */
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
  margin-bottom: 25px;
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
  gap: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: var(--neon-blue);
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
  box-sizing: border-box;
}
.neon-input:focus {
  outline: none;
  border-color: var(--neon-blue);
  box-shadow: 0 0 15px rgba(0, 243, 255, 0.3);
}

.error-msg {
  background: rgba(231, 76, 60, 0.2);
  color: #e74c3c;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid rgba(231, 76, 60, 0.3);
  font-size: 0.9em;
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
.highlight {
  color: var(--neon-blue);
  font-weight: bold;
  margin-left: 5px;
}
.highlight:hover {
  color: white;
  text-shadow: 0 0 10px var(--neon-blue);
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
