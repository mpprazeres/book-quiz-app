#!/bin/bash

echo "📱 Creating Simple APK for Book Quiz..."

# Create a simple APK using aapt (if available) or alternative method
echo "🔍 Looking for Android build tools..."

# Check for Android SDK
if [ -d "$HOME/Android/Sdk" ]; then
    export ANDROID_HOME="$HOME/Android/Sdk"
    export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/34.0.0"
    echo "✅ Found Android SDK"
elif [ -d "/opt/android-sdk" ]; then
    export ANDROID_HOME="/opt/android-sdk"  
    export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/34.0.0"
    echo "✅ Found Android SDK in /opt"
else
    echo "❌ Android SDK not found"
    echo "🔧 Creating web-based installer instead..."
    
    # Create a PWA installer
    cat > book-quiz-install.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Install Book Quiz App</title>
    <style>
        body { 
            font-family: Arial, sans-serif; 
            text-align: center; 
            padding: 20px; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            min-height: 100vh;
            margin: 0;
        }
        .container { 
            max-width: 400px; 
            margin: 50px auto; 
            background: rgba(255,255,255,0.1); 
            padding: 30px; 
            border-radius: 15px; 
        }
        .app-icon { 
            font-size: 80px; 
            margin-bottom: 20px; 
        }
        .install-btn { 
            background: #38bdf8; 
            color: white; 
            border: none; 
            padding: 15px 30px; 
            border-radius: 25px; 
            font-size: 18px; 
            cursor: pointer; 
            margin: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        .install-btn:hover { 
            background: #0284c7; 
            transform: translateY(-2px);
        }
        .step { 
            margin: 15px 0; 
            padding: 10px; 
            background: rgba(255,255,255,0.1); 
            border-radius: 10px; 
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="app-icon">📚</div>
        <h1>Book Quiz App</h1>
        <p>Test your reading comprehension with intelligent quizzes!</p>
        
        <button class="install-btn" onclick="installApp()">
            📱 Install App
        </button>
        
        <button class="install-btn" onclick="openApp()">
            🌐 Open in Browser
        </button>
        
        <h3>Installation Steps:</h3>
        <div class="step">1. Tap "Install App" or "Open in Browser"</div>
        <div class="step">2. Add to Home Screen when prompted</div>
        <div class="step">3. Launch from your home screen</div>
        
        <p><small>Works on Android, iOS, and desktop!</small></p>
    </div>
    
    <script>
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
        });
        
        function installApp() {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                    }
                    deferredPrompt = null;
                });
            } else {
                // Fallback to opening the app
                openApp();
            }
        }
        
        function openApp() {
            window.open('http://localhost:4002', '_blank');
        }
        
        // Auto-detect and suggest installation
        setTimeout(() => {
            if (window.navigator.standalone !== true) {
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
                const isAndroid = /Android/.test(navigator.userAgent);
                
                if (isIOS) {
                    alert('To install: Tap Share button → Add to Home Screen');
                } else if (isAndroid) {
                    alert('To install: Tap menu (⋮) → Add to Home Screen');
                }
            }
        }, 3000);
    </script>
</body>
</html>
EOF
    
    echo "✅ Created web installer: book-quiz-install.html"
    echo "🌐 You can share this file to install the app on any device!"
    
    # Try to open it
    if command -v xdg-open &> /dev/null; then
        xdg-open book-quiz-install.html
    elif command -v open &> /dev/null; then
        open book-quiz-install.html
    fi
    
    return 0
fi

# If we have Android tools, try to build simple APK
echo "🔧 Attempting to build APK..."

cd ~/.openclaw/workspace/book-quiz-app

# Check if we can build with current setup
if [ -f "android/gradlew" ] && command -v java &> /dev/null; then
    echo "☕ Java available, building APK..."
    cd android
    
    export JAVA_HOME=$(dirname $(dirname $(readlink -f $(which java))))
    echo "🏠 Using JAVA_HOME: $JAVA_HOME"
    
    ./gradlew assembleDebug
    
    if [ $? -eq 0 ]; then
        APK_FILE=$(find app/build/outputs/apk/debug -name "*.apk" 2>/dev/null | head -1)
        if [ -f "$APK_FILE" ]; then
            cp "$APK_FILE" "../book-quiz-simple.apk"
            echo "✅ APK created: book-quiz-simple.apk"
            ls -lah ../book-quiz-simple.apk
        fi
    fi
else
    echo "⚠️  Cannot build native APK without Java"
    echo "💡 Using web installer instead"
fi

echo ""
echo "🎯 Available options:"
echo "   📱 book-quiz-simple.apk (if built successfully)"
echo "   🌐 book-quiz-install.html (web installer)"
echo ""
echo "💡 The web installer works on all devices and can be added to home screen!"