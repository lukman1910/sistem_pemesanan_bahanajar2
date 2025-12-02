const { createApp } = Vue;

createApp({
  data() {
    return {
      totalBahanAjar: 0,
      stokMenipis: 0,
      totalDeliveryOrder: 0,
    };
  },
  mounted() {
    this.loadStats();
  },
  methods: {
    loadStats() {
      // Load data stok bahan ajar dari localStorage
      const savedStok = localStorage.getItem("utStokBahanAjar");
      if (savedStok) {
        const stok = JSON.parse(savedStok);
        this.totalBahanAjar = stok.length;

        // Hitung stok menipis (qty < safety) atau kosong (qty = 0)
        this.stokMenipis = stok.filter(
          (item) => item.qty < item.safety || item.qty === 0
        ).length;
      } else {
        // Default data jika belum ada di localStorage
        this.totalBahanAjar = 4;
        this.stokMenipis = 2;
      }

      // Load data tracking DO dari localStorage
      const savedTracking = localStorage.getItem("utTrackingDO");
      if (savedTracking) {
        const tracking = JSON.parse(savedTracking);
        this.totalDeliveryOrder = Object.keys(tracking).length;
      } else {
        // Default data jika belum ada di localStorage
        this.totalDeliveryOrder = 1;
      }
    },
  },
}).mount("#app");
