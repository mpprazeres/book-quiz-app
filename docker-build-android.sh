#!/bin/bash

echo "🐳 Building Android APK with Docker..."

# Check if Docker is available
if ! command -v docker &> /dev/null; then
    echo "❌ Docker not found. Installing Java instead..."
    
    # Try to install Java without sudo
    if command -v snap &> /dev/null; then
        echo "📦 Installing OpenJDK with snap..."
        snap install openjdk
        export JAVA_HOME=/snap/openjdk/current
        export PATH=$PATH:$JAVA_HOME/bin
    elif command -v flatpak &> /dev/null; then
        echo "📦 Installing OpenJDK with flatpak..."
        flatpak install flathub org.freedesktop.Sdk.Extension.openjdk17
    else
        echo "❌ Cannot install Java automatically. Please install OpenJDK manually:"
        echo "   sudo apt install openjdk-17-jdk"
        echo "   export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64"
        exit 1
    fi
else
    echo "🐳 Using Docker to build APK..."
    
    # Build with Android Docker image
    docker run --rm \
        -v "$(pwd):/workspace" \
        -w /workspace \
        cimg/android:2023.10 \
        bash -c "
            echo '🔧 Setting up Android build environment...'
            cd android
            chmod +x gradlew
            
            echo '📱 Building debug APK...'
            ./gradlew assembleDebug
            
            echo '📦 Copying APK to workspace...'
            find app/build/outputs/apk/debug -name '*.apk' -exec cp {} ../book-quiz-docker.apk \;
            
            echo '✅ APK built successfully!'
        "
    
    if [ -f "book-quiz-docker.apk" ]; then
        echo "🎉 APK ready: book-quiz-docker.apk"
        ls -lah book-quiz-docker.apk
    else
        echo "❌ APK build failed"
        exit 1
    fi
fi

# Try local build if Docker failed
if [ ! -f "book-quiz-docker.apk" ]; then
    echo "🔧 Trying local build..."
    cd android
    
    if command -v java &> /dev/null; then
        echo "☕ Java found, building APK..."
        ./gradlew assembleDebug
        
        APK_FILE=$(find app/build/outputs/apk/debug -name "*.apk" 2>/dev/null | head -1)
        if [ -f "$APK_FILE" ]; then
            cp "$APK_FILE" "../book-quiz-local.apk"
            echo "✅ APK ready: book-quiz-local.apk"
        fi
    else
        echo "❌ Java not available for local build"
    fi
fi