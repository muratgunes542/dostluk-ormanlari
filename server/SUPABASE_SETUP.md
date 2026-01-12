# Supabase Kurulum Rehberi

## 1. Supabase Hesabı Oluşturma

1. [https://supabase.com](https://supabase.com) adresine gidin
2. "Start your project" butonuna tıklayın
3. GitHub ile giriş yapın (veya email ile kayıt olun)
4. "New Project" butonuna tıklayın

## 2. Proje Oluşturma

1. **Organization:** Yeni bir organization oluşturun veya mevcut olanı seçin
2. **Name:** Proje adını girin (örn: `dostluk-ormanlari`)
3. **Database Password:** Güçlü bir şifre oluşturun (BU ŞİFREYİ NOT EDİN!)
4. **Region:** Size en yakın bölgeyi seçin
5. **Pricing Plan:** Free plan'i seçin
6. "Create new project" butonuna tıklayın

## 3. Connection String Alma

1. Proje oluşturulduktan sonra, sol menüden **Settings** → **Database** seçin
2. **Connection string** bölümüne gidin
3. **URI** sekmesini seçin
4. Connection string'i kopyalayın:
   ```
   postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```

## 4. .env Dosyasını Güncelleme

`server/.env` dosyasını açın ve `DATABASE_URL` değerini güncelleyin:

```env
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
```

**Önemli:** 
- `[PROJECT-REF]` yerine Supabase'den aldığınız project reference'ı yazın
- `[YOUR-PASSWORD]` yerine proje oluştururken belirlediğiniz şifreyi yazın
- `[REGION]` yerine seçtiğiniz bölgeyi yazın (örn: `eu-central-1`)

## 5. Prisma Migration

```powershell
cd server
npm install
npm run prisma:generate
npm run prisma:migrate
```

Migration adı için: `init` yazın.

## 6. Seed Verilerini Yükleme

```powershell
npm run seed
```

## 7. Sunucuyu Başlatma

```powershell
npm run dev
```

## Supabase Dashboard

Supabase dashboard'unda:
- **Table Editor:** Veritabanı tablolarını görüntüleyebilir ve düzenleyebilirsiniz
- **SQL Editor:** SQL sorguları çalıştırabilirsiniz
- **API:** REST ve GraphQL API'lerini görebilirsiniz

## Güvenlik

- Database password'ü güvenli tutun
- `.env` dosyasını asla commit etmeyin (zaten .gitignore'da)
- Production'da daha güçlü bir JWT_SECRET kullanın

## Sorun Giderme

### Connection hatası
- Connection string'in doğru olduğundan emin olun
- Şifrenin doğru olduğundan emin olun
- Supabase projenizin aktif olduğundan emin olun

### Migration hatası
- Prisma client'ın oluşturulduğundan emin olun: `npm run prisma:generate`
- Veritabanı bağlantısının çalıştığından emin olun
