<template>
  <div class="auth-container page-container">
    <div class="auth-box">
      <h2>🔑 Quên Mật Khẩu</h2>

      <form v-if="step === 1" @submit.prevent="sendOtp">
        <div class="form-group">
          <label>Email đăng ký:</label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="nhap@email.com"
          />
        </div>
        <button type="submit" :disabled="isLoading">
          {{ isLoading ? "Đang gửi..." : "Gửi Mã OTP" }}
        </button>
      </form>

      <form v-else @submit.prevent="resetPass">
        <div class="form-group">
          <label>Mã OTP (Kiểm tra mail):</label>
          <input v-model="otp" type="text" required placeholder="6 số OTP" />
        </div>
        <div class="form-group">
          <label>Mật khẩu mới:</label>
          <input
            v-model="newPassword"
            type="password"
            required
            placeholder="********"
          />
        </div>
        <button type="submit" :disabled="isLoading">Đổi Mật Khẩu</button>
      </form>

      <div class="links">
        <router-link to="/login">Quay lại Đăng nhập</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axiosClient from "../api/axiosClient";
import { useRouter } from "vue-router";

const router = useRouter();
const step = ref(1);
const email = ref("");
const otp = ref("");
const newPassword = ref("");
const isLoading = ref(false);

const sendOtp = async () => {
  isLoading.value = true;
  try {
    await axiosClient.post("/auth/forgot-password", { email: email.value });
    alert("Đã gửi OTP! Hãy kiểm tra hộp thư (cả mục Spam).");
    step.value = 2;
  } catch (e) {
    alert(e.response?.data || "Lỗi gửi mail");
  } finally {
    isLoading.value = false;
  }
};

const resetPass = async () => {
  isLoading.value = true;
  try {
    await axiosClient.post("/auth/reset-password", {
      email: email.value,
      otp: otp.value,
      newPassword: newPassword.value,
    });
    alert("Thành công! Vui lòng đăng nhập lại.");
    router.push("/login");
  } catch (e) {
    alert(e.response?.data || "Lỗi đổi mật khẩu");
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.page-container {
  background: #1e1e2e;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-family: "Segoe UI", sans-serif;
}
.auth-box {
  background: #2c3e50;
  padding: 30px;
  border-radius: 10px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  border: 1px solid #34495e;
}
h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #42b983;
}
.form-group {
  margin-bottom: 15px;
}
label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
input {
  width: 100%;
  padding: 12px;
  border-radius: 5px;
  border: 1px solid #555;
  background: #1a252f;
  color: white;
}
button {
  width: 100%;
  padding: 12px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  margin-top: 10px;
}
button:hover {
  background: #3aa876;
}
.links {
  margin-top: 15px;
  text-align: center;
  font-size: 0.9em;
}
.links a {
  color: #3498db;
  text-decoration: none;
}
</style>
