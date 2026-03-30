const fs = require('fs');
const { exec } = require('child_process');

console.log('🤖 BookQuiz Automatic APK Generator\n');

// Get current IP for external access
exec('hostname -I', (error, stdout, stderr) => {
  if (error) {
    console.error('Error getting IP:', error);
    return;
  }
  
  const ip = stdout.trim().split(' ')[0];
  const appUrl = `http://${ip}:4005`;
  
  console.log('🌐 Your app will be accessible at:', appUrl);
  console.log('');
  
  // Generate instant APK creation instructions
  console.log('📱 **INSTANT APK CREATION**\n');
  
  console.log('🎯 **Method 1: PWA2APK (2 minutes)**');
  console.log(`1. Go to: https://pwa2apk.com`);
  console.log(`2. Enter URL: ${appUrl}`);
  console.log('3. App Name: BookQuiz');
  console.log('4. Package: com.bookquiz.app');
  console.log('5. Click "Generate APK"');
  console.log('6. Download APK (will be ~15-25 MB)');
  console.log('');
  
  console.log('🏢 **Method 2: PWABuilder Microsoft**');
  console.log(`1. Go to: https://www.pwabuilder.com`);
  console.log(`2. Enter URL: ${appUrl}`);
  console.log('3. Click "Start" → "Package For Stores" → "Android"');
  console.log('');
  
  console.log('⚡ **Method 3: Gonative.io**');
  console.log(`1. Go to: https://gonative.io`);
  console.log(`2. Enter URL: ${appUrl}`);
  console.log('3. Configure and download APK');
  console.log('');
  
  // Create a simple web interface for APK generation
  const webInterface = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>📱 BookQuiz APK Generator</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .card {
            background: white;
            border-radius: 20px;
            padding: 40px;
            max-width: 600px;
            width: 100%;
            box-shadow: 0 20px 60px rgba(0,0,0,0.2);
            text-align: center;
        }
        h1 { color: #4c51bf; margin-bottom: 30px; }
        .url-display {
            background: #f7fafc;
            border: 2px solid #e2e8f0;
            padding: 15px;
            border-radius: 10px;
            font-family: monospace;
            font-size: 18px;
            margin: 20px 0;
            cursor: pointer;
            transition: all 0.3s;
        }
        .url-display:hover { background: #edf2f7; }
        .service-btn {
            display: block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 30px;
            border: none;
            border-radius: 50px;
            margin: 15px 0;
            font-size: 16px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            transition: transform 0.3s;
        }
        .service-btn:hover { transform: translateY(-2px); }
        .instructions {
            background: #e6fffa;
            border-left: 4px solid #38b2ac;
            padding: 20px;
            margin: 30px 0;
            border-radius: 5px;
            text-align: left;
        }
        .instructions h3 { color: #234e52; margin-bottom: 10px; }
        .step { margin: 8px 0; padding-left: 20px; }
        @media (max-width: 600px) {
            .card { padding: 20px; }
            .url-display { font-size: 14px; }
        }
    </style>
</head>
<body>
    <div class="card">
        <h1>📱 BookQuiz APK Generator</h1>
        
        <div class="url-display" onclick="copyUrl()" id="app-url">
            ${appUrl}
            <div style="font-size: 12px; color: #718096; margin-top: 5px;">
                Click to copy URL
            </div>
        </div>
        
        <a href="https://pwa2apk.com" target="_blank" class="service-btn">
            🚀 Generate APK with PWA2APK (Recommended)
        </a>
        
        <a href="https://www.pwabuilder.com" target="_blank" class="service-btn">
            🏢 Generate APK with PWABuilder
        </a>
        
        <a href="https://gonative.io" target="_blank" class="service-btn">
            ⚡ Generate APK with GoNative
        </a>
        
        <div class="instructions">
            <h3>📋 Quick Instructions:</h3>
            <div class="step">1. Click any "Generate APK" button above</div>
            <div class="step">2. Paste the URL: <strong>${appUrl}</strong></div>
            <div class="step">3. App Name: <strong>BookQuiz</strong></div>
            <div class="step">4. Package: <strong>com.bookquiz.app</strong></div>
            <div class="step">5. Generate and download your APK!</div>
        </div>
        
        <div style="margin-top: 30px; color: #718096;">
            <small>
                ✅ APK will be 15-25 MB<br>
                ✅ Works offline after install<br>
                ✅ Ready for Android devices
            </small>
        </div>
    </div>
    
    <script>
        function copyUrl() {
            navigator.clipboard.writeText('${appUrl}').then(() => {
                document.getElementById('app-url').style.background = '#c6f6d5';
                setTimeout(() => {
                    document.getElementById('app-url').style.background = '#f7fafc';
                }, 1000);
            });
        }
    </script>
</body>
</html>`;
  
  fs.writeFileSync('./apk-generator.html', webInterface);
  
  console.log('📄 Created APK generator web interface: apk-generator.html');
  console.log('');
  
  console.log('🔧 **To Start APK Generation:**');
  console.log('1. Make sure server is running on port 4005');
  console.log('2. Open apk-generator.html in your browser');
  console.log('3. Click any "Generate APK" button');
  console.log('4. Follow the simple steps');
  console.log('');
  
  console.log('⭐ **APK will include:**');
  console.log('• All 180 quiz questions');
  console.log('• Offline functionality');
  console.log('• Progressive Web App features');
  console.log('• Professional app icon and branding');
  console.log('• Works on Android 5.0+');
  console.log('');
  
  console.log('🎉 **Your APK will be ready in 2-3 minutes!**');
  
});