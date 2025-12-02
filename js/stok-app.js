const { createApp } = Vue;

createApp({
  data() {
    // Load data dari localStorage
    const savedStok = localStorage.getItem("utStokBahanAjar");
    const defaultStok = [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>",
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh <u>pendingin</u> untuk kit basah",
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder",
      },
    ];

    return {
      menuOpen: false,

      // Data Master
      upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
      kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],

      // Data Stok Bahan Ajar (load dari localStorage atau default)
      stok: savedStok ? JSON.parse(savedStok) : defaultStok,

      // Filter & Sort
      filterUpbjj: "",
      filterKategori: "",
      filterStockWarning: "",
      sortBy: "",

      // Forms
      showAddForm: false,
      showEditForm: false,
      editingIndex: -1,
      editingBahan: {},
      newBahan: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        qty: 0,
        safety: 0,
        harga: 0,
        catatan: "",
      },
    };
  },
  computed: {
    availableKategori() {
      if (!this.filterUpbjj) return [];
      const kategoriSet = new Set();
      this.stok
        .filter((item) => item.upbjj === this.filterUpbjj)
        .forEach((item) => kategoriSet.add(item.kategori));
      return Array.from(kategoriSet);
    },

    filteredBahanAjar() {
      let result = [...this.stok];

      // Filter by UT-Daerah
      if (this.filterUpbjj) {
        result = result.filter((item) => item.upbjj === this.filterUpbjj);
      }

      // Filter by Kategori
      if (this.filterKategori) {
        result = result.filter((item) => item.kategori === this.filterKategori);
      }

      // Filter by Stock Warning
      if (this.filterStockWarning === "low") {
        result = result.filter(
          (item) => item.qty < item.safety || item.qty === 0
        );
      } else if (this.filterStockWarning === "empty") {
        result = result.filter((item) => item.qty === 0);
      }

      // Sort
      if (this.sortBy === "judul") {
        result.sort((a, b) => a.judul.localeCompare(b.judul));
      } else if (this.sortBy === "judul-desc") {
        result.sort((a, b) => b.judul.localeCompare(a.judul));
      } else if (this.sortBy === "stock") {
        result.sort((a, b) => a.qty - b.qty);
      } else if (this.sortBy === "stock-desc") {
        result.sort((a, b) => b.qty - a.qty);
      } else if (this.sortBy === "harga") {
        result.sort((a, b) => a.harga - b.harga);
      } else if (this.sortBy === "harga-desc") {
        result.sort((a, b) => b.harga - a.harga);
      }

      return result;
    },
  },
  methods: {
    onUpbjjChange() {
      // Reset kategori filter
      this.filterKategori = "";
    },

    resetFilters() {
      this.filterUpbjj = "";
      this.filterKategori = "";
      this.filterStockWarning = "";
      this.sortBy = "";
    },

    editBahan(index) {
      // Menemukan index sebenarnya di stock array yang asli
      const item = this.filteredBahanAjar[index];
      const actualIndex = this.stok.findIndex((b) => b.kode === item.kode);

      this.editingIndex = actualIndex;
      this.editingBahan = { ...this.stok[actualIndex] };
      this.showEditForm = true;
    },

    saveEdit() {
      this.stok[this.editingIndex] = { ...this.editingBahan };
      this.saveToLocalStorage(); // Simpan ke localStorage
      this.showEditForm = false;
      this.editingIndex = -1;
      this.editingBahan = {};
    },

    cancelEdit() {
      this.showEditForm = false;
      this.editingIndex = -1;
      this.editingBahan = {};
    },

    addBahanAjar() {
      const newItem = {
        ...this.newBahan,
        catatanHTML: this.newBahan.catatan,
      };
      this.stok.push(newItem);
      this.saveToLocalStorage(); // Simpan ke localStorage
      this.showAddForm = false;
      this.newBahan = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        qty: 0,
        safety: 0,
        harga: 0,
        catatan: "",
      };
      alert("Bahan ajar berhasil ditambahkan!");
    },

    cancelAddForm() {
      this.showAddForm = false;
      this.newBahan = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        qty: 0,
        safety: 0,
        harga: 0,
        catatan: "",
      };
    },

    // Method untuk menyimpan ke localStorage
    saveToLocalStorage() {
      localStorage.setItem("utStokBahanAjar", JSON.stringify(this.stok));
    },
  },
}).mount("#app");
