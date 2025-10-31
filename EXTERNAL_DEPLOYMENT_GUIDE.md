# 🚀 AKER OTOMOTİV - Dış Platform Deployment Rehberi

## 📋 Genel Bakış

Bu rehber, AKER OTOMOTİV uygulamasını Emergent dışındaki platformlarda (kendi sunucunuz, Netlify, Vercel, AWS, DigitalOcean vb.) nasıl yayınlayacağınızı gösterir.

---

## 📦 Gerekli Dosyalar

### Frontend (React)
- `/app/frontend/` klasöründeki tüm dosyalar
- `package.json` - Bağımlılıklar
- `src/` - Kaynak kodlar
- `public/` - Statik dosyalar

### Backend (FastAPI)
- `/app/backend/` klasöründeki tüm dosyalar
- `server.py` - Ana uygulama
- `requirements.txt` - Python bağımlılıkları

---

## 🔧 Production Build Oluşturma

### 1. Frontend Build (React)

```bash
cd /app/frontend
yarn install
yarn build
```

Build dosyaları `/app/frontend/build/` klasöründe oluşur.

**Build Çıktısı:**
- `build/` klasörü → Tüm statik dosyalar
- Boyut: ~65.82 kB (gzipped)

---

## 🌐 Deployment Seçenekleri

### **Seçenek 1: Netlify (Önerilen - Basit)**

#### Frontend Deploy:
1. Netlify'da yeni site oluşturun
2. Build ayarları:
   ```
   Build command: yarn build
   Publish directory: build
   ```
3. Environment Variables:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-url.com
   ```

#### Backend Deploy:
- Netlify Functions veya ayrı bir backend servisi kullanın
- MongoDB Atlas (cloud) kullanmanız gerekir

---

### **Seçenek 2: Vercel**

#### Frontend Deploy:
1. Vercel'de yeni proje oluşturun
2. Framework: Create React App
3. Build command: `yarn build`
4. Output directory: `build`
5. Environment Variables ekleyin:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-url.com
   ```

#### Backend Deploy:
- Vercel Serverless Functions veya Railway kullanın

---

### **Seçenek 3: Kendi Sunucunuz (Linux/Ubuntu)**

#### Gereksinimler:
- Node.js 16+
- Python 3.8+
- MongoDB
- Nginx (reverse proxy için)

#### Adım 1: Sunucuya Dosyaları Yükleme

```bash
# Frontend build'ini oluştur
cd /app/frontend
yarn build

# Dosyaları sunucuya yükle (scp ile)
scp -r build/* user@your-server.com:/var/www/akerotomotiv/
scp -r ../backend/* user@your-server.com:/var/www/akerotomotiv-backend/
```

#### Adım 2: Backend Kurulumu

```bash
# Sunucuda
cd /var/www/akerotomotiv-backend

# Python environment
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# .env dosyası oluştur
nano .env
```

**.env içeriği:**
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=aker_otomotiv
CORS_ORIGINS=https://yourdomain.com
```

#### Adım 3: Servisleri Başlat

**Backend (systemd service):**

`/etc/systemd/system/aker-backend.service`:
```ini
[Unit]
Description=AKER OTOMOTİV Backend
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/akerotomotiv-backend
Environment="PATH=/var/www/akerotomotiv-backend/venv/bin"
ExecStart=/var/www/akerotomotiv-backend/venv/bin/uvicorn server:app --host 0.0.0.0 --port 8001
Restart=always

[Install]
WantedBy=multi-user.target
```

Başlat:
```bash
sudo systemctl enable aker-backend
sudo systemctl start aker-backend
```

#### Adım 4: Nginx Konfigürasyonu

`/etc/nginx/sites-available/akerotomotiv`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend
    location / {
        root /var/www/akerotomotiv;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Aktifleştir:
```bash
sudo ln -s /etc/nginx/sites-available/akerotomotiv /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### Adım 5: SSL (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

### **Seçenek 4: Docker ile Deploy**

#### Dockerfile.backend
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8001"]
```

#### Dockerfile.frontend
```dockerfile
FROM node:16 as build

WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install

COPY . .
RUN yarn build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### docker-compose.yml
```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.backend
    ports:
      - "8001:8001"
    environment:
      - MONGO_URL=mongodb://mongodb:27017
      - DB_NAME=aker_otomotiv
      - CORS_ORIGINS=*
    depends_on:
      - mongodb

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.frontend
    ports:
      - "80:80"
    depends_on:
      - backend

  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

Deploy:
```bash
docker-compose up -d
```

---

## 🔑 Environment Variables

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=https://your-backend-url.com
```

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017
# veya MongoDB Atlas:
# MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/
DB_NAME=aker_otomotiv
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

---

## 📊 MongoDB Seçenekleri

### 1. MongoDB Atlas (Cloud - Önerilen)
- Ücretsiz tier: 512 MB
- URL: https://www.mongodb.com/cloud/atlas
- Connection string al ve MONGO_URL'e ekle

### 2. Kendi Sunucunda MongoDB
```bash
# Ubuntu
sudo apt update
sudo apt install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

---

## ✅ Deployment Checklist

- [ ] Frontend production build oluşturuldu
- [ ] Backend dependencies kuruldu
- [ ] MongoDB bağlantısı test edildi
- [ ] Environment variables ayarlandı
- [ ] CORS ayarları yapılandırıldı
- [ ] SSL/HTTPS kuruldu
- [ ] Domain DNS ayarları yapıldı
- [ ] Tüm sayfalar test edildi
- [ ] WhatsApp linki çalışıyor
- [ ] Google Maps entegrasyonu çalışıyor
- [ ] Contact form submit ediliyor

---

## 🧪 Test Etme

### Backend Test:
```bash
curl -X POST "https://yourdomain.com/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "05551234567",
    "subject": "Test",
    "message": "Test message"
  }'
```

### Frontend Test:
- https://yourdomain.com adresini ziyaret edin
- Tüm sayfalarda gezinin
- İletişim formunu doldurup gönderin
- WhatsApp butonunu test edin

---

## 🆘 Sorun Giderme

### Frontend yüklenmiyor:
- Build klasörü doğru konumda mı?
- Nginx/Apache yapılandırması doğru mu?
- index.html dosyası var mı?

### Backend API çalışmıyor:
- Backend servisi çalışıyor mu? `sudo systemctl status aker-backend`
- MongoDB bağlantısı var mı?
- CORS ayarları doğru mu?
- Port 8001 açık mı?

### Database bağlantısı yok:
- MongoDB çalışıyor mu? `sudo systemctl status mongodb`
- MONGO_URL doğru mu?
- Firewall port 27017'yi engelliyor mu?

---

## 📞 Destek

Sorularınız için:
- Discord: https://discord.gg/VzKfwCXC4A (Emergent için)
- Email: info@akerotomotiv.com (Proje için)

---

**Not:** Deployment sonrası mutlaka tüm özellikleri test edin!

Başarılar! 🚀
