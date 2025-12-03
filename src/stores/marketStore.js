import { defineStore } from "pinia";
import axiosClient from "../api/axiosClient";
import { useInventoryStore } from "./inventoryStore";
import { useAuthStore } from "./authStore";

export const useMarketStore = defineStore("market", {
  state: () => ({
    shopItems: [], // Hàng hệ thống
    playerListings: [], // Hàng người chơi (MỚI)
    isLoading: false,
  }),
  actions: {
    async fetchShopItems() {
      this.isLoading = true;
      try {
        const res = await axiosClient.get("/market/shop-items");
        this.shopItems = res.data;
      } catch (e) {
        console.error(e);
      } finally {
        this.isLoading = false;
      }
    },

    // Lấy danh sách P2P
    async fetchPlayerListings() {
      this.isLoading = true;
      try {
        const res = await axiosClient.get("/market/listings");
        this.playerListings = res.data;
      } catch (e) {
        console.error(e);
      } finally {
        this.isLoading = false;
      }
    },

    // Mua hàng hệ thống
    async buyItem(itemId) {
      try {
        const res = await axiosClient.post(`/market/buy/${itemId}`);
        alert(res.data);
        const invStore = useInventoryStore();
        await invStore.fetchInventory();
        const authStore = useAuthStore();
        await authStore.fetchProfile(); // Refresh tiền
      } catch (error) {
        alert(error.response?.data || "Mua thất bại");
      }
    },

    // Bán cho hệ thống (cũ)
    async sellItem(userItemId) {
      if (!confirm("Bán cho NPC chỉ được 50% giá. Bạn chắc chứ?")) return;
      try {
        const res = await axiosClient.post(`/market/sell/${userItemId}`);
        alert(res.data);
        const invStore = useInventoryStore();
        await invStore.fetchInventory();
        const authStore = useAuthStore();
        await authStore.fetchProfile();
      } catch (error) {
        alert(error.response?.data || "Bán thất bại");
      }
    },

    // Đăng bán P2P (MỚI)
    async createListing(userItemId, price) {
      try {
        const res = await axiosClient.post("/market/create-listing", {
          userItemId,
          price,
          quantity: 1,
        });
        alert(res.data);
        // Refresh
        const invStore = useInventoryStore();
        await invStore.fetchInventory();
        await this.fetchPlayerListings();
      } catch (e) {
        alert(e.response?.data || "Lỗi đăng bán");
      }
    },

    // Mua hàng P2P (MỚI)
    async buyPlayerListing(listingId) {
      if (!confirm("Mua món này từ người chơi?")) return;
      try {
        const res = await axiosClient.post(`/market/buy-listing/${listingId}`);
        alert(res.data);

        await this.fetchPlayerListings(); // Cập nhật lại chợ
        const authStore = useAuthStore();
        await authStore.fetchProfile(); // Trừ tiền
        const invStore = useInventoryStore();
        await invStore.fetchInventory(); // Đồ vào túi
      } catch (e) {
        alert(e.response?.data || "Lỗi mua hàng");
      }
    },
  },
});
