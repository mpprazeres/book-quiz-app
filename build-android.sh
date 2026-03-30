#!/bin/bash

echo "🚀 Building Book Quiz Android App..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Android Studio / SDK is installed
check_android_setup() {
    if ! command -v android &> /dev/null; then
        echo -e "${YELLOW}⚠️  Android SDK not found in PATH${NC}"
        echo -e "${BLUE}💡 Please install Android Studio or set ANDROID_HOME${NC}"
        
        # Try common Android SDK locations
        if [ -d "$HOME/Android/Sdk" ]; then
            export ANDROID_HOME="$HOME/Android/Sdk"
            export PATH="$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools"
            echo -e "${GREEN}✅ Found Android SDK at $ANDROID_HOME${NC}"
        elif [ -d "$HOME/Library/Android/sdk" ]; then
            export ANDROID_HOME="$HOME/Library/Android/sdk"
            export PATH="$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools"
            echo -e "${GREEN}✅ Found Android SDK at $ANDROID_HOME${NC}"
        else
            echo -e "${RED}❌ Android SDK not found. Please install Android Studio first.${NC}"
            echo -e "${BLUE}📱 Download from: https://developer.android.com/studio${NC}"
            exit 1
        fi
    fi
}

# Ensure web app is running
check_web_app() {
    echo -e "${BLUE}🔍 Checking if web app is running...${NC}"
    
    if curl -s http://localhost:4002 > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Web app is running on port 4002${NC}"
    else
        echo -e "${YELLOW}⚠️  Web app not running. Starting it now...${NC}"
        
        cd "$(dirname "$0")"
        
        # Check if node modules exist
        if [ ! -d "node_modules" ]; then
            echo -e "${BLUE}📦 Installing dependencies...${NC}"
            npm install
        fi
        
        # Start the server in background
        echo -e "${BLUE}🚀 Starting web server...${NC}"
        PORT=4002 npm start &
        WEB_SERVER_PID=$!
        
        # Wait for server to start
        sleep 5
        
        if curl -s http://localhost:4002 > /dev/null 2>&1; then
            echo -e "${GREEN}✅ Web app started successfully${NC}"
        else
            echo -e "${RED}❌ Failed to start web app${NC}"
            kill $WEB_SERVER_PID 2>/dev/null
            exit 1
        fi
    fi
}

# Create missing resources
create_resources() {
    echo -e "${BLUE}🎨 Creating app resources...${NC}"
    
    # Create drawable directory
    mkdir -p android/app/src/main/res/drawable
    
    # Create a simple app logo (SVG to PNG would be better, but this works)
    cat > android/app/src/main/res/drawable/ic_book_quiz_logo.xml << 'EOF'
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    
    <!-- Background circle -->
    <path android:fillColor="#38BDF8"
        android:pathData="M54,54m-50,0a50,50 0,1 1,100 0a50,50 0,1 1,-100 0"/>
    
    <!-- Book icon -->
    <path android:fillColor="#FFFFFF"
        android:pathData="M30,25h48c2,0 3,1 3,3v52c0,2 -1,3 -3,3H30c-2,0 -3,-1 -3,-3V28c0,-2 1,-3 3,-3zM36,35h36v6H36v-6zM36,47h36v6H36v-6zM36,59h24v6H36v-6z"/>
    
    <!-- Quiz checkmark -->
    <path android:fillColor="#10B981"
        android:pathData="M65,50l6,6 12,-12 4,4 -16,16 -10,-10z"/>
</vector>
EOF

    # Create splash background
    cat > android/app/src/main/res/drawable/splash_background.xml << 'EOF'
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <!-- Background gradient -->
    <item>
        <shape android:shape="rectangle">
            <gradient
                android:angle="135"
                android:startColor="#667EEA"
                android:endColor="#764BA2"
                android:type="linear" />
        </shape>
    </item>
    
    <!-- Center logo -->
    <item android:gravity="center">
        <bitmap android:src="@drawable/ic_book_quiz_logo"
            android:gravity="center" />
    </item>
</layer-list>
EOF

    # Create branding image placeholder
    cat > android/app/src/main/res/drawable/ic_app_branding.xml << 'EOF'
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="200dp"
    android:height="40dp"
    android:viewportWidth="200"
    android:viewportHeight="40">
    
    <text android:text="Book Quiz"
        android:textSize="24sp"
        android:textColor="#FFFFFF"
        android:fontFamily="sans-serif-medium"
        android:x="100"
        android:y="28"
        android:textAlignment="center"/>
</vector>
EOF

    echo -e "${GREEN}✅ App resources created${NC}"
}

# Create launcher icons
create_launcher_icons() {
    echo -e "${BLUE}🎨 Creating launcher icons...${NC}"
    
    # Create mipmap directories
    mkdir -p android/app/src/main/res/mipmap-hdpi
    mkdir -p android/app/src/main/res/mipmap-mdpi
    mkdir -p android/app/src/main/res/mipmap-xhdpi
    mkdir -p android/app/src/main/res/mipmap-xxhdpi
    mkdir -p android/app/src/main/res/mipmap-xxxhdpi
    
    # For now, we'll create placeholder icons
    # In production, you'd use proper PNG files
    echo -e "${YELLOW}⚠️  Using placeholder launcher icons${NC}"
    echo -e "${BLUE}💡 Replace with proper PNG icons later${NC}"
    
    # Copy the vector drawable as placeholder
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-hdpi/ic_launcher.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-mdpi/ic_launcher.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-xhdpi/ic_launcher.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-xxhdpi/ic_launcher.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.xml
    
    # Round icons
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-hdpi/ic_launcher_round.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-mdpi/ic_launcher_round.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-xhdpi/ic_launcher_round.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.xml
    cp android/app/src/main/res/drawable/ic_book_quiz_logo.xml android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.xml
}

# Build the APK
build_apk() {
    echo -e "${BLUE}🔨 Building Android APK...${NC}"
    
    cd android
    
    # Make gradlew executable
    chmod +x gradlew
    
    # Clean previous builds
    ./gradlew clean
    
    # Build debug APK
    echo -e "${BLUE}📱 Building debug APK...${NC}"
    if ./gradlew assembleDebug; then
        echo -e "${GREEN}✅ Debug APK built successfully!${NC}"
        
        # Find and copy the APK
        APK_PATH=$(find . -name "*debug*.apk" | head -1)
        if [ -n "$APK_PATH" ]; then
            cp "$APK_PATH" ../book-quiz-debug.apk
            echo -e "${GREEN}📱 APK available at: book-quiz-debug.apk${NC}"
        fi
    else
        echo -e "${RED}❌ Build failed${NC}"
        exit 1
    fi
    
    cd ..
}

# Install APK to connected device
install_apk() {
    if command -v adb &> /dev/null; then
        echo -e "${BLUE}📱 Checking for connected devices...${NC}"
        
        DEVICES=$(adb devices | grep -v "List of devices" | grep "device$" | wc -l)
        
        if [ $DEVICES -gt 0 ]; then
            echo -e "${GREEN}✅ Found $DEVICES connected device(s)${NC}"
            echo -e "${BLUE}🚀 Installing APK...${NC}"
            
            if adb install -r book-quiz-debug.apk; then
                echo -e "${GREEN}✅ App installed successfully!${NC}"
                echo -e "${BLUE}📱 You can now test the app on your device${NC}"
            else
                echo -e "${YELLOW}⚠️  Installation failed, but APK is ready${NC}"
            fi
        else
            echo -e "${YELLOW}⚠️  No devices connected${NC}"
            echo -e "${BLUE}💡 Enable USB debugging and connect your device to auto-install${NC}"
        fi
    else
        echo -e "${YELLOW}⚠️  ADB not found - skipping auto-install${NC}"
    fi
}

# Main execution
main() {
    echo -e "${BLUE}📚 Book Quiz - Android Build Script${NC}"
    echo -e "${BLUE}======================================${NC}"
    
    # Check Android setup
    check_android_setup
    
    # Ensure web app is running
    check_web_app
    
    # Create resources
    create_resources
    create_launcher_icons
    
    # Build the APK
    build_apk
    
    # Try to install to connected device
    install_apk
    
    echo -e "${GREEN}🎉 Build complete!${NC}"
    echo -e "${BLUE}📱 APK file: book-quiz-debug.apk${NC}"
    echo -e "${BLUE}📋 Next steps:${NC}"
    echo -e "   1. Transfer book-quiz-debug.apk to your Android device"
    echo -e "   2. Enable 'Install from unknown sources' in Settings"
    echo -e "   3. Install and test the app"
    echo -e "   4. Make sure your device is on the same network as this computer"
    
    # Stop web server if we started it
    if [ ! -z "$WEB_SERVER_PID" ]; then
        echo -e "${BLUE}🔄 Stopping web server...${NC}"
        kill $WEB_SERVER_PID 2>/dev/null
    fi
}

# Run main function
main "$@"