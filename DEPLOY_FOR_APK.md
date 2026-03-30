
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

```bash
# Install Heroku CLI first
git add .
git commit -m "Prepare for Heroku"
heroku create bookquiz-app-[your-name]
git push heroku main
```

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
