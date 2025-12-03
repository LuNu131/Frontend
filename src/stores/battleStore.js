import { defineStore } from "pinia";
import axiosClient from "../api/axiosClient";
import { useCharacterStore } from "./characterStore";
import { useAuthStore } from "./authStore";

export const useBattleStore = defineStore("battle", {
  state: () => ({
    enemy: null,
    enemyHp: 0,
    playerHp: 0,
    combatLogs: [],
    status: "IDLE",
    isLoading: false,
    skills: [], // List skill
  }),
  actions: {
    async startBattle() {
      this.isLoading = true;
      this.combatLogs = [];
      try {
        // Lấy cả trận đấu và list skill
        const [resBattle, resSkills] = await Promise.all([
          axiosClient.post("/battle/start"),
          axiosClient.get("/battle/skills"),
        ]);

        const data = resBattle.data;
        this.enemy = data.enemy;
        this.enemyHp = data.enemyHp;
        this.playerHp = data.playerHp;
        this.status = data.status;
        this.combatLogs.push(...data.combatLog);

        this.skills = resSkills.data; // Lưu skill
      } catch (e) {
        alert(e.response?.data || "Lỗi");
      } finally {
        this.isLoading = false;
      }
    },

    async attack() {
      if (this.status !== "ONGOING") return;
      this.isLoading = true;
      try {
        const res = await axiosClient.post("/battle/attack", {
          enemyId: this.enemy.enemyId,
          enemyHp: this.enemyHp,
        });
        this.handleResult(res.data);
      } catch (e) {
        alert(e.message);
      } finally {
        this.isLoading = false;
      }
    },

    // ACTION DÙNG SKILL
    async useSkill(skillId) {
      if (this.status !== "ONGOING") return;
      this.isLoading = true;
      try {
        const res = await axiosClient.post("/battle/skill", {
          enemyId: this.enemy.enemyId,
          enemyHp: this.enemyHp,
          skillId: skillId,
        });
        this.handleResult(res.data);
      } catch (e) {
        // Nếu lỗi (vd thiếu mana), hiện thông báo
        alert("⚠️ " + (e.response?.data || "Lỗi skill"));
      } finally {
        this.isLoading = false;
      }
    },

    handleResult(data) {
      this.enemyHp = data.enemyHp;
      this.playerHp = data.playerHp;
      this.status = data.status;
      this.combatLogs.push(...data.combatLog);

      const charStore = useCharacterStore();
      charStore.character.hp = data.playerHp;
      // Nếu dùng skill tốn mana, update lại UI mana
      charStore.fetchCharacter(); // Gọi nhẹ để đồng bộ Mana/HP chuẩn

      if (this.status === "VICTORY") {
        const authStore = useAuthStore();
        authStore.fetchProfile();
      }

      // Scroll log
      setTimeout(() => {
        const logDiv = document.querySelector(".combat-log");
        if (logDiv) logDiv.scrollTop = logDiv.scrollHeight;
      }, 100);
    },

    resetBattle() {
      this.enemy = null;
      this.status = "IDLE";
      this.combatLogs = [];
    },
  },
});
