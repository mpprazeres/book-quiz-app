#!/bin/bash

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
