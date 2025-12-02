const { createApp } = Vue;

createApp({
  data() {
    // Load data dari localStorage atau gunakan default
    const savedTracking = localStorage.getItem("utTrackingDO");
    const defaultTracking = {
      "DO2025-0001": {
        nim: "123456789",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE",
        tanggalKirim: "2025-08-25",
        paket: "PAKET-UT-001",
        total: 120000,
        perjalanan: [
          {
            waktu: "2025-08-26 08:44:01",
            keterangan: "Diteruskan ke Kantor Tujuan",
          },
          {
            waktu: "2025-08-25 14:07:56",
            keterangan: "Tiba di Hub: JAKSEL",
          },
          {
            waktu: "2025-08-25 10:12:20",
            keterangan: "Penerimaan di Loket: TANGSEL",
          },
        ],
      },
    };

    return {
      menuOpen: false,
      searchDO: "",
      showAddDOForm: false,

      // Data Master
      paket: [
        {
          kode: "PAKET-UT-001",
          nama: "PAKET IPS Dasar",
          isi: ["EKMA4116", "EKMA4115"],
          harga: 120000,
        },
        {
          kode: "PAKET-UT-002",
          nama: "PAKET IPA Dasar",
          isi: ["BIOL4201", "FISIP4001"],
          harga: 140000,
        },
      ],

      // Data Tracking DO (load dari localStorage atau default)
      tracking: savedTracking ? JSON.parse(savedTracking) : defaultTracking,

      // Form
      selectedPaket: null,
      newDO: {
        nim: "",
        nama: "",
        ekspedisi: "",
        paketKode: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
        totalHarga: 0,
      },
    };
  },
  computed: {
    filteredDeliveryOrders() {
      if (!this.searchDO) {
        return this.tracking;
      }
      const search = this.searchDO.toLowerCase();
      const filtered = {};
      for (const [doNumber, doData] of Object.entries(this.tracking)) {
        if (doNumber.toLowerCase().includes(search)) {
          filtered[doNumber] = doData;
        }
      }
      return filtered;
    },
  },
  methods: {
    generateDONumber() {
      const year = new Date().getFullYear();
      const count = Object.keys(this.tracking).length + 1;
      const sequence = String(count).padStart(3, "0");
      return `DO${year}-${sequence}`;
    },

    onPaketChange() {
      if (this.newDO.paketKode) {
        this.selectedPaket = this.paket.find(
          (p) => p.kode === this.newDO.paketKode
        );
        this.newDO.totalHarga = this.selectedPaket
          ? this.selectedPaket.harga
          : 0;
      } else {
        this.selectedPaket = null;
        this.newDO.totalHarga = 0;
      }
    },

    addDeliveryOrder() {
      const doNumber = this.generateDONumber();
      const paket = this.paket.find((p) => p.kode === this.newDO.paketKode);

      this.tracking[doNumber] = {
        nim: this.newDO.nim,
        nama: this.newDO.nama,
        status: "Dikemas",
        ekspedisi: this.newDO.ekspedisi,
        tanggalKirim: this.newDO.tanggalKirim,
        paket: this.newDO.paketKode,
        total: this.newDO.totalHarga,
        perjalanan: [
          {
            waktu: `${this.newDO.tanggalKirim} ${new Date()
              .toTimeString()
              .slice(0, 8)}`,
            keterangan: "Paket sedang dikemas di Gudang UT",
          },
        ],
      };

      this.saveToLocalStorage(); // Simpan ke localStorage

      this.showAddDOForm = false;
      this.newDO = {
        nim: "",
        nama: "",
        ekspedisi: "",
        paketKode: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
        totalHarga: 0,
      };
      this.selectedPaket = null;
      alert(`Delivery Order ${doNumber} berhasil ditambahkan!`);
    },

    cancelAddDO() {
      this.showAddDOForm = false;
      this.newDO = {
        nim: "",
        nama: "",
        ekspedisi: "",
        paketKode: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
        totalHarga: 0,
      };
      this.selectedPaket = null;
    },

    getStatusClass(status) {
      const statusMap = {
        Terkirim: "bg-green-100 text-green-800",
        Diterima: "bg-green-100 text-green-800",
        "Dalam Pengiriman": "bg-blue-100 text-blue-800",
        "Dalam Perjalanan": "bg-blue-100 text-blue-800",
        Diproses: "bg-yellow-100 text-yellow-800",
        Dikemas: "bg-orange-100 text-orange-800",
      };
      return statusMap[status] || "bg-gray-100 text-gray-800";
    },

    formatRupiah(amount) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(amount);
    },

    // Method untuk menyimpan ke localStorage
    saveToLocalStorage() {
      localStorage.setItem("utTrackingDO", JSON.stringify(this.tracking));
    },
  },
}).mount("#app");
