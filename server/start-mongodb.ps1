# MongoDB Başlatma Scripti
# Bu script MongoDB'yi başlatmaya çalışır

Write-Host "MongoDB Başlatma Scripti" -ForegroundColor Green
Write-Host "========================" -ForegroundColor Green

# MongoDB kurulum dizinlerini kontrol et
$mongodbPaths = @(
    "C:\Program Files\MongoDB\Server\*\bin\mongod.exe",
    "C:\mongodb\bin\mongod.exe",
    "$env:ProgramFiles\MongoDB\Server\*\bin\mongod.exe"
)

$mongodPath = $null
foreach ($path in $mongodbPaths) {
    $found = Get-ChildItem -Path $path -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($found) {
        $mongodPath = $found.FullName
        break
    }
}

if (-not $mongodPath) {
    Write-Host "MongoDB bulunamadı!" -ForegroundColor Red
    Write-Host ""
    Write-Host "MongoDB'yi şu adımlarla kurabilirsiniz:" -ForegroundColor Yellow
    Write-Host "1. https://www.mongodb.com/try/download/community adresinden MongoDB Community Server'ı indirin"
    Write-Host "2. Kurulumu tamamlayın"
    Write-Host "3. Bu scripti tekrar çalıştırın"
    Write-Host ""
    Write-Host "VEYA MongoDB Atlas (bulut) kullanabilirsiniz:" -ForegroundColor Yellow
    Write-Host "https://www.mongodb.com/cloud/atlas"
    exit 1
}

Write-Host "MongoDB bulundu: $mongodPath" -ForegroundColor Green

# Veritabanı klasörünü oluştur
$dbPath = "C:\data\db"
if (-not (Test-Path $dbPath)) {
    Write-Host "Veritabanı klasörü oluşturuluyor: $dbPath" -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $dbPath -Force | Out-Null
}

# MongoDB'nin zaten çalışıp çalışmadığını kontrol et
$mongodProcess = Get-Process -Name mongod -ErrorAction SilentlyContinue
if ($mongodProcess) {
    Write-Host "MongoDB zaten çalışıyor (PID: $($mongodProcess.Id))" -ForegroundColor Green
    Write-Host "Port 27017'yi kontrol ediliyor..." -ForegroundColor Yellow
    $portCheck = netstat -an | Select-String ":27017"
    if ($portCheck) {
        Write-Host "MongoDB port 27017'de dinliyor!" -ForegroundColor Green
    } else {
        Write-Host "MongoDB çalışıyor ancak port 27017'de dinlemiyor" -ForegroundColor Yellow
    }
} else {
    Write-Host "MongoDB başlatılıyor..." -ForegroundColor Yellow
    Write-Host "Komut: $mongodPath --dbpath $dbPath" -ForegroundColor Gray
    
    # MongoDB'yi arka planda başlat
    Start-Process -FilePath $mongodPath -ArgumentList "--dbpath", $dbPath -WindowStyle Hidden
    
    Start-Sleep -Seconds 3
    
    # Başlatma kontrolü
    $mongodProcess = Get-Process -Name mongod -ErrorAction SilentlyContinue
    if ($mongodProcess) {
        Write-Host "MongoDB başarıyla başlatıldı!" -ForegroundColor Green
        Write-Host "PID: $($mongodProcess.Id)" -ForegroundColor Gray
    } else {
        Write-Host "MongoDB başlatılamadı!" -ForegroundColor Red
        Write-Host "Manuel olarak başlatmayı deneyin:" -ForegroundColor Yellow
        Write-Host "  $mongodPath --dbpath $dbPath" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "MongoDB bağlantısını test etmek için:" -ForegroundColor Cyan
Write-Host "  mongosh mongodb://localhost:27017" -ForegroundColor Gray
Write-Host ""
Write-Host "MongoDB'yi durdurmak için:" -ForegroundColor Cyan
Write-Host "  Stop-Process -Name mongod" -ForegroundColor Gray
