<template>
  <div class="modal-overlay" v-if="isVisible">
    <div class="modal-box">
      <div class="captcha-header">
        <h3>🛡️ Kiểm Tra An Ninh</h3>
        <p>Để chống Auto-bot, vui lòng hoàn thành thử thách:</p>
      </div>

      <div v-if="isLoading">Đang tải câu đố...</div>

      <div v-else>
        <h2 class="question">{{ question }}</h2>

        <div class="options-grid">
          <div
            v-for="item in options"
            :key="item.itemId"
            class="option-card"
            @click="submitAnswer(item.itemId)"
          >
            <img
              :src="item.imageUrl"
              @error="$event.target.src = 'https://via.placeholder.com/64'"
            />
          </div>
        </div>
      </div>

      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, defineExpose } from "vue";
import axiosClient from "../api/axiosClient";

const isVisible = ref(false);
const isLoading = ref(false);
const question = ref("");
const options = ref([]);
const errorMsg = ref("");

// Hàm này sẽ được component cha gọi để mở modal
const open = async () => {
  isVisible.value = true;
  errorMsg.value = "";
  await fetchCaptcha();
};

const fetchCaptcha = async () => {
  isLoading.value = true;
  try {
    const res = await axiosClient.get("/captcha/generate");
    question.value = res.data.question;
    options.value = res.data.options;
  } catch (e) {
    errorMsg.value = "Lỗi tải captcha";
  } finally {
    isLoading.value = false;
  }
};

const submitAnswer = async (itemId) => {
  try {
    await axiosClient.post("/captcha/solve", { itemId });
    // Nếu thành công, tắt modal
    isVisible.value = false;
    alert("Xác thực thành công! Bạn có thể tiếp tục.");
  } catch (e) {
    errorMsg.value = e.response?.data || "Sai rồi, thử lại!";
    // Sai thì load bộ câu hỏi mới cho khó
    await fetchCaptcha();
  }
};

// Public hàm open ra ngoài
defineExpose({ open });
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}
.modal-box {
  background: #2c3e50;
  padding: 30px;
  border-radius: 15px;
  width: 400px;
  text-align: center;
  color: #fff;
  border: 2px solid #e74c3c;
  box-shadow: 0 0 20px rgba(231, 76, 60, 0.5);
}
.captcha-header {
  margin-bottom: 20px;
}
.question {
  color: #f1c40f;
  margin-bottom: 20px;
  font-size: 1.5em;
  border: 1px dashed #f1c40f;
  padding: 10px;
  border-radius: 8px;
}

.options-grid {
  display: flex;
  justify-content: center;
  gap: 15px;
}
.option-card {
  background: #34495e;
  padding: 15px;
  border-radius: 10px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: 0.2s;
}
.option-card:hover {
  border-color: #2ecc71;
  transform: scale(1.1);
}
.option-card img {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

.error {
  color: #e74c3c;
  margin-top: 15px;
  font-weight: bold;
  animation: shake 0.3s;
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
</style>
