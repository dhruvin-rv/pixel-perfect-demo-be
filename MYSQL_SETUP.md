# MySQL Setup for Eugen Backend

This project is now configured with MySQL database using TypeORM and NestJS.

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server (8.0 or higher) installed locally
- npm or yarn

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Install and Setup MySQL

#### On macOS (using Homebrew):
```bash
brew install mysql
brew services start mysql
mysql_secure_installation
```

#### On Ubuntu/Debian:
```bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

#### On Windows:
Download and install MySQL from [mysql.com](https://dev.mysql.com/downloads/mysql/)

### 3. Create Database
```bash
mysql -u root -p
CREATE DATABASE eugen_db;
exit
```

### 4. Environment Configuration
Update the `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_DATABASE=eugen_db
```

### 5. Start the Application
```bash
npm run start:dev
```

## Database Management

### Direct MySQL Access
```bash
mysql -u root -p eugen_db
```

## Project Structure

- `src/config/database.config.ts` - Database configuration
- `src/entities/` - TypeORM entities
- `.env` - Environment variables

## Features

- ✅ TypeORM integration
- ✅ Environment-based configuration
- ✅ Local MySQL setup
- ✅ Sample User entity
- ✅ Auto-synchronization in development mode

## Next Steps

1. Create your own entities in `src/entities/`
2. Create services and controllers for your business logic
3. Set up migrations for production deployments
4. Configure proper environment variables for different stages

## Troubleshooting

### Database Connection Issues
- Ensure MySQL service is running: `brew services list | grep mysql` (macOS) or `sudo systemctl status mysql` (Linux)
- Check if port 3306 is available: `lsof -i :3306`
- Verify environment variables in `.env`
- Test connection: `mysql -u root -p -h localhost`

### TypeORM Issues
- Check entity imports in `app.module.ts`
- Ensure entities are in the correct directory structure
- Verify database schema matches entity definitions
