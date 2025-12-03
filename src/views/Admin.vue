<template>
  <div class="page-container">
    <GameHeader />
    <div class="admin-wrapper">
      <div class="admin-header glass-panel">
        <h2 class="text-gradient">
          <i class="fas fa-user-shield"></i> QUẢN TRỊ VIÊN
        </h2>
        <div class="tabs">
          <button
            :class="{ active: activeTab === 'stats' }"
            @click="activeTab = 'stats'"
          >
            📊 Thống Kê
          </button>
          <button
            :class="{ active: activeTab === 'item' }"
            @click="activeTab = 'item'"
          >
            🗡️ Tạo Item
          </button>
          <button
            :class="{ active: activeTab === 'noti' }"
            @click="activeTab = 'noti'"
          >
            📢 Thông Báo
          </button>
          <button
            :class="{ active: activeTab === 'gold' }"
            @click="activeTab = 'gold'"
          >
            💰 Hack Tiền
          </button>
        </div>
      </div>

      <div v-if="activeTab === 'stats'" class="stats-panel">
        <div class="stat-card glass-panel">
          <h3>Người Chơi</h3>
          <p class="num">{{ stats.totalUsers || 0 }}</p>
        </div>
        <div class="stat-card glass-panel">
          <h3>Vật Phẩm</h3>
          <p class="num">{{ stats.totalItems || 0 }}</p>
        </div>
        <div class="stat-card glass-panel">
          <h3>Tổng Vàng</h3>
          <p class="num gold">{{ formatNumber(stats.totalGold || 0) }}</p>
        </div>
      </div>

      <div v-if="activeTab === 'noti'" class="form-panel glass-panel">
        <h3>Tạo Thông Báo Server</h3>
        <form @submit.prevent="createAnnouncement">
          <div class="form-group">
            <label>Tiêu đề:</label>
            <input
              v-model="notiForm.title"
              class="neon-input"
              required
              placeholder="VD: Bảo trì định kỳ..."
            />
          </div>
          <div class="form-group">
            <label>Nội dung:</label>
            <textarea
              v-model="notiForm.content"
              class="neon-input"
              required
              rows="4"
            ></textarea>
          </div>
          <div class="form-group">
            <label>Loại:</label>
            <select v-model="notiForm.type" class="neon-input">
              <option value="UPDATE">Cập nhật</option>
              <option value="EVENT">Sự kiện</option>
              <option value="MAINTAIN">Bảo trì</option>
            </select>
          </div>
          <button type="submit" class="btn-3d">ĐĂNG THÔNG BÁO</button>
        </form>
      </div>

      <div v-if="activeTab === 'item'" class="form-panel glass-panel">
        <h3>Tạo Trang Bị Mới</h3>
        <form @submit.prevent="createItem" class="grid-form">
          <input
            v-model="itemForm.name"
            placeholder="Tên vật phẩm"
            class="neon-input"
            required
          />
          <input
            v-model="itemForm.description"
            placeholder="Mô tả"
            class="neon-input"
          />
          <div class="row">
            <select v-model="itemForm.type" class="neon-input">
              <option value="WEAPON">Vũ Khí</option>
              <option value="ARMOR">Giáp</option>
              <option value="MATERIAL">Nguyên Liệu</option>
              <option value="CONSUMABLE">Tiêu Thụ</option>
            </select>
            <select v-model="itemForm.rarity" class="neon-input">
              <option value="C">Common</option>
              <option value="B">Rare</option>
              <option value="A">Epic</option>
              <option value="S">Legendary</option>
            </select>
          </div>
          <input
            v-model.number="itemForm.basePrice"
            type="number"
            placeholder="Giá bán"
            class="neon-input"
          />
          <div class="row">
            <input
              v-model.number="itemForm.atkBonus"
              type="number"
              placeholder="ATK"
              class="neon-input"
            />
            <input
              v-model.number="itemForm.defBonus"
              type="number"
              placeholder="DEF"
              class="neon-input"
            />
          </div>
          <div class="row">
            <label>Hàng Shop Vô Hạn?</label>
            <input type="checkbox" v-model="itemForm.isSystemItem" />
          </div>
          <button type="submit" class="btn-3d">TẠO ITEM</button>
        </form>
      </div>

      <div v-if="activeTab === 'gold'" class="form-panel glass-panel">
        <h3>Cấp Phát Tài Chính</h3>
        <form @submit.prevent="giveGold">
          <input
            v-model="goldForm.username"
            placeholder="Username"
            class="neon-input"
            required
          />
          <input
            v-model.number="goldForm.amount"
            type="number"
            placeholder="Số tiền"
            class="neon-input"
            required
          />
          <button type="submit" class="btn-3d btn-danger-3d">
            CHUYỂN TIỀN
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import axiosClient from "../api/axiosClient";
import GameHeader from "../components/GameHeader.vue";

const activeTab = ref("stats");
const stats = ref({});

const notiForm = reactive({ title: "", content: "", type: "UPDATE" });
const itemForm = reactive({
  name: "",
  type: "WEAPON",
  rarity: "C",
  basePrice: 100,
  isSystemItem: false,
});
const goldForm = reactive({ username: "", amount: 1000 });

const formatNumber = (n) => Number(n).toLocaleString();

const fetchStats = async () => {
  try {
    const res = await axiosClient.get("/admin/stats");
    stats.value = res.data;
  } catch (e) {}
};

const createAnnouncement = async () => {
  try {
    await axiosClient.post("/announcements/create", notiForm);
    alert("Đăng thành công!");
    notiForm.title = "";
    notiForm.content = "";
  } catch (e) {
    alert(e.message);
  }
};

const createItem = async () => {
  await axiosClient.post("/admin/item/create", itemForm);
  alert("Tạo Item thành công!");
  fetchStats();
};

const giveGold = async () => {
  await axiosClient.post("/admin/grant-gold", goldForm);
  alert("Đã chuyển tiền!");
  fetchStats();
};

onMounted(() => fetchStats());
</script>

<style scoped>
.admin-wrapper {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  padding-bottom: 80px;
}
.admin-header {
  padding: 20px;
  margin-bottom: 20px;
  text-align: center;
}
.tabs {
  display: flex;
  gap: 10px;
  margin-top: 15px;
  justify-content: center;
  flex-wrap: wrap;
}
.tabs button {
  background: transparent;
  border: 1px solid #555;
  color: #ccc;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
}
.tabs button.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
  font-weight: bold;
}

.stats-panel {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}
.stat-card {
  padding: 20px;
  text-align: center;
}
.stat-card h3 {
  color: #aaa;
  font-size: 0.9em;
  text-transform: uppercase;
}
.num {
  font-size: 2em;
  font-weight: bold;
}
.gold {
  color: #f1c40f;
}

.form-panel {
  padding: 30px;
  max-width: 500px;
  margin: 0 auto;
}
.form-group {
  margin-bottom: 15px;
}
.form-group label {
  display: block;
  margin-bottom: 5px;
  color: var(--neon-blue);
  font-weight: bold;
}
.neon-input {
  width: 100%;
  padding: 10px;
  background: #1a252f;
  border: 1px solid #444;
  color: white;
  border-radius: 5px;
  box-sizing: border-box;
  margin-bottom: 10px;
}
.grid-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.row {
  display: flex;
  gap: 10px;
}
.row > * {
  flex: 1;
}
</style>
