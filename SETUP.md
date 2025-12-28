# E-Commerce Project Setup Complete ✅

## Quick Start

### Option 1: Run the startup script
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual startup in separate terminals

**Terminal 1 - Backend:**
```bash
cd /Users/tanphat/Downloads/do_an/be
pnpm dev
```

**Terminal 2 - Frontend:**
```bash
cd /Users/tanphat/Downloads/do_an/fe
pnpm dev
```

## Access the Application

- **Frontend**: http://localhost:5175
- **Backend API**: http://localhost:8888
- **Swagger Docs**: http://localhost:8888/api-docs

## Default Admin Account

- **Email**: admin@example.com
- **Password**: Admin@123

## Database

- **Type**: PostgreSQL 15
- **Name**: websitebanhangmini
- **User**: postgres
- **Password**: 123123123
- **Host**: localhost
- **Port**: 5432

## Troubleshooting

### Ports already in use?
Kill processes and restart:
```bash
lsof -ti :8888 | xargs kill -9
lsof -ti :5175 | xargs kill -9
```

### Database connection issues?
Check PostgreSQL is running:
```bash
brew services list | grep postgresql@15
```

Start PostgreSQL if needed:
```bash
brew services start postgresql@15
```

### Reset database
```bash
psql -U postgres -d websitebanhangmini -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
cd /Users/tanphat/Downloads/do_an/be
pnpm run db:migrate
node scripts/import-hybrid-products.js
node scripts/create-admin-user.js
```

## Project Structure

```
do_an/
├── be/                 # Backend (Node.js/Express)
│   ├── src/
│   ├── scripts/
│   ├── .env           # Backend configuration
│   └── package.json
├── fe/                 # Frontend (React/TypeScript)
│   ├── src/
│   ├── .env           # Frontend configuration
│   └── package.json
└── start.sh           # Startup script
```

## Features

- ✅ Full-stack e-commerce platform
- ✅ React + TypeScript frontend
- ✅ Express.js backend
- ✅ PostgreSQL database
- ✅ JWT authentication
- ✅ Stripe payment integration
- ✅ Google Gemini AI chatbot
- ✅ Product catalog with filters
- ✅ Shopping cart & checkout
- ✅ Order management
- ✅ Admin dashboard
- ✅ User reviews & ratings
- ✅ Wishlist functionality

## Technology Stack

**Backend:**
- Node.js 25.x
- Express.js
- Sequelize ORM
- PostgreSQL
- JWT authentication
- Stripe API
- Google Gemini API

**Frontend:**
- React 18
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Ant Design
- Vite (Build tool)

## Notes

- Both servers run in development mode with hot reload
- Database is automatically synced on backend startup
- Sample product data included (11 products, 7 categories)
- Stripe test keys configured
- Gemini API key included for chatbot feature

## Support

If you encounter any issues, check the server logs:
```bash
# Backend logs
tail -f /tmp/backend.log

# Frontend logs
tail -f /tmp/frontend.log
```
