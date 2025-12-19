# 🚀 Kurulum Rehberi / Installation Guide

## Türkçe

### Gereksinimler
- Node.js 18 veya üzeri
- Docker Desktop
- Git

### Adım 1: Projeyi İndir
```bash
# ZIP dosyasını çıkart veya git clone yap
cd kerem-ai-analytics-panel
```

### Adım 2: Bağımlılıkları Yükle
```bash
npm install
```

### Adım 3: Plugin'i Derle
```bash
npm run build
```

### Adım 4: Grafana'yı Başlat
```bash
docker compose up -d
```

### Adım 5: Grafana'ya Eriş
1. Tarayıcıda aç: **http://localhost:3000**
2. Kullanıcı adı: `admin`
3. Şifre: `admin`

### Adım 6: Panel Ekle
1. Sol menüden **Dashboards** → **New Dashboard**
2. **Add visualization**
3. **AI Analytics Panel** seç
4. Panel ayarlarını düzenle

---

## English

### Requirements
- Node.js 18+
- Docker Desktop
- Git

### Step 1: Download Project
```bash
cd kerem-ai-analytics-panel
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Build Plugin
```bash
npm run build
```

### Step 4: Start Grafana
```bash
docker compose up -d
```

### Step 5: Access Grafana
1. Open browser: **http://localhost:3000**
2. Username: `admin`
3. Password: `admin`

### Step 6: Add Panel
1. Go to **Dashboards** → **New Dashboard**
2. Click **Add visualization**
3. Select **AI Analytics Panel**
4. Configure panel options

---

## Sorun Giderme / Troubleshooting

### Plugin görünmüyor / Plugin not visible
```bash
# Grafana'yı yeniden başlat
docker compose restart grafana
```

### Build hatası / Build error
```bash
# node_modules sil ve tekrar yükle
rm -rf node_modules
npm install
npm run build
```

### Port kullanımda / Port in use
```bash
# Docker container'ları durdur
docker compose down
# Tekrar başlat
docker compose up -d
```

---

**Developed by Kerem Özdemir - 2023502084 | MIS 233 Fall 2025**
