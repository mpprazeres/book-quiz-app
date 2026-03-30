const CACHE_NAME = 'book-quiz-v1.0';
const STATIC_CACHE_NAME = 'book-quiz-static-v1.0';
const DATA_CACHE_NAME = 'book-quiz-data-v1.0';

// Files to cache for offline use
const STATIC_FILES = [
  '/',
  '/onboarding',
  '/css/style.css',
  '/css/onboarding.css', 
  '/js/app.js',
  '/js/onboarding.js',
  '/manifest.json'
];

// API endpoints to cache
const API_ENDPOINTS = [
  '/api/categories',
  '/api/user/available-books'
];

// Install event - cache static files
self.addEventListener('install', (event) => {
  console.log('[SW] Installing...');
  
  event.waitUntil(
    Promise.all([
      // Cache static files
      caches.open(STATIC_CACHE_NAME).then((cache) => {
        console.log('[SW] Caching static files');
        return cache.addAll(STATIC_FILES);
      }),
      
      // Skip waiting to activate immediately
      self.skipWaiting()
    ])
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...');
  
  event.waitUntil(
    Promise.all([
      // Clean up old caches
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && 
                cacheName !== DATA_CACHE_NAME &&
                cacheName !== CACHE_NAME) {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      }),
      
      // Take control immediately
      self.clients.claim()
    ])
  );
});

// Fetch event - serve from cache when possible
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Handle API requests
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(handleAPIRequest(request));
    return;
  }
  
  // Handle static files
  event.respondWith(handleStaticRequest(request));
});

// Handle static file requests
async function handleStaticRequest(request) {
  try {
    // Try network first for HTML pages
    if (request.destination === 'document') {
      try {
        const networkResponse = await fetch(request);
        
        // Cache successful responses
        if (networkResponse.ok) {
          const cache = await caches.open(STATIC_CACHE_NAME);
          cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
      } catch (error) {
        // Fallback to cache if network fails
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
          return cachedResponse;
        }
        
        // Return offline page if available
        return caches.match('/') || new Response('Offline', { status: 503 });
      }
    }
    
    // For other static resources, try cache first
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Fallback to network
    const networkResponse = await fetch(request);
    
    // Cache successful responses
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
    
  } catch (error) {
    console.log('[SW] Static request failed:', error);
    return new Response('Resource not available offline', { status: 503 });
  }
}

// Handle API requests with caching strategy
async function handleAPIRequest(request) {
  try {
    const url = new URL(request.url);
    
    // For GET requests, try cache-first for some endpoints
    if (request.method === 'GET' && shouldCacheAPI(url.pathname)) {
      const cachedResponse = await caches.match(request);
      
      // Return cached data immediately for fast loading
      if (cachedResponse) {
        // Fetch in background to update cache
        fetchAndCache(request);
        return cachedResponse;
      }
    }
    
    // Try network first
    const networkResponse = await fetch(request);
    
    // Cache successful GET responses
    if (networkResponse.ok && request.method === 'GET') {
      const cache = await caches.open(DATA_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
    
  } catch (error) {
    console.log('[SW] API request failed:', error);
    
    // Try to serve from cache for GET requests
    if (request.method === 'GET') {
      const cachedResponse = await caches.match(request);
      if (cachedResponse) {
        return cachedResponse;
      }
    }
    
    // Return error response
    return new Response(
      JSON.stringify({ 
        error: 'Network unavailable', 
        offline: true 
      }),
      { 
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

// Background fetch and cache update
async function fetchAndCache(request) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(DATA_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
  } catch (error) {
    console.log('[SW] Background fetch failed:', error);
  }
}

// Determine which API endpoints should be cached
function shouldCacheAPI(pathname) {
  const cacheable = [
    '/api/categories',
    '/api/user/available-books',
    '/api/quiz/questions/',
    '/api/user/stats'
  ];
  
  return cacheable.some(endpoint => pathname.startsWith(endpoint));
}

// Handle background sync (for offline actions)
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync:', event.tag);
  
  if (event.tag === 'quiz-submission') {
    event.waitUntil(syncQuizSubmissions());
  }
});

// Sync quiz submissions when back online
async function syncQuizSubmissions() {
  try {
    const cache = await caches.open(DATA_CACHE_NAME);
    const offlineData = await cache.match('/offline-quiz-data');
    
    if (offlineData) {
      const data = await offlineData.json();
      
      // Try to submit offline quiz data
      for (const submission of data.submissions) {
        try {
          await fetch('/api/quiz/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submission)
          });
        } catch (error) {
          console.log('[SW] Failed to sync quiz submission:', error);
        }
      }
      
      // Clear offline data after successful sync
      await cache.delete('/offline-quiz-data');
    }
  } catch (error) {
    console.log('[SW] Background sync failed:', error);
  }
}

// Handle push notifications (for future use)
self.addEventListener('push', (event) => {
  console.log('[SW] Push received:', event);
  
  const options = {
    body: event.data ? event.data.text() : 'New quiz available!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      url: '/'
    },
    actions: [
      {
        action: 'open',
        title: 'Take Quiz'
      },
      {
        action: 'close', 
        title: 'Close'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('Book Quiz', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked:', event);
  
  event.notification.close();
  
  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.openWindow(event.notification.data?.url || '/')
    );
  }
});