# Parking Management System - Rajkot Railway Junction

A full-stack parking management application built with Laravel 12 (PHP 8.2) and React + Vite.

## 🚀 Quick Start

### Prerequisites
- PHP 8.2+
- MySQL 8.0+
- Node.js 18+
- Composer

### Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE parking;
```

2. Update `backend/.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=parking
DB_USERNAME=root
DB_PASSWORD=your_password
```

### Backend Setup

```bash
cd backend
composer install
php artisan migrate --seed
php artisan serve --port=8001
```

Backend will run at: http://127.0.0.1:8001

### Frontend Setup

```bash
cd frontend
npm install
echo "VITE_API_URL=http://127.0.0.1:8001/api" > .env
npm run dev
```

Frontend will run at: http://localhost:5173

## 🔐 Default Login

- **Email:** admin@parking.local
- **Password:** password
- **Role:** Admin

## 📋 Features

### Operator Panel
- Login/Logout
- Start/End Shift
- Create New Ticket (Entry)
- Exit Ticket & Calculate Charges
- Daily Summary
- Print Receipt (Browser Print)

### Admin Panel
- Dashboard (KPIs: Tickets, Revenue, Operators, Shifts)
- Tariff Management (CRUD)
- Operator Management
- Reports & Export
- Settings (Company Info, GSTIN, Header/Footer)

## 🛠️ Tech Stack

**Backend:**
- Laravel 12
- Laravel Sanctum (API Authentication)
- MySQL

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## 📁 Project Structure

```
parking/
├── backend/          # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   └── Policies/
│   ├── database/migrations/
│   └── routes/web.php
└── frontend/         # React SPA
    ├── src/
    │   ├── pages/
    │   ├── auth/
    │   └── lib/
    └── vite.config.js
```

## 🔌 API Endpoints

### Authentication
- `POST /api/login` - Login
- `POST /api/logout` - Logout (requires auth)

### Shifts
- `POST /api/start-shift` - Start shift
- `POST /api/end-shift` - End shift

### Tickets
- `POST /api/tickets` - Create ticket
- `PUT /api/tickets/{id}/exit` - Close ticket & calculate charge
- `GET /api/reports/daily` - Daily summary

### Admin (requires admin role)
- `GET /api/admin/dashboard` - Dashboard KPIs
- `GET /api/tariffs` - List tariffs
- `POST /api/tariffs` - Create tariff
- `PUT /api/tariffs/{id}` - Update tariff
- `DELETE /api/tariffs/{id}` - Delete tariff
- `GET /api/settings` - Get settings
- `PUT /api/settings/1` - Update settings
- `GET /api/locations` - List locations
- `POST /api/locations` - Create location
- `PUT /api/locations/{id}` - Update location
- `DELETE /api/locations/{id}` - Delete location

## 📝 Notes

- All API routes require Sanctum authentication except `/api/login`
- Admin routes are protected by `admin-only` gate
- Receipt printing uses browser print dialog (ESC/POS integration can be added later)
- Database is seeded with default admin user and tariff rates

## 🐛 Troubleshooting

**Port 8000 already in use:**
- Backend is configured to use port 8001
- Update frontend `.env` if you change the port

**PostCSS errors:**
- Clear Vite cache: `rm -rf frontend/node_modules/.vite`
- Restart dev server

**CORS issues:**
- Ensure `SANCTUM_STATEFUL_DOMAINS` includes your frontend URL
- Check `bootstrap/app.php` has CORS middleware configured

