import { createI18n } from "vue-i18n";

// Lấy ngôn ngữ đã lưu, mặc định là 'vi'
const savedLocale = localStorage.getItem("user_lang") || "vi";

const messages = {
  vi: {
    menu: {
      home: "Trang Chủ",
      game: "Vào Game",
      inventory: "Túi Đồ",
      market: "Chợ Đen",
      friends: "Hảo Hữu",
      rank: "Xếp Hạng",
      admin: "Quản Trị",
      logout: "Đăng Xuất",
      profile: "Hồ Sơ",
    },
    stats: {
      atk: "Tấn Công",
      def: "Phòng Thủ",
      hp: "Sinh Lực",
      spd: "Tốc Độ",
      crit: "Chí Mạng",
      energy: "Năng Lượng",
      level: "Cấp độ",
    },
    actions: {
      explore: "Khám Phá",
      attack: "Tấn Công",
      buy: "Mua",
      sell: "Bán",
      equip: "Trang Bị",
      unequip: "Gỡ Bỏ",
      enhance: "Cường Hóa",
      sell_system: "Bán Shop (NPC)",
      sell_p2p: "Đăng Bán (P2P)",
    },
    market: {
      tab_sys: "Cửa Hàng",
      tab_p2p: "Chợ Người Chơi",
      tab_sell: "Bán Ve Chai",
      stock: "Tồn kho",
      price: "Giá",
      seller: "Người bán",
    },
    common: {
      confirm: "Xác nhận",
      cancel: "Hủy",
      success: "Thành công",
      error: "Lỗi",
    },
  },
  en: {
    menu: {
      home: "Home",
      game: "Play Game",
      inventory: "Inventory",
      market: "Market",
      friends: "Friends",
      rank: "Leaderboard",
      admin: "Admin",
      logout: "Logout",
      profile: "Profile",
    },
    stats: {
      atk: "Attack",
      def: "Defense",
      hp: "Health",
      spd: "Speed",
      crit: "Crit Rate",
      energy: "Energy",
      level: "Level",
    },
    actions: {
      explore: "Explore",
      attack: "Attack",
      buy: "Buy",
      sell: "Sell",
      equip: "Equip",
      unequip: "Unequip",
      enhance: "Enhance",
      sell_system: "Sell to NPC",
      sell_p2p: "Sell on Market",
    },
    market: {
      tab_sys: "System Shop",
      tab_p2p: "Player Market",
      tab_sell: "Sell Items",
      stock: "Stock",
      price: "Price",
      seller: "Seller",
    },
    common: {
      confirm: "Confirm",
      cancel: "Cancel",
      success: "Success",
      error: "Error",
    },
  },
};

const i18n = createI18n({
  legacy: false, // Dùng Composition API
  locale: savedLocale,
  fallbackLocale: "vi",
  messages,
});

export default i18n;
