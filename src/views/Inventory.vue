<template>
  <div class="inventory-page">
    <div class="page-header glass-panel">
      <h2 class="text-gradient">
        <i class="fas fa-box-open"></i> {{ $t("menu.inventory") }}
      </h2>

      <div class="filters">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="filter-btn"
          :class="{ active: activeFilter === tab.key }"
          @click="activeFilter = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div v-if="inventoryStore.isLoading" class="loading-state">
      <i class="fas fa-circle-notch fa-spin"></i> Đang tải kho...
    </div>

    <div v-else class="inventory-grid">
      <transition-group name="list">
        <div
          v-for="uItem in filteredItems"
          :key="uItem.userItemId"
          class="item-card glass-panel hover-scale"
          :class="[
            'rarity-' + uItem.item.rarity,
            { equipped: uItem.isEquipped },
          ]"
        >
          <div class="card-top">
            <div class="item-icon">
              <span v-if="!uItem.item.imageUrl" class="placeholder-icon">{{
                uItem.item.name.charAt(0)
              }}</span>
              <img
                v-else
                :src="uItem.item.imageUrl"
                @error="$event.target.style.display = 'none'"
              />
              <div class="qty-badge" v-if="uItem.quantity > 1">
                x{{ uItem.quantity }}
              </div>
            </div>
            <div class="item-meta">
              <div class="item-name">
                {{ uItem.item.name }}
                <span v-if="uItem.enhanceLevel > 0" class="enhance-tag"
                  >+{{ uItem.enhanceLevel }}</span
                >
              </div>
              <div class="item-type">
                {{ uItem.item.type }} • {{ uItem.item.rarity }}
              </div>
            </div>
          </div>

          <div class="item-stats" v-if="hasStats(uItem.item)">
            <div v-if="uItem.item.atkBonus" class="stat-pill atk">
              <i class="fas fa-sword"></i> {{ getTotalStat(uItem, "atk") }}
            </div>
            <div v-if="uItem.item.defBonus" class="stat-pill def">
              <i class="fas fa-shield-alt"></i> {{ getTotalStat(uItem, "def") }}
            </div>
          </div>

          <div class="card-actions">
            <button
              v-if="canEquip(uItem)"
              @click="inventoryStore.equipItem(uItem.userItemId)"
              class="action-btn equip"
            >
              {{
                uItem.isEquipped ? $t("actions.unequip") : $t("actions.equip")
              }}
            </button>

            <button
              v-if="canEnhance(uItem)"
              @click="inventoryStore.enhanceItem(uItem.userItemId)"
              class="action-btn enhance"
            >
              <i class="fas fa-hammer"></i> UP
            </button>

            <button
              v-if="!uItem.isEquipped"
              @click="openSellModal(uItem)"
              class="action-btn sell"
            >
              <i class="fas fa-coins"></i>
            </button>
          </div>

          <div v-if="uItem.isEquipped" class="equipped-overlay">
            <i class="fas fa-check-circle"></i>
          </div>
        </div>
      </transition-group>
    </div>

    <div
      v-if="filteredItems.length === 0 && !inventoryStore.isLoading"
      class="empty-state glass-panel"
    >
      <i class="fas fa-inbox"></i>
      <p>Không có vật phẩm nào trong mục này.</p>
    </div>

    <div
      v-if="showSellModal"
      class="modal-overlay"
      @click.self="showSellModal = false"
    >
      <div class="modal-box glass-panel">
        <h3>
          Đăng Bán:
          <span class="text-gradient">{{ selectedItem?.item.name }}</span>
        </h3>

        <div class="input-group">
          <label>Giá bán (Vàng):</label>
          <input
            v-model.number="sellPrice"
            type="number"
            class="neon-input"
            placeholder="Nhập giá..."
          />
        </div>

        <div class="input-group">
          <label>Số lượng (Max: {{ selectedItem?.quantity }}):</label>
          <input
            v-model.number="sellQty"
            type="number"
            class="neon-input"
            min="1"
            :max="selectedItem?.quantity"
          />
        </div>

        <div class="modal-actions">
          <button @click="confirmSell" class="btn-3d">Đăng Bán</button>
          <button @click="showSellModal = false" class="btn-3d btn-danger-3d">
            Hủy
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useInventoryStore } from "../stores/inventoryStore";
import { useMarketStore } from "../stores/marketStore";

const inventoryStore = useInventoryStore();
const marketStore = useMarketStore();

const activeFilter = ref("ALL");
const tabs = [
  { key: "ALL", label: "Tất Cả" },
  { key: "EQUIP", label: "Trang Bị" },
  { key: "MATERIAL", label: "Nguyên Liệu" },
];

// Modal State
const showSellModal = ref(false);
const selectedItem = ref(null);
const sellPrice = ref(0);
const sellQty = ref(1);

const filteredItems = computed(() => {
  if (activeFilter.value === "ALL") return inventoryStore.items;
  if (activeFilter.value === "EQUIP") {
    return inventoryStore.items.filter((i) =>
      ["WEAPON", "ARMOR", "HELMET", "BOOTS"].includes(i.item.type)
    );
  }
  if (activeFilter.value === "MATERIAL") {
    return inventoryStore.items.filter((i) =>
      ["MATERIAL", "CONSUMABLE"].includes(i.item.type)
    );
  }
  return [];
});

// Helper functions
const hasStats = (item) => item.atkBonus || item.defBonus || item.hpBonus;
const canEquip = (uItem) =>
  ["WEAPON", "ARMOR", "HELMET"].includes(uItem.item.type);
const canEnhance = (uItem) => canEquip(uItem); // Có thể nâng cấp đk enhance
const getTotalStat = (uItem, type) => {
  if (type === "atk") return uItem.item.atkBonus + uItem.enhanceLevel * 2;
  if (type === "def") return uItem.item.defBonus + uItem.enhanceLevel;
  return 0;
};

const openSellModal = (uItem) => {
  selectedItem.value = uItem;
  sellPrice.value = uItem.item.basePrice * 1.5;
  sellQty.value = 1;
  showSellModal.value = true;
};

const confirmSell = async () => {
  await marketStore.createListing(
    selectedItem.value.userItemId,
    sellPrice.value,
    sellQty.value
  );
  showSellModal.value = false;
};

onMounted(() => {
  inventoryStore.fetchInventory();
});
</script>

<style scoped>
.inventory-page {
  padding-bottom: 80px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 25px;
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 15px;
}
.page-header h2 {
  margin: 0;
  font-size: 1.8em;
}

.filters {
  display: flex;
  gap: 10px;
  background: rgba(0, 0, 0, 0.2);
  padding: 5px;
  border-radius: 8px;
}
.filter-btn {
  background: transparent;
  border: none;
  color: #bdc3c7;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;
}
.filter-btn.active {
  background: var(--primary);
  color: white;
  box-shadow: 0 2px 10px rgba(66, 185, 131, 0.4);
}

.inventory-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 15px;
}

/* CARD STYLES */
.item-card {
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  overflow: hidden;
  border-left: 4px solid transparent;
}
/* Rarity Borders */
.rarity-C {
  border-left-color: #bdc3c7;
}
.rarity-B {
  border-left-color: #3498db;
}
.rarity-A {
  border-left-color: #9b59b6;
}
.rarity-S {
  border-left-color: #f1c40f;
}
.rarity-SR {
  border-left-color: #e74c3c;
}

.equipped {
  background: rgba(46, 204, 113, 0.15);
  border-color: #2ecc71;
}

.card-top {
  display: flex;
  gap: 12px;
  align-items: center;
}
.item-icon {
  width: 50px;
  height: 50px;
  background: #1a252f;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.item-icon img {
  width: 80%;
  height: 80%;
  object-fit: contain;
}
.placeholder-icon {
  font-size: 1.5em;
  color: #555;
  font-weight: bold;
}
.qty-badge {
  position: absolute;
  bottom: -5px;
  right: -5px;
  background: #34495e;
  color: white;
  font-size: 0.7em;
  padding: 2px 5px;
  border-radius: 4px;
  border: 1px solid #555;
}

.item-meta {
  flex: 1;
}
.item-name {
  font-weight: bold;
  font-size: 1em;
  color: #ecf0f1;
}
.enhance-tag {
  color: #f1c40f;
  font-size: 0.9em;
}
.item-type {
  font-size: 0.75em;
  color: #95a5a6;
  text-transform: uppercase;
}

.item-stats {
  display: flex;
  gap: 5px;
}
.stat-pill {
  font-size: 0.75em;
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  gap: 4px;
}
.atk {
  color: #e74c3c;
}
.def {
  color: #3498db;
}

.card-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}
.action-btn {
  flex: 1;
  border: none;
  padding: 6px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85em;
  font-weight: bold;
  color: white;
  transition: 0.2s;
}
.equip {
  background: #34495e;
}
.equip:hover {
  background: #2c3e50;
}
.enhance {
  background: #8e44ad;
  flex: 0.6;
}
.enhance:hover {
  background: #9b59b6;
}
.sell {
  background: #e67e22;
  flex: 0.4;
}
.sell:hover {
  background: #d35400;
}

.equipped-overlay {
  position: absolute;
  top: 5px;
  right: 5px;
  color: #2ecc71;
  font-size: 1.2em;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  padding: 2px;
}

/* MODAL */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 2000;
  display: flex;
  justify-content: center;
  align-items: center;
  backdrop-filter: blur(5px);
}
.modal-box {
  width: 350px;
  padding: 25px;
  text-align: center;
  animation: zoomIn 0.3s;
}
.input-group {
  margin-bottom: 15px;
  text-align: left;
}
.input-group label {
  display: block;
  margin-bottom: 5px;
  font-size: 0.9em;
  color: #ccc;
}
.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}

@keyframes zoomIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@media (max-width: 600px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .filters {
    width: 100%;
    justify-content: space-between;
  }
  .filter-btn {
    flex: 1;
    text-align: center;
  }
}
</style>
