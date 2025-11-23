🧩 Praktikum 7 — RESTful API Hardening

Nama: Ghefira Nur Fatima
NIM: 230104040121
Resource: courses

📘 Deskripsi

Praktikum 7 bertujuan memperkuat API UTS dengan fitur keamanan dan observability, yaitu:

Helmet, CORS, Rate Limiter

dotenv (.env)

Morgan Logging

Global Error Handler

Monitoring: /api/health, /api/metrics

API tetap menggunakan resource courses dan berfungsi penuh (CRUD).

⚙ Cara Menjalankan
npm install
npm run dev


Pastikan file .env berisi:

PORT=3000
NODE_ENV=development
RATE_LIMIT=100
FRONTEND_ORIGIN=http://localhost:5173


Akses API utama:

http://localhost:3000/api/info

🔐 Fitur Hardening

Helmet: mengaktifkan security headers

CORS: membatasi origin

Rate Limiting: mencegah spam/DDoS

Morgan: logging request

Error Handler: menangani error global

Health Check: /api/health

Metrics: /api/metrics

🧪 Pengujian Endpoint
A. Hardening & Monitoring

GET /api/info → 200

GET /api/health → 200

GET /api/metrics → 200

B. CRUD Courses

GET /api/courses → 200

POST sukses → 201

POST gagal → 400

PUT id → 200

DELETE id → 204

C. Keamanan

Spam GET /api/courses → 429 Rate Limit

📸 Evidence

🧱 Kesimpulan

Seluruh fitur hardening dan observability berhasil diterapkan. API courses berjalan stabil, aman, dan sesuai standar RESTful setelah penambahan Helmet, CORS, Rate Limiter, logging, dan endpoint monitoring.