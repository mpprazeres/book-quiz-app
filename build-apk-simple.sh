#!/bin/bash

echo "🚀 Simple APK Builder for Book Quiz"
echo "=================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this from the book-quiz-app directory"
    exit 1
fi

# Create Android project structure if it doesn't exist
if [ ! -d "android" ]; then
    echo "📂 Creating Android project structure..."
    # The files were already created above
fi

# Install Capacitor for easier mobile development
echo "📱 Setting up Capacitor for mobile development..."

if [ ! -f "capacitor.config.ts" ]; then
    npm install @capacitor/core @capacitor/cli @capacitor/android --save-dev
    
    # Initialize Capacitor
    npx cap init "Book Quiz" "com.bookquiz.app" --web-dir=client
    
    # Add Android platform
    npx cap add android
fi

# Build the web assets
echo "🔧 Building web assets..."
# Since we don't have a build step, just copy the files

# Create web build directory
mkdir -p dist
cp -r client/* dist/

# Update Capacitor Android project
npx cap sync android

# Build the APK using Capacitor
echo "📱 Building APK with Capacitor..."

cd android

# Make gradlew executable
if [ -f "gradlew" ]; then
    chmod +x gradlew
    
    # Build debug APK
    if ./gradlew assembleDebug; then
        echo "✅ APK built successfully!"
        
        # Find the APK file
        APK_FILE=$(find app/build/outputs/apk/debug -name "*.apk" | head -1)
        
        if [ -f "$APK_FILE" ]; then
            cp "$APK_FILE" "../book-quiz-capacitor.apk"
            echo "📱 APK saved as: book-quiz-capacitor.apk"
            
            # Try to install if device is connected
            if command -v adb &> /dev/null; then
                if adb devices | grep -q "device$"; then
                    echo "🚀 Installing on connected device..."
                    adb install -r "../book-quiz-capacitor.apk"
                fi
            fi
        fi
    else
        echo "❌ Build failed"
        exit 1
    fi
else
    echo "❌ Gradlew not found. Please install Android Studio and try again."
    exit 1
fi

cd ..

echo "🎉 Done! APK is ready for testing."
echo ""
echo "📋 Next steps:"
echo "1. Transfer book-quiz-capacitor.apk to your Android device"
echo "2. Enable 'Unknown sources' installation"
echo "3. Install and test!"
echo ""
echo "💡 Make sure your device is on the same WiFi network as this computer"