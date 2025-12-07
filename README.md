Langkah-Langkah Instalasi
Ikuti langkah-langkah berikut untuk menginstal dan menyiapkan semua dependensi proyek:

1. Kloning Repositori
Jika Anda belum mengkloning repositori, lakukan langkah ini terlebih dahulu.

git clone (https://github.com/mguston12/sharing-vision-frontend.git)
cd sharing-vision-frontend 

2. Instalasi Dependensi
Jalankan perintah berikut untuk menginstal semua paket Node.js yang diperlukan, termasuk CoreUI dan ikon yang hilang:

Bash

npm install
npm install @coreui/icons-react @coreui/icons


Cara Menjalankan Aplikasi

1. Pastikan Backend Berjalan
Sangat Penting: Aplikasi frontend memerlukan API backend Go Anda untuk berjalan pada http://localhost:8080. Pastikan Anda sudah menjalankan server backend Anda sebelum melanjutkan.

2. Jalankan Server Frontend
Jalankan perintah berikut di direktori proyek frontend Anda:

Bash

npm start
Aplikasi akan secara otomatis terbuka di browser Anda, biasanya pada http://localhost:3000.