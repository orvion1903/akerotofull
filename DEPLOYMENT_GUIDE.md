# 🚀 AKER OTOMOTİV - Production Deployment Guide

## 📋 Overview
AKER OTOMOTİV is a modern, full-stack automotive services website built with React, FastAPI, and MongoDB.

## 🏗️ Architecture
- **Frontend**: React 18 with React Router
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Hosting**: Emergent Platform (Kubernetes)

## 🔧 Tech Stack
- React 18.2.0
- React Router DOM 6.8.1
- FastAPI 0.110.1
- MongoDB (Motor async driver)
- Python 3.x
- Node.js 16+

## 📦 Features
✅ Multi-language support (Turkish/English)
✅ Dark/Light theme toggle
✅ Contact form with backend integration
✅ Product inquiry system
✅ Responsive design
✅ SEO optimized
✅ MongoDB database for storing inquiries

## 🌐 Environment Variables

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=https://your-domain.com
WDS_SOCKET_PORT=443
REACT_APP_ENABLE_VISUAL_EDITS=false
ENABLE_HEALTH_CHECK=false
```

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=aker_otomotiv
CORS_ORIGINS=*
```

## 🚀 Deployment Steps

### 1. Install Dependencies

#### Frontend
```bash
cd /app/frontend
yarn install
```

#### Backend
```bash
cd /app/backend
pip install -r requirements.txt
```

### 2. Configure Environment Variables
- Update `REACT_APP_BACKEND_URL` in `/app/frontend/.env`
- Update `MONGO_URL` and `DB_NAME` in `/app/backend/.env`

### 3. Build for Production

#### Frontend Production Build
```bash
cd /app/frontend
yarn build
```

This creates an optimized production build in the `build/` folder.

### 4. Start Services

Using Supervisor (Emergent Platform):
```bash
sudo supervisorctl restart all
```

Manual start:
```bash
# Start MongoDB
mongod --dbpath /data/db

# Start Backend
cd /app/backend
uvicorn server:app --host 0.0.0.0 --port 8001

# Start Frontend (development)
cd /app/frontend
yarn start
```

### 5. Verify Deployment
- Frontend: https://your-domain.com
- Backend API: https://your-domain.com/api/
- Health Check: https://your-domain.com/api/

## 📊 API Endpoints

### Contact Messages
- **POST** `/api/contact` - Submit contact form
- **GET** `/api/contact` - Retrieve all contact messages

### Product Inquiries
- **POST** `/api/product-inquiry` - Submit product inquiry
- **GET** `/api/product-inquiry` - Retrieve all product inquiries

### Example Request
```bash
curl -X POST "https://your-domain.com/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+90 555 123 4567",
    "subject": "Service Inquiry",
    "message": "I would like to know more about your services."
  }'
```

## 🔒 Security Considerations
- Set proper CORS origins in production
- Use HTTPS for all communications
- Implement rate limiting on API endpoints
- Add authentication for admin endpoints
- Sanitize user inputs
- Use environment variables for sensitive data

## 📈 Performance Optimization
- ✅ Code splitting implemented
- ✅ Lazy loading for routes
- ✅ Optimized images (use WebP when possible)
- ✅ Minified CSS and JavaScript
- ✅ Gzip compression enabled
- ✅ CDN for static assets (recommended)

## 🧪 Testing

### Backend API Test
```bash
# Test contact endpoint
curl -X POST "http://localhost:8001/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+90 555 123 4567",
    "subject": "Test",
    "message": "Test message"
  }'

# Get all contact messages
curl -X GET "http://localhost:8001/api/contact"
```

### Frontend Test
Navigate to: http://localhost:3000

## 📱 Mobile Support
The website is fully responsive and supports:
- iOS devices
- Android devices
- Tablets
- Desktop browsers

## 🌍 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📞 Support & Maintenance
For technical support:
- Email: info@akerotomotiv.com
- Phone: +90 (212) 123 45 67

## 🔄 Database Backup
Regular MongoDB backups recommended:
```bash
# Backup
mongodump --db aker_otomotiv --out /backup/$(date +%Y%m%d)

# Restore
mongorestore --db aker_otomotiv /backup/20231031/aker_otomotiv
```

## 📝 Monitoring
- Backend logs: `/var/log/supervisor/backend.*.log`
- Frontend logs: `/var/log/supervisor/frontend.*.log`
- MongoDB logs: Check MongoDB log directory

## 🔧 Troubleshooting

### Frontend not loading
```bash
# Check frontend logs
tail -f /var/log/supervisor/frontend.err.log

# Restart frontend
sudo supervisorctl restart frontend
```

### Backend API errors
```bash
# Check backend logs
tail -f /var/log/supervisor/backend.err.log

# Restart backend
sudo supervisorctl restart backend
```

### Database connection issues
```bash
# Check MongoDB status
sudo supervisorctl status mongodb

# Restart MongoDB
sudo supervisorctl restart mongodb
```

## 🎨 Customization
See README.md in `/app/PlaceWiseApp/` for customization details.

## 📄 License
Proprietary - AKER OTOMOTİV. All rights reserved.

---

**Deployment Date**: October 31, 2025  
**Version**: 1.0.0  
**Platform**: Emergent (Kubernetes)
