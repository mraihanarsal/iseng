## Struktur Folder

```text
nama-project-saya/
├── node_modules/      # Folder library (jangan di-commit ke Git)
├── src/
│   ├── controllers/   # Logika pemrosesan request
│   ├── routes/        # Daftar endpoint API
│   └── models/        # Skema atau query database
├── .env               # Menyimpan variabel rahasia (API key, password DB)
├── .gitignore         # Daftar file/folder yang diabaikan Git
├── index.js           # Titik masuk utama aplikasi
└── package.json       # Konfigurasi & daftar dependencies
```
