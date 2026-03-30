const fs = require('fs');
const path = require('path');

console.log('📱 Converting BookQuiz to APK...\n');

// Create APK build configuration
const apkConfig = {
  "appName": "BookQuiz",
  "packageName": "com.bookquiz.app",
  "version": "1.0.0",
  "versionCode": 1,
  "description": "Test your reading comprehension with intelligent book quizzes",
  "author": "Marco Prazeres",
  "orientation": "portrait",
  "theme": "light",
  "icon": "./client/manifest.json",
  "splash": {
    "backgroundColor": "#38bdf8",
    "textColor": "#ffffff",
    "text": "BookQuiz"
  },
  "permissions": [
    "INTERNET",
    "ACCESS_NETWORK_STATE",
    "WRITE_EXTERNAL_STORAGE",
    "READ_EXTERNAL_STORAGE"
  ],
  "webview": {
    "url": "file:///android_asset/www/index.html",
    "allowFileAccess": true,
    "allowUniversalAccessFromFileURLs": true,
    "allowFileAccessFromFileURLs": true,
    "mixedContentMode": "MIXED_CONTENT_COMPATIBILITY_MODE"
  }
};

fs.writeFileSync('./apk-build-config.json', JSON.stringify(apkConfig, null, 2));
console.log('✅ Created APK build configuration');

// Create simple build script
const buildScript = `#!/bin/bash

echo "📱 Building BookQuiz APK..."

# Method 1: Using PWA2APK (online service)
echo "🌐 Option 1: PWA2APK Online Builder"
echo "1. Go to: https://pwa2apk.com"
echo "2. Enter URL: http://192.168.1.67:4005"
echo "3. Download generated APK"
echo ""

# Method 2: Using APK Online
echo "🔧 Option 2: APK Online Builder" 
echo "1. Go to: https://www.apkonline.net"
echo "2. Upload project files or enter URL"
echo "3. Configure app settings"
echo "4. Generate and download APK"
echo ""

# Method 3: PWABuilder Microsoft
echo "🏢 Option 3: PWABuilder (Microsoft)"
echo "1. Go to: https://www.pwabuilder.com"
echo "2. Enter URL: http://192.168.1.67:4005"
echo "3. Click 'Package For Stores'"
echo "4. Download Android APK"
echo ""

# Method 4: Local build with Cordova (requires setup)
echo "⚙️ Option 4: Local Cordova Build"
echo "npm install -g cordova"
echo "cordova create bookquiz-mobile com.bookquiz.app BookQuiz"
echo "cd bookquiz-mobile"
echo "cordova platform add android"
echo "# Copy www/ files to cordova project"
echo "cordova build android"
echo ""

echo "✅ Choose the method that works best for you!"
echo "📱 Fastest: PWA2APK or PWABuilder online services"
`;

fs.writeFileSync('./build-apk.sh', buildScript);
fs.chmodSync('./build-apk.sh', 0o755);
console.log('✅ Created APK build script');

// Create Cordova wrapper config
const cordovaConfig = `<?xml version='1.0' encoding='utf-8'?>
<widget id="com.bookquiz.app" version="1.0.0" xmlns="http://www.w3.org/ns/widgets" xmlns:cdv="http://cordova.apache.org/ns/1.0">
    <name>BookQuiz</name>
    <description>Test your reading comprehension with intelligent book quizzes</description>
    <author email="marco.prazeres@hotmail.com" href="https://github.com/mpprazeres">Marco Prazeres</author>
    <content src="index.html" />
    <access origin="*" />
    <allow-intent href="http://*/*" />
    <allow-intent href="https://*/*" />
    <allow-intent href="tel:*" />
    <allow-intent href="sms:*" />
    <allow-intent href="mailto:*" />
    <allow-intent href="geo:*" />
    
    <platform name="android">
        <allow-intent href="market:*" />
        <icon density="ldpi" src="res/icon/android/drawable-ldpi-icon.png" />
        <icon density="mdpi" src="res/icon/android/drawable-mdpi-icon.png" />
        <icon density="hdpi" src="res/icon/android/drawable-hdpi-icon.png" />
        <icon density="xhdpi" src="res/icon/android/drawable-xhdpi-icon.png" />
        <icon density="xxhdpi" src="res/icon/android/drawable-xxhdpi-icon.png" />
        <icon density="xxxhdpi" src="res/icon/android/drawable-xxxhdpi-icon.png" />
        <splash density="land-ldpi" src="res/screen/android/drawable-land-ldpi-screen.png" />
        <splash density="land-mdpi" src="res/screen/android/drawable-land-mdpi-screen.png" />
        <splash density="land-hdpi" src="res/screen/android/drawable-land-hdpi-screen.png" />
        <splash density="land-xhdpi" src="res/screen/android/drawable-land-xhdpi-screen.png" />
        <splash density="land-xxhdpi" src="res/screen/android/drawable-land-xxhdpi-screen.png" />
        <splash density="land-xxxhdpi" src="res/screen/android/drawable-land-xxxhdpi-screen.png" />
        <splash density="port-ldpi" src="res/screen/android/drawable-port-ldpi-screen.png" />
        <splash density="port-mdpi" src="res/screen/android/drawable-port-mdpi-screen.png" />
        <splash density="port-hdpi" src="res/screen/android/drawable-port-hdpi-screen.png" />
        <splash density="port-xhdpi" src="res/screen/android/drawable-port-xhdpi-screen.png" />
        <splash density="port-xxhdpi" src="res/screen/android/drawable-port-xxhdpi-screen.png" />
        <splash density="port-xxxhdpi" src="res/screen/android/drawable-port-xxxhdpi-screen.png" />
    </platform>
    
    <preference name="DisallowOverscroll" value="true" />
    <preference name="android-minSdkVersion" value="19" />
    <preference name="BackupWebStorage" value="none" />
    <preference name="SplashMaintainAspectRatio" value="true" />
    <preference name="FadeSplashScreenDuration" value="300" />
    <preference name="SplashShowOnlyFirstTime" value="false" />
    <preference name="SplashScreen" value="screen" />
    <preference name="SplashScreenDelay" value="3000" />
</widget>`;

fs.writeFileSync('./config.xml', cordovaConfig);
console.log('✅ Created Cordova config.xml');

console.log('\n🎯 FASTEST APK CREATION METHODS:\n');

console.log('🌐 **Method 1: PWA2APK (2 minutes)**');
console.log('1. Go to: https://pwa2apk.com');
console.log('2. Enter: http://192.168.1.67:4005');  
console.log('3. Download APK immediately!');
console.log('');

console.log('🏢 **Method 2: PWABuilder (3 minutes)**');
console.log('1. Go to: https://www.pwabuilder.com');
console.log('2. Enter: http://192.168.1.67:4005');
console.log('3. Click "Package For Stores"');
console.log('4. Download Android package');
console.log('');

console.log('📦 **Method 3: Capacitor (local)**');
console.log('npm install -g @capacitor/cli');
console.log('npx cap init BookQuiz com.bookquiz.app --web-dir=client');
console.log('npx cap add android');
console.log('npx cap sync');
console.log('npx cap open android');
console.log('');

console.log('⚡ **RECOMMENDED: Use PWA2APK for instant APK creation!**');