# Iseng.com
<img width="920" height="533" alt="image" src="https://github.com/user-attachments/assets/a7387f62-356a-4d73-9c6b-cea92c904673" />


Deskripsi singkat mengenai fungsi aplikasi iseng.com
## Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js

## Struktur Folder
```text
iseng/
├── node_modules/      # Folder library (by default)
├── src/
│   ├── controllers/   # Logika pemrosesan request
│   ├── routes/        # Daftar endpoint API
│   └── models/        # Skema atau query database
├── .env               # Menyimpan variabel rahasia (API key, password DB)
├── .gitignore         # Daftar file/folder yang diabaikan Git
├── index.js           # Titik masuk utama aplikasi
└── package.json       # Konfigurasi & daftar dependencies
```

## Cara Menjalankan Project

1. **Clone repository ini**
   ```bash
   git clone
   cd iseng
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment**
   Buat file `.env` di root folder dan sesuaikan isinya:
   ```env
   PORT=3000
   ```

4. **Jalankan server**
   ```bash
   node index.js
   Tips Pengembangan: Gunakan flag bawaan Node.js --watch (node --watch index.js) agar server otomatis restart setiap kali Anda menyimpan perubahan kode.
   ```
