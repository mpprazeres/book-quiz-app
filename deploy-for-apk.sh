#!/bin/bash

echo "🚀 Preparing BookQuiz for APK deployment..."

# Start the server in background
echo "📡 Starting server on port 4005..."
PORT=4005 npm start &
SERVER_PID=$!

# Wait for server to start
sleep 5

echo "✅ Server running on http://localhost:4005"
echo "🌐 Your app is now accessible for APK conversion!"
echo ""

echo "📱 **FASTEST APK CREATION METHODS:**"
echo ""
echo "🎯 **Option 1: PWA2APK (Recommended - 2 minutes)**"
echo "1. Go to: https://pwa2apk.com"
echo "2. Enter URL: http://$(hostname -I | awk '{print $1}'):4005"
echo "3. App Name: BookQuiz"
echo "4. Package Name: com.bookquiz.app"
echo "5. Click 'Generate APK'"
echo "6. Download your APK file!"
echo ""

echo "🏢 **Option 2: PWABuilder Microsoft (3 minutes)**"
echo "1. Go to: https://www.pwabuilder.com"
echo "2. Enter URL: http://$(hostname -I | awk '{print $1}'):4005" 
echo "3. Click 'Start' and wait for analysis"
echo "4. Click 'Package For Stores'"
echo "5. Choose 'Android' and download"
echo ""

echo "⚡ **Option 3: AppsGeyser (Simple)**"
echo "1. Go to: https://www.appsgeyser.com"
echo "2. Choose 'Website' option"
echo "3. Enter URL: http://$(hostname -I | awk '{print $1}'):4005"
echo "4. Customize and create APK"
echo ""

echo "🌍 **Your app URL for conversion:**"
echo "http://$(hostname -I | awk '{print $1}'):4005"
echo ""
echo "⏹️  To stop the server: kill $SERVER_PID"
echo "🔄 Or press Ctrl+C to stop"

# Keep script running
wait $SERVER_PID
