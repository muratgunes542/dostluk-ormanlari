# MongoDB Kurulum ve Başlatma Rehberi

## Windows'ta MongoDB Başlatma

### Yöntem 1: Windows Servisi Olarak (Önerilen)

1. **MongoDB servisini başlatın:**
   ```powershell
   net start MongoDB
   ```

2. **Servis durumunu kontrol edin:**
   ```powershell
   Get-Service MongoDB
   ```

3. **Servisi durdurmak için:**
   ```powershell
   net stop MongoDB
   ```

### Yöntem 2: Manuel Başlatma

1. **MongoDB kurulum dizinini bulun:**
   Genellikle: `C:\Program Files\MongoDB\Server\[version]\bin\`

2. **Komut satırından başlatın:**
   ```powershell
   cd "C:\Program Files\MongoDB\Server\[version]\bin"
   .\mongod.exe --dbpath "C:\data\db"
   ```

   **Not:** `C:\data\db` klasörünün var olduğundan emin olun. Yoksa oluşturun:
   ```powershell
   mkdir C:\data\db
   ```

### Yöntem 3: MongoDB Compass veya GUI Kullanarak

MongoDB Compass'ı açtığınızda otomatik olarak bağlanır.

## Bağlantı Testi

MongoDB'nin çalıştığını test etmek için:

```powershell
# MongoDB shell ile bağlan
mongosh mongodb://localhost:27017

# Veya
mongo mongodb://localhost:27017
```

## Sorun Giderme

### Port 27017 kullanımda hatası

Farklı bir port kullanmak için `.env` dosyasını güncelleyin:
```env
MONGODB_URI=mongodb://localhost:27018/dostluk-ormanlari
```

Ve MongoDB'yi farklı portta başlatın:
```powershell
mongod --port 27018 --dbpath "C:\data\db"
```

### MongoDB servisi bulunamıyor

MongoDB'yi servis olarak yüklemek için:
```powershell
mongod --install --serviceName "MongoDB" --serviceDisplayName "MongoDB" --dbpath "C:\data\db"
```

### Veritabanı klasörü yok

```powershell
mkdir C:\data\db
```

## Alternatif: MongoDB Atlas (Bulut)

Eğer yerel MongoDB ile sorun yaşıyorsanız, MongoDB Atlas kullanabilirsiniz:

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) hesabı oluşturun
2. Ücretsiz cluster oluşturun
3. Connection string'i alın
4. `.env` dosyasını güncelleyin:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dostluk-ormanlari
   ```
