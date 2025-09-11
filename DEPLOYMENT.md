# Deployment Guide

## Railway Deployment

### Prerequisites
- A Railway account
- This repository connected to Railway

### Deployment Steps

1. **Create a new Railway project**
   - Go to https://railway.app/new
   - Select "Deploy from GitHub repo"
   - Choose this repository

2. **Railway will automatically:**
   - Detect this is a Node.js project
   - Provision a PostgreSQL database
   - Set the `DATABASE_URL` environment variable automatically

3. **Set required environment variables:**
   ```bash
   JWT_SECRET=your-super-secret-jwt-key-here
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-url.com
   ```

4. **Railway will automatically:**
   - Build the project using Nixpacks
   - Start the application with `npm start`

### Environment Variables

Railway automatically provides:
- `DATABASE_URL` - PostgreSQL connection string

You must manually set:
- `JWT_SECRET` - Cryptographically secure secret key
- `NODE_ENV` - Should be "production"
- `FRONTEND_URL` - Your frontend application URL

### Troubleshooting

If you encounter database connection issues:
1. Ensure `DATABASE_URL` is set by Railway
2. Check that your PostgreSQL database is provisioned
3. Verify that the database is not blocked by any firewall rules

If you see SQLite-related errors:
- The application should not be falling back to SQLite in production
- Ensure PostgreSQL environment variables are properly configured