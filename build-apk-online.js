const fs = require('fs');
const path = require('path');

console.log('🌐 Creating APK using online builder...');

// Create APK configuration for online builders
const apkConfig = {
  app_name: "Book Quiz", 
  package_name: "com.bookquiz.app",
  version_name: "1.0.0",
  version_code: 1,
  url: "http://localhost:4002",
  orientation: "portrait",
  fullscreen: false,
  display: "standalone",
  theme_color: "#38bdf8",
  background_color: "#667eea",
  icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%2338bdf8'/%3E%3Ctext x='50' y='65' text-anchor='middle' font-size='50' fill='white'%3E📚%3C/text%3E%3C/svg%3E",
  permissions: [
    "android.permission.INTERNET",
    "android.permission.ACCESS_NETWORK_STATE"
  ]
};

// Save config for manual use
fs.writeFileSync('apk-config.json', JSON.stringify(apkConfig, null, 2));

console.log('✅ APK configuration saved to apk-config.json');

// Create instructions for different online builders
const instructions = `
# 🚀 Build APK Online (No Android Studio Required!)

## Option 1: PWA Builder (Recommended)
1. Go to: https://www.pwabuilder.com/
2. Enter URL: http://YOUR_IP_ADDRESS:4002
3. Click "Start" and wait for analysis
4. Click "Build My PWA"  
5. Select "Android" -> "Download"
6. Get your APK in 2-3 minutes!

## Option 2: APK Online Builder
1. Go to: https://appsgeyser.com/
2. Choose "Website" option
3. Enter URL: http://YOUR_IP_ADDRESS:4002
4. Customize app name: "Book Quiz"
5. Generate and download APK

## Option 3: Capacitor Cloud Build
1. Go to: https://ionic.io/capacitor
2. Upload your project files
3. Select Android build
4. Download the generated APK

## Your App Configuration:
- App Name: ${apkConfig.app_name}
- Package: ${apkConfig.package_name}  
- URL: ${apkConfig.url}
- Theme: Blue gradient

## 📱 Quick Install (No APK needed):
1. Open Chrome on your Android device
2. Go to: http://YOUR_IP_ADDRESS:4002
3. Tap menu (⋮) -> "Add to Home screen"
4. Enjoy your instant app!

## 🔧 Find Your IP Address:
Run: ip addr show | grep "inet " | grep -v "127.0.0.1"
Or: hostname -I

Replace YOUR_IP_ADDRESS above with your actual IP.
`;

fs.writeFileSync('APK_BUILD_INSTRUCTIONS.md', instructions);

console.log('📋 Instructions saved to APK_BUILD_INSTRUCTIONS.md');

// Create a direct URL that you can use
console.log('\\n🎯 Immediate Solutions:');
console.log('\\n1. 📱 PWA Install (Fastest):');
console.log('   • Open install-app.html in browser');
console.log('   • Follow device-specific instructions');
console.log('   • App installs like native app!');
console.log('\\n2. 🌐 Online APK Builder:');
console.log('   • Use PWABuilder.com with your app URL');
console.log('   • Generates proper APK automatically');
console.log('   • Professional-grade output');
console.log('\\n3. 📱 Direct Mobile Install:');
console.log('   • Open Chrome on your Android device');
console.log('   • Go to http://YOUR_IP:4002');  
console.log('   • Add to Home Screen from browser menu');

// Try to get the local IP address
try {
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  
  console.log('\\n🌐 Your IP addresses:');
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`   ${name}: http://${net.address}:4002`);
      }
    }
  }
} catch (error) {
  console.log('\\n💡 Find your IP with: hostname -I');
}

console.log('\\n✅ Multiple APK solutions ready! Choose the one that works best for you.');