const fs = require('fs');
const { exec } = require('child_process');

console.log('🌐 Making BookQuiz publicly accessible for APK creation...\n');

// Create a deployment configuration for public access
const deployConfig = {
  name: "BookQuiz",
  description: "Reading Comprehension Quiz App",
  version: "1.0.0",
  main: "server/app.js",
  engines: {
    node: ">=16.0.0"
  },
  scripts: {
    start: "node server/app.js",
    build: "npm install"
  }
};

// Create deployment instructions
const deployInstructions = `
🚀 **DEPLOY BOOKQUIZ ONLINE FOR APK CREATION**

## Option 1: Railway (Fastest - 3 minutes)

1. Go to: https://railway.app
2. Click "Deploy from GitHub repo"
3. Connect your GitHub: https://github.com/mpprazeres/book-quiz-app
4. Railway will auto-deploy
5. You'll get a URL like: https://book-quiz-app-production.up.railway.app

## Option 2: Vercel (Static hosting)

1. Go to: https://vercel.com
2. Import from GitHub: https://github.com/mpprazeres/book-quiz-app
3. Configure build settings (if needed)
4. Deploy
5. You'll get a URL like: https://book-quiz-app.vercel.app

## Option 3: Heroku (Classic)

\`\`\`bash
# Install Heroku CLI first
git add .
git commit -m "Prepare for Heroku"
heroku create bookquiz-app-[your-name]
git push heroku main
\`\`\`

## Option 4: Render (Free tier)

1. Go to: https://render.com
2. Connect GitHub repo
3. Create new "Web Service"
4. Auto-deploy from main branch

## Option 5: Netlify (Static + Functions)

1. Go to: https://netlify.com
2. Drag & drop project folder OR connect GitHub
3. Site will be deployed at: https://[random-name].netlify.app

---

## After Deployment:

Once you have a public URL (like https://your-app.herokuapp.com), use it to create APK:

### Create APK with public URL:
1. **PWA2APK:** https://pwa2apk.com
   - Enter: https://your-deployed-app.com
   - App Name: BookQuiz
   - Package: com.bookquiz.app

2. **PWABuilder:** https://www.pwabuilder.com
   - Enter your public URL
   - Follow the steps

3. **AppsGeyser:** https://www.appsgeyser.com
   - Choose "Website" option
   - Enter your public URL
`;

fs.writeFileSync('./DEPLOY_FOR_APK.md', deployInstructions);

// Create Railway deployment files
const procfile = 'web: node server/app.js';
fs.writeFileSync('./Procfile', procfile);

// Create railway.json for Railway deployment
const railwayConfig = {
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
};

fs.writeFileSync('./railway.json', JSON.stringify(railwayConfig, null, 2));

// Create Vercel configuration
const vercelConfig = {
  "version": 2,
  "name": "bookquiz",
  "builds": [
    {
      "src": "server/app.js",
      "use": "@vercel/node"
    },
    {
      "src": "client/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/app.js"
    },
    {
      "src": "/(.*)",
      "dest": "client/$1"
    }
  ]
};

fs.writeFileSync('./vercel.json', JSON.stringify(vercelConfig, null, 2));

// Create Netlify configuration
const netlifyConfig = `[build]
  command = "npm install"
  functions = "server"
  publish = "client"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/app/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
`;

fs.writeFileSync('./netlify.toml', netlifyConfig);

console.log('✅ Created deployment configurations');
console.log('✅ Created deployment guide');

// Create one-click deployment buttons for README
const deploymentButtons = `
## 🚀 One-Click Deployment

Deploy BookQuiz online to create APK:

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/bookquiz)

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/mpprazeres/book-quiz-app)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/mpprazeres/book-quiz-app)

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/mpprazeres/book-quiz-app)

After deployment, use the public URL to create APK at:
- 🚀 [PWA2APK](https://pwa2apk.com) (Recommended)
- 🏢 [PWABuilder](https://www.pwabuilder.com)
- ⚡ [AppsGeyser](https://www.appsgeyser.com)
`;

fs.writeFileSync('./DEPLOYMENT_BUTTONS.md', deploymentButtons);

console.log('\n🌐 **SOLUTION: Deploy BookQuiz Online**\n');

console.log('📱 The issue: APK services need a public URL, not local IP');
console.log('✅ Solution: Deploy BookQuiz online first, then create APK');
console.log('');

console.log('🚀 **FASTEST DEPLOYMENT METHODS:**\n');

console.log('1. **Railway** (Recommended - 3 minutes)');
console.log('   • Go to: https://railway.app');
console.log('   • Import GitHub repo: https://github.com/mpprazeres/book-quiz-app');
console.log('   • Auto-deploy happens');
console.log('   • Get public URL like: https://bookquiz.up.railway.app');
console.log('');

console.log('2. **Vercel** (Frontend focus - 2 minutes)');
console.log('   • Go to: https://vercel.com');
console.log('   • Import GitHub repo');
console.log('   • Instant deployment');
console.log('');

console.log('3. **Render** (Free tier - 5 minutes)');
console.log('   • Go to: https://render.com');
console.log('   • Connect GitHub repo');
console.log('   • Create Web Service');
console.log('');

console.log('🎯 **After Deployment:**');
console.log('1. Get your public URL (e.g., https://bookquiz.railway.app)');
console.log('2. Go to PWA2APK: https://pwa2apk.com');
console.log('3. Enter your public URL');
console.log('4. Generate APK!');
console.log('');

console.log('⚡ **Most recommended: Railway → PWA2APK**');
console.log('Total time: ~5 minutes to have APK ready!');