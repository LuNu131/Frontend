<template>
  <div class="page-container">
    <GameHeader />
    <div class="market-wrapper">
      <div class="tabs glass-panel">
        <button
          :class="{ active: activeTab === 'buy' }"
          @click="activeTab = 'buy'"
        >
          {{ $t("market.tab_sys") }}
        </button>
        <button
          :class="{ active: activeTab === 'p2p' }"
          @click="activeTab = 'p2p'"
        >
          {{ $t("market.tab_p2p") }}
        </button>
        <button
          :class="{ active: activeTab === 'sell_sys' }"
          @click="activeTab = 'sell_sys'"
        >
          {{ $t("market.tab_sell") }} (NPC)
        </button>
      </div>

      <div v-if="activeTab === 'buy'" class="market-grid">
        <div
          v-for="item in marketStore.shopItems"
          :key="item.itemId"
          class="item-card glass-panel hover-scale"
        >
          <div class="card-top">
            <div class="item-icon">
              <img
                v-if="item.imageUrl"
                :src="item.imageUrl"
                @error="$event.target.style.display = 'none'"
              />
              <span v-else>{{ item.name.charAt(0) }}</span>
            </div>
            <div class="item-meta">
              <div class="item-name text-gradient">{{ item.name }}</div>
              <div class="item-price">
                {{ formatNumber(item.basePrice) }} <i class="fas fa-coins"></i>
              </div>
            </div>
          </div>
          <div class="buy-controls">
            <input
              type="number"
              v-model.number="buyQty[item.itemId]"
              min="1"
              class="qty-input"
              placeholder="1"
            />
            <button @click="handleBuySystem(item)" class="action-btn buy-btn">
              {{ $t("actions.buy") }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'p2p'" class="market-grid">
        <div
          v-if="marketStore.playerListings.length === 0"
          class="empty-state glass-panel"
        >
          Chưa có tin đăng nào.
        </div>
        <div
          v-for="listing in marketStore.playerListings"
          :key="listing.listingId"
          class="item-card glass-panel hover-scale p2p-border"
        >
          <div class="card-top">
            <div class="item-meta">
              <div class="item-name">
                {{ listing.item.name }}
                <span v-if="listing.enhanceLevel > 0" class="enhance-tag"
                  >+{{ listing.enhanceLevel }}</span
                >
              </div>
              <div class="seller-tag">
                <i class="fas fa-user"></i> {{ listing.seller.username }}
              </div>
            </div>
            <div class="item-price">
              {{ formatNumber(listing.price) }} <i class="fas fa-coins"></i>
            </div>
          </div>
          <div class="stock-info">
            {{ $t("market.stock") }}: {{ listing.quantity }}
          </div>
          <div class="buy-controls">
            <input
              type="number"
              v-model.number="p2pQty[listing.listingId]"
              min="1"
              :max="listing.quantity"
              class="qty-input"
              placeholder="1"
            />
            <button
              @click="handleBuyP2P(listing)"
              class="action-btn p2p-buy-btn"
            >
              {{ $t("actions.buy") }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'sell_sys'" class="market-grid">
        <div
          v-if="inventoryStore.items.length === 0"
          class="empty-state glass-panel"
        >
          Túi đồ trống!
        </div>
        <div
          v-for="uItem in inventoryStore.items"
          :key="uItem.userItemId"
          class="item-card glass-panel"
        >
          <div class="card-top">
            <strong>{{ uItem.item.name }}</strong>
            <span class="qty-badge">x{{ uItem.quantity }}</span>
          </div>
          <div class="sell-info">
            Giá NPC:
            <span class="gold"
              >{{ uItem.item.basePrice * 0.5 }} <i class="fas fa-coins"></i
            ></span>
          </div>
          <div class="buy-controls">
            <input
              type="number"
              v-model.number="sellQty[uItem.userItemId]"
              min="1"
              :max="uItem.quantity"
              class="qty-input"
              placeholder="All"
            />
            <button
              v-if="!uItem.isEquipped"
              @click="sellSystem(uItem)"
              class="action-btn btn-danger-3d"
            >
              {{ $t("actions.sell") }}
            </button>
            <span v-else class="warn-text">Đang mặc</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useMarketStore } from "../stores/marketStore";
import { useInventoryStore } from "../stores/inventoryStore";
import GameHeader from "../components/GameHeader.vue";

const marketStore = useMarketStore();
const inventoryStore = useInventoryStore();
const activeTab = ref("buy");
const buyQty = reactive({});
const p2pQty = reactive({});
const sellQty = reactive({});

const formatNumber = (n) => Number(n).toLocaleString();

const handleBuySystem = async (item) => {
  const qty = buyQty[item.itemId] || 1;
  await marketStore.buyItem(item.itemId, qty);
  buyQty[item.itemId] = 1;
};

const handleBuyP2P = async (listing) => {
  const qty = p2pQty[listing.listingId] || 1;
  await marketStore.buyPlayerListing(listing.listingId, qty);
  p2pQty[listing.listingId] = 1;
};

const sellSystem = async (uItem) => {
  const qty = sellQty[uItem.userItemId] || uItem.quantity; // Mặc định bán hết nếu ko nhập
  await marketStore.sellItem(uItem.userItemId, qty);
  inventoryStore.fetchInventory();
};

onMounted(() => {
  marketStore.fetchShopItems();
  marketStore.fetchPlayerListings();
  inventoryStore.fetchInventory();
});
</script>

<style scoped>
.market-wrapper {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  padding-bottom: 80px;
}

.tabs {
  display: flex;
  gap: 10px;
  padding: 10px;
  margin-bottom: 20px;
}
.tabs button {
  flex: 1;
  padding: 10px;
  background: transparent;
  border: none;
  color: #bdc3c7;
  font-weight: bold;
  cursor: pointer;
  border-radius: 6px;
  transition: 0.2s;
}
.tabs button.active {
  background: var(--primary);
  color: white;
}

.market-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 15px;
}

.item-card {
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.p2p-border {
  border: 1px solid var(--accent);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item-icon {
  width: 40px;
  height: 40px;
  background: #333;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.item-icon img {
  width: 80%;
}

.item-name {
  font-weight: bold;
}
.item-price {
  color: var(--accent);
  font-weight: bold;
}
.seller-tag {
  font-size: 0.8em;
  color: #aaa;
}
.enhance-tag {
  color: var(--neon-purple);
}

.buy-controls {
  display: flex;
  gap: 5px;
  margin-top: auto;
}
.qty-input {
  width: 60px;
  background: #1a252f;
  border: 1px solid #444;
  color: white;
  text-align: center;
  border-radius: 4px;
}
.action-btn {
  flex: 1;
  border: none;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  color: white;
}
.buy-btn {
  background: var(--primary);
}
.p2p-buy-btn {
  background: var(--accent);
  color: black;
}

.warn-text {
  color: var(--danger);
  font-size: 0.8em;
  padding: 5px;
}
.empty-state {
  grid-column: 1/-1;
  text-align: center;
  padding: 30px;
  color: #7f8c8d;
}
</style>
