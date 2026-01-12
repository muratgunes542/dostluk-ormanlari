# Dostluk Ormanları

Öğrencilerin yabancı dil öğrenmek için eşleşip, etkinlikler düzenleyerek ağaç diktiği sosyal bir platform.

## Proje Hakkında

Dostluk Ormanları, öğrencilerin dil öğrenmek için eşleştiği, birlikte projeler yürüttüğü ve çevreye katkıda bulunduğu bir sosyal platformdur. Platform, öğrencilerin farklı ülkelerden arkadaşlar edinmesini, dil pratiği yapmasını ve çevre bilinci kazanmasını sağlar.

## Proje Yapısı

```
dostluk-ormanlari/
│
├── client/ (Frontend - React)
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── Auth/
│       │   │   ├── Login.jsx
│       │   │   └── Register.jsx
│       │   ├── Dashboard/
│       │   │   ├── StudentDashboard.jsx
│       │   │   ├── SchoolDashboard.jsx
│       │   │   └── AdminDashboard.jsx
│       │   ├── Messaging/
│       │   │   ├── MessageList.jsx
│       │   │   └── MessageThread.jsx
│       │   ├── Projects/
│       │   │   └── ProjectForm.jsx
│       │   └── Admin/
│       │       └── AdminDashboard.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Activities.jsx
│       │   ├── MyFriend.jsx
│       │   ├── Projects.jsx
│       │   ├── TreePlantingEvents.jsx
│       │   └── Messages.jsx
│       ├── App.js
│       ├── App.css
│       └── index.js
│
├── server/ (Backend - Node.js/Express)
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── matchingController.js
│   │   ├── activityController.js
│   │   ├── messageController.js
│   │   ├── projectController.js
│   │   ├── adminController.js
│   │   └── issueController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Match.js
│   │   ├── Activity.js
│   │   ├── Project.js
│   │   ├── Message.js
│   │   └── Issue.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── activityRoutes.js
│   │   ├── matchingRoutes.js
│   │   ├── messageRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── issueRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── config/
│   │   └── database.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Özellikler

### Kullanıcı Rolleri

- **Öğrenci**: 
  - Profil bilgileri (yaş, ülke, ilgi alanları, dil bilgileri)
  - Eşleştiği arkadaşını görüntüleme
  - Mesajlaşma
  - Proje oluşturma ve yönetme
  - Etkinliklere katılma

- **Okul/Temsilci**:
  - Okul bilgileri ile kayıt
  - Öğrencilerini görüntüleme
  - Etkinlik oluşturma
  - Duyuru yapma

- **Admin (Süper Kullanıcı)**:
  - Kullanıcı başvurularını onaylama/reddetme
  - Otomatik veya manuel öğrenci eşleştirme
  - Etkinlik yönetimi
  - Proje moderatörlüğü
  - Sorun bildirimlerini yönetme
  - Sistem istatistikleri

### Çekirdek İşlevler

1. **Kayıt/Giriş Sistemi**
   - Öğrenci ve Okul için ayrı kayıt formları
   - JWT tabanlı kimlik doğrulama
   - Role göre yönlendirme

2. **Eşleştirme Sistemi**
   - Otomatik eşleştirme (dil uyumluluğu, ilgi alanları, yaş)
   - Manuel eşleştirme (admin tarafından)
   - Eşleşme skoru hesaplama

3. **Mesajlaşma Sistemi**
   - Eşleşmiş öğrenciler arasında mesajlaşma
   - Konuşma geçmişi
   - Okundu bilgisi

4. **Proje Modülü**
   - Blog, fotoğraf, video projeleri
   - Proje moderatörlüğü
   - Proje galerisi (onaylanmış projeler)

5. **Etkinlik Yönetimi**
   - Ağaç dikim etkinlikleri
   - Sosyal ve eğitim etkinlikleri
   - Etkinlik katılımı

6. **Admin Paneli**
   - Kullanıcı yönetimi
   - Eşleştirme yönetimi
   - Etkinlik yönetimi
   - Proje moderatörlüğü
   - Sorun bildirimleri

## Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- MongoDB (yerel veya MongoDB Atlas)
- npm veya yarn

### Backend Kurulumu

1. Server dizinine gidin:
```bash
cd server
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env` dosyası oluşturun:

**Windows (PowerShell veya CMD):**
```powershell
copy .env.example .env
```

**Linux/Mac:**
```bash
cp .env.example .env
```

**Not:** Eğer `.env.example` dosyası yoksa, aşağıdaki içeriği kullanarak manuel olarak `.env` dosyası oluşturun:

**Windows'ta `.env` dosyası oluşturma:**
1. `server` klasöründe sağ tıklayın → Yeni → Metin Belgesi
2. Dosya adını `.env` olarak değiştirin (uzantıyı da değiştirin)
3. Aşağıdaki içeriği yapıştırın:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dostluk-ormanlari
JWT_SECRET=your-secret-key-here-change-in-production
NODE_ENV=development
```

**PowerShell ile oluşturma:**
```powershell
cd server
@"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dostluk-ormanlari
JWT_SECRET=your-secret-key-here-change-in-production
NODE_ENV=development
"@ | Out-File -FilePath .env -Encoding utf8
```

4. `.env` dosyasını düzenleyin (özellikle `JWT_SECRET` ve `MONGODB_URI` değerlerini):
   - `JWT_SECRET` otomatik olarak güvenli bir değerle oluşturuldu
   - `MONGODB_URI` MongoDB bağlantı adresiniz

5. **MongoDB'yi başlatın:**

   **Windows'ta MongoDB başlatma:**
   
   **Yöntem 1: PowerShell Script (Önerilen)**
   ```powershell
   cd server
   .\start-mongodb.ps1
   ```
   
   **Yöntem 2: Manuel Başlatma**
   ```powershell
   # MongoDB servisini başlat (eğer servis olarak yüklüyse)
   net start MongoDB
   
   # VEYA MongoDB'yi manuel başlat
   # MongoDB kurulum dizinini bulun (genellikle: C:\Program Files\MongoDB\Server\[version]\bin\)
   cd "C:\Program Files\MongoDB\Server\[version]\bin"
   .\mongod.exe --dbpath "C:\data\db"
   ```
   
   **Not:** `C:\data\db` klasörü yoksa oluşturun:
   ```powershell
   mkdir C:\data\db
   ```
   
   **MongoDB'nin çalıştığını kontrol edin:**
   ```powershell
   # Port kontrolü
   netstat -an | findstr :27017
   
   # VEYA MongoDB shell ile bağlan
   mongosh mongodb://localhost:27017
   ```
   
   **Sorun yaşıyorsanız:** `server/MONGODB_SETUP.md` dosyasına bakın.

6. Veritabanını seed edin (örnek veriler için):
```bash
npm run seed
```

6. Sunucuyu başlatın:
```bash
# Geliştirme modu
npm run dev

# Üretim modu
npm start
```

### Frontend Kurulumu

1. Client dizinine gidin:
```bash
cd client
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env` dosyası oluşturun (opsiyonel):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Uygulamayı başlatın:
```bash
npm start
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## Seed Verileri

Proje, örnek veriler içeren bir seed script'i içerir. Seed script'i çalıştırdıktan sonra aşağıdaki hesaplarla giriş yapabilirsiniz:

### Admin
- **Email**: admin@dostlukormanlari.com
- **Şifre**: admin123

### Okullar
- **Email**: istanbul@school.com / ankara@school.com
- **Şifre**: school123

### Öğrenciler
- **Email**: ahmet@student.com / john@student.com / maria@student.com / ayse@student.com
- **Şifre**: student123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi

### Users
- `GET /api/users/profile` - Kullanıcı profili
- `PUT /api/users/profile` - Profil güncelleme

### Matches
- `GET /api/matches` - Kullanıcının eşleşmeleri
- `POST /api/matches` - Manuel eşleştirme oluştur
- `POST /api/matches/automatic` - Otomatik eşleştirme
- `PUT /api/matches/:matchId` - Eşleşme durumu güncelle

### Messages
- `GET /api/messages/conversations` - Konuşmalar
- `GET /api/messages/match/:matchId` - Match mesajları
- `POST /api/messages` - Mesaj gönder
- `PUT /api/messages/:messageId/read` - Mesajı okundu işaretle

### Projects
- `GET /api/projects/approved` - Onaylanmış projeler (public)
- `GET /api/projects/my-projects` - Kullanıcının projeleri
- `GET /api/projects/match/:matchId` - Match projeleri
- `POST /api/projects` - Proje oluştur
- `PUT /api/projects/:projectId` - Proje güncelle
- `PUT /api/projects/:projectId/moderate` - Proje moderatörlüğü (Admin)
- `DELETE /api/projects/:projectId` - Proje sil

### Activities
- `GET /api/activities` - Tüm etkinlikler
- `GET /api/activities/:id` - Etkinlik detayı
- `POST /api/activities` - Etkinlik oluştur
- `PUT /api/activities/:id` - Etkinlik güncelle
- `DELETE /api/activities/:id` - Etkinlik sil

### Admin
- `GET /api/admin/stats` - Dashboard istatistikleri
- `GET /api/admin/users/pending` - Bekleyen kullanıcılar
- `GET /api/admin/users` - Tüm kullanıcılar
- `PUT /api/admin/users/:userId/approve` - Kullanıcı onayla
- `DELETE /api/admin/users/:userId/reject` - Kullanıcı reddet
- `GET /api/admin/matches` - Tüm eşleşmeler
- `GET /api/admin/activities` - Tüm etkinlikler
- `GET /api/admin/projects` - Tüm projeler
- `GET /api/admin/issues` - Tüm sorunlar

### Issues
- `POST /api/issues` - Sorun bildir
- `GET /api/issues/my-issues` - Kullanıcının sorunları
- `GET /api/issues/all` - Tüm sorunlar (Admin)
- `PUT /api/issues/:issueId` - Sorun güncelle (Admin)

## Teknolojiler

### Frontend
- **React** - UI kütüphanesi
- **React Router** - Sayfa yönlendirme
- **CSS3** - Stil

### Backend
- **Node.js** - Runtime ortamı
- **Express.js** - Web framework
- **MongoDB** - Veritabanı
- **Mongoose** - ODM
- **JWT** - Kimlik doğrulama
- **bcryptjs** - Şifre hashleme

## Geliştirme

### Proje Yapısı

- **MVC Pattern**: Controller, Model, Route yapısı
- **Middleware**: Authentication ve authorization
- **Error Handling**: Merkezi hata yönetimi

### Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## Lisans

Bu proje özel bir projedir.

## İletişim

Sorularınız için issue açabilirsiniz.
"# dostluk-ormanlari" 
