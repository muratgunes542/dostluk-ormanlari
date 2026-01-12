# Prisma Migration Rehberi

Bu dosya MongoDB'den PostgreSQL (Supabase) geçişi için oluşturulmuştur.

## Kurulum Adımları

### 1. Bağımlılıkları Yükleyin

```powershell
cd server
npm install
```

### 2. Supabase Hesabı Oluşturun

1. [Supabase](https://supabase.com) hesabı oluşturun (ücretsiz)
2. Yeni bir proje oluşturun
3. Settings → Database → Connection string'i kopyalayın
4. Connection string formatı: `postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres`

### 3. .env Dosyasını Güncelleyin

`.env` dosyasına şunu ekleyin:

```env
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres?pgbouncer=true&connection_limit=1"
```

**Not:** `[PASSWORD]` ve `[PROJECT]` değerlerini Supabase'den aldığınız değerlerle değiştirin.

### 4. Prisma Client Oluşturun

```powershell
npm run prisma:generate
```

### 5. Veritabanı Migration'ını Çalıştırın

```powershell
npm run prisma:migrate
```

Migration adı için: `init` yazabilirsiniz.

### 6. Seed Verilerini Yükleyin

```powershell
npm run seed
```

### 7. Sunucuyu Başlatın

```powershell
npm run dev
```

## Controller Güncellemeleri

Tüm controller'lar Prisma kullanacak şekilde güncellenmiştir. Eğer hata alırsanız:

1. `prisma/lib/prisma.js` dosyasının doğru import edildiğinden emin olun
2. Enum değerlerinin doğru kullanıldığından emin olun (helper fonksiyonlar kullanın)
3. Prisma client'ın güncel olduğundan emin olun: `npm run prisma:generate`

## Sorun Giderme

### "Prisma Client has not been generated yet"

```powershell
npm run prisma:generate
```

### "Migration required"

```powershell
npm run prisma:migrate
```

### Connection hatası

- `.env` dosyasındaki `DATABASE_URL` değerini kontrol edin
- Supabase projenizin aktif olduğundan emin olun
- Connection string'deki şifrenin doğru olduğundan emin olun

## Prisma Studio (Veritabanı Görüntüleme)

Veritabanını görsel olarak görmek için:

```powershell
npm run prisma:studio
```

Bu komut `http://localhost:5555` adresinde Prisma Studio'yu açar.
