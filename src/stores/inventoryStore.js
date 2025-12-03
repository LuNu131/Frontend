import { defineStore } from "pinia";
import axiosClient from "../api/axiosClient";
import { useCharacterStore } from "./characterStore"; // Để refresh stats nếu đang mặc

export const useInventoryStore = defineStore("inventory", {
  state: () => ({
    items: [],
    isLoading: false,
  }),
  actions: {
    async fetchInventory() {
      this.isLoading = true;
      try {
        const res = await axiosClient.get("/inventory/me");
        this.items = res.data;
      } catch (error) {
        console.error("Lỗi tải túi đồ:", error);
      } finally {
        this.isLoading = false;
      }
    },

    async equipItem(id) {
      try {
        const res = await axiosClient.post(`/inventory/equip/${id}`);
        alert(res.data);
        await this.fetchInventory();
        const charStore = useCharacterStore();
        await charStore.fetchCharacter();
      } catch (error) {
        alert(error.response?.data || "Lỗi");
      }
    },

    async unequipItem(id) {
      try {
        const res = await axiosClient.post(`/inventory/unequip/${id}`);
        alert(res.data);
        await this.fetchInventory();
        const charStore = useCharacterStore();
        await charStore.fetchCharacter();
      } catch (error) {
        alert(error.response?.data || "Lỗi");
      }
    },

    // ACTION MỚI
    async enhanceItem(id) {
      if (
        !confirm(
          "Cường hóa sẽ tốn Vàng, Gỗ/Đá. Tỷ lệ thành công giảm dần. Bạn muốn thử vận may?"
        )
      )
        return;

      try {
        const res = await axiosClient.post(`/inventory/enhance/${id}`);
        alert(res.data);

        await this.fetchInventory(); // Refresh để thấy cấp +

        // Refresh char stats vì nếu thành công stats sẽ tăng
        const charStore = useCharacterStore();
        await charStore.fetchCharacter();
      } catch (error) {
        alert(error.response?.data || "Cường hóa thất bại");
      }
    },
  },
});
