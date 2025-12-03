import { defineStore } from "pinia";
import axiosClient from "../api/axiosClient";
import router from "../router";

export const useCharacterStore = defineStore("character", {
  state: () => ({
    character: null,
    isLoading: false,
    logs: [],
  }),

  actions: {
    async fetchCharacter() {
      this.isLoading = true;
      try {
        const res = await axiosClient.get("/character/me");
        this.character = res.data || null;
      } catch (error) {
        console.error("Lỗi tải nhân vật:", error);
        if (error.response && error.response.status === 403) {
          router.push("/login");
        }
      } finally {
        this.isLoading = false;
      }
    },

    async createCharacter(name) {
      try {
        const res = await axiosClient.post("/character/create", { name });
        this.character = res.data;
        return true;
      } catch (error) {
        alert(error.response?.data || "Tạo thất bại");
        return false;
      }
    },

    // === CẬP NHẬT LOGIC CAPTCHA Ở ĐÂY ===
    async explore() {
      if (!this.character || this.character.energy < 1) return;

      try {
        const res = await axiosClient.post("/exploration/explore");
        const data = res.data;

        this.character.energy = data.currentEnergy;
        if (data.newLevel) {
          await this.fetchCharacter();
        } else {
          this.character.currentExp += data.expGained || 0;
        }

        this.logs.unshift({
          id: Date.now(),
          message: data.message,
          type: data.rewardType,
        });

        if (this.logs.length > 20) this.logs.pop();
      } catch (error) {
        // Lấy thông báo lỗi từ Backend
        const msg =
          error.response?.data?.message ||
          error.response?.data ||
          "Lỗi kết nối";

        // Nếu Backend báo CAPTCHA -> Ném lỗi để View xử lý
        if (msg === "CAPTCHA_REQUIRED") {
          throw new Error("CAPTCHA");
        }

        // Các lỗi khác thì hiện Log đỏ
        this.logs.unshift({
          id: Date.now(),
          message: "❌ " + msg,
          type: "ERROR",
        });
      }
    },
  },
});
