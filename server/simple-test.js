// bypass-dns.js
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

async function findRealIP() {
  console.log('🌐 DNS ATLAMA - GERÇEK IP BULMA');
  console.log('================================\n');

  try {
    // 1. DNS sorgusu
    console.log('1. DNS Sorgusu:');
    const { stdout: nslookup } = await execPromise('nslookup db.uuetxjmdwgdrentrisjb.supabase.co');
    console.log(nslookup);

    // 2. Ping testi
    console.log('\n2. Ping Testi:');
    const { stdout: ping } = await execPromise('ping -n 1 db.uuetxjmdwgdrentrisjb.supabase.co');
    console.log(ping);

  } catch (error) {
    console.log('❌ DNS/Ping başarısız:', error.message);
    console.log('\n🔧 MANUEL ÇÖZÜM:');
    console.log('1. Google DNS kullan: 8.8.8.8 ve 8.8.4.4');
    console.log('2. Telefonunuzun hotspot\'unu açın');
    console.log('3. VPN kullanın');
    console.log('4. Farklı WiFi ağına bağlanın');
  }
}

findRealIP();