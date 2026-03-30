# Deployment Guide

## Local Development

```bash
npm install
npm start
# App available at http://localhost:4000
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
# Edit .env with your settings
```

## Database Setup

The app automatically creates and populates the SQLite database on first run.

For custom book imports:
```bash
# Import books from a directory
node scripts/import-livros-folder.js

# Generate questions for books
node scripts/generate-30-questions-all-books.js
```

## Production Deployment

### Option 1: Traditional Server

```bash
NODE_ENV=production PORT=80 npm start
```

### Option 2: Docker

```bash
docker build -t book-quiz-app .
docker run -p 4000:4000 book-quiz-app
```

### Option 3: Platform Deployment

The app works on any Node.js hosting platform:
- Heroku
- Vercel
- Railway
- DigitalOcean App Platform
- AWS Elastic Beanstalk

## Mobile App (PWA)

Users can install as a mobile app:
1. Open in mobile browser
2. "Add to Home Screen" 
3. Launch like a native app

## Security Considerations

- Change SESSION_SECRET in production
- Use HTTPS in production
- Consider rate limiting for public deployments
- Regular security updates for dependencies

## Performance

- SQLite performs well for personal/small team use
- For high traffic, consider PostgreSQL/MySQL
- Add caching for static assets in production
- Use CDN for global distribution
