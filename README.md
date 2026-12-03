# One Vision — Website Percetakan & Studio Desain

Website resmi **One Vision** (SMKN 4 Penajam Paser Utara).

## Cara Publish ke GitHub Pages

Proyek ini sudah dilengkapi workflow otomatis di `.github/workflows/deploy.yml` dan script terminal `publish-github.sh`.

### Opsi 1: Menggunakan Script Terminal (`publish-github.sh`)

1. Buat repository baru (kosong) di GitHub, misalnya `one-vision`.
2. Jalankan perintah berikut di terminal proyek:

```bash
chmod +x publish-github.sh
./publish-github.sh https://github.com/USERNAME/one-vision.git
```

3. Buka repository Anda di GitHub -> **Settings** -> **Pages** -> pada **Source**, pilih **GitHub Actions**.
4. Setelah workflow selesai berjalan di tab **Actions**, website dapat langsung diakses melalui URL GitHub Pages Anda (`https://USERNAME.github.io/one-vision/`).

### Opsi 2: Push Manual

```bash
git init -b main
git add -A
git commit -m "Publish website One Vision"
git remote add origin https://github.com/USERNAME/one-vision.git
git push -u origin main
```

Lalu aktifkan **Settings -> Pages -> Source: GitHub Actions** pada repository GitHub Anda.
