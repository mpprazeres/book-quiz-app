const fs = require('fs');
const path = require('path');

console.log('📱 Creating APK using online services...\n');

// Create a deployment-ready version of the app
const deployScript = `#!/bin/bash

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
`;

fs.writeFileSync('./deploy-for-apk.sh', deployScript);
fs.chmodSync('./deploy-for-apk.sh', 0o755);

// Create an HTML page that guides the APK creation
const apkGuideHTML = `<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📱 BookQuiz - Create APK</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #7dd3fc 0%, #38bdf8 50%, #0ea5e9 100%);
            color: #1e293b;
            line-height: 1.6;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 16px;
            padding: 30px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }
        h1 { color: #0ea5e9; text-align: center; }
        .method {
            background: rgba(56, 189, 248, 0.1);
            padding: 20px;
            border-radius: 12px;
            margin: 20px 0;
            border-left: 4px solid #38bdf8;
        }
        .method h3 { margin-top: 0; color: #0ea5e9; }
        .url-box {
            background: #1e293b;
            color: #38bdf8;
            padding: 15px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 18px;
            text-align: center;
            margin: 20px 0;
        }
        .btn {
            display: inline-block;
            background: #38bdf8;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            margin: 5px;
            font-weight: 600;
        }
        .btn:hover { background: #0ea5e9; }
        .steps { counter-reset: step; }
        .steps li {
            counter-increment: step;
            margin: 10px 0;
            padding-left: 30px;
            position: relative;
        }
        .steps li::before {
            content: counter(step);
            position: absolute;
            left: 0;
            top: 0;
            background: #38bdf8;
            color: white;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📱 Create BookQuiz APK</h1>
        
        <div class="url-box">
            <strong>Your App URL:</strong><br>
            <span id="app-url">Loading...</span>
        </div>
        
        <div class="method">
            <h3>🎯 Method 1: PWA2APK (Fastest - 2 minutes)</h3>
            <ol class="steps">
                <li>Click the button below to open PWA2APK</li>
                <li>Enter your app URL in the website field</li>
                <li>App Name: <strong>BookQuiz</strong></li>
                <li>Package: <strong>com.bookquiz.app</strong></li>
                <li>Click "Generate APK" and wait 1-2 minutes</li>
                <li>Download your APK file!</li>
            </ol>
            <a href="https://pwa2apk.com" target="_blank" class="btn">🚀 Open PWA2APK</a>
        </div>
        
        <div class="method">
            <h3>🏢 Method 2: PWABuilder (Microsoft)</h3>
            <ol class="steps">
                <li>Click the button below to open PWABuilder</li>
                <li>Enter your app URL and click "Start"</li>
                <li>Wait for the app analysis to complete</li>
                <li>Click "Package For Stores"</li>
                <li>Select "Android" and download the package</li>
            </ol>
            <a href="https://www.pwabuilder.com" target="_blank" class="btn">🏢 Open PWABuilder</a>
        </div>
        
        <div class="method">
            <h3>⚡ Method 3: AppsGeyser (Simple)</h3>
            <ol class="steps">
                <li>Click the button below to open AppsGeyser</li>
                <li>Choose "Website" as the app type</li>
                <li>Enter your app URL</li>
                <li>Customize the app details</li>
                <li>Create and download APK</li>
            </ol>
            <a href="https://www.appsgeyser.com" target="_blank" class="btn">⚡ Open AppsGeyser</a>
        </div>
        
        <div style="background: rgba(34, 197, 94, 0.1); padding: 15px; border-radius: 8px; margin-top: 30px;">
            <h3>✅ Tips for Success:</h3>
            <ul>
                <li>Make sure your server is running before creating APK</li>
                <li>Use the exact URL shown above</li>
                <li>PWA2APK is usually the fastest and most reliable</li>
                <li>The generated APK will work offline after installation</li>
                <li>Test the APK on your device before distribution</li>
            </ul>
        </div>
    </div>
    
    <script>
        // Get the current URL and construct app URL
        const currentURL = window.location.origin;
        const appURL = currentURL.replace(/:\\d+/, ':4005'); // Assume server runs on port 4005
        document.getElementById('app-url').textContent = appURL;
        
        // Copy URL to clipboard when clicked
        document.getElementById('app-url').addEventListener('click', function() {
            navigator.clipboard.writeText(appURL).then(function() {
                alert('URL copied to clipboard!');
            });
        });
    </script>
</body>
</html>`;

fs.writeFileSync('./apk-creation-guide.html', apkGuideHTML);

// Create simple APK configuration
const apkManifest = {
  "name": "BookQuiz",
  "short_name": "BookQuiz", 
  "description": "Test your reading comprehension with intelligent book quizzes",
  "version": "1.0.0",
  "package_name": "com.bookquiz.app",
  "orientation": "portrait",
  "theme_color": "#38bdf8",
  "background_color": "#38bdf8",
  "start_url": "/",
  "display": "standalone",
  "icons": [
    {
      "src": "https://via.placeholder.com/192x192/38bdf8/ffffff?text=BQ",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "https://via.placeholder.com/512x512/38bdf8/ffffff?text=BQ", 
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
};

fs.writeFileSync('./apk-manifest.json', JSON.stringify(apkManifest, null, 2));

console.log('✅ Created APK deployment script');
console.log('✅ Created APK creation guide HTML');
console.log('✅ Created APK manifest configuration');

console.log('\n🎯 **HOW TO CREATE YOUR APK:**\n');
console.log('1. 🚀 Run: ./deploy-for-apk.sh');
console.log('2. 🌐 Open: apk-creation-guide.html in browser');
console.log('3. 📱 Follow the guided steps to create APK');
console.log('');
console.log('⚡ **FASTEST METHOD: PWA2APK**');
console.log('- Takes only 2 minutes');
console.log('- Reliable and high-quality APK');
console.log('- Works perfectly for PWA apps');
console.log('');
console.log('🔧 **Run this now:**');
console.log('chmod +x deploy-for-apk.sh && ./deploy-for-apk.sh');