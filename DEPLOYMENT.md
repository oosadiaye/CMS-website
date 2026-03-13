# Nimtim Global Logistics — Hostinger Deployment Guide

Complete step-by-step guide to deploy this website on Hostinger shared hosting.

---

## Prerequisites

Before you start, make sure you have:

- A Hostinger shared hosting plan (Business or Premium recommended)
- Your domain (nimtimlogistics.com) pointed to Hostinger nameservers
- Node.js installed on your local computer (for building the frontend)
- The project files on your local computer

---

## Step 1: Build the Frontend Locally

You must build the React app on your local computer first. Hostinger shared hosting cannot run Node.js.

### 1a. Set the production API URL

Edit the `.env` file in the project root (NOT inside nimtim-api):

```env
VITE_API_URL=https://nimtimlogistics.com/api
```

### 1b. Build

Open your terminal in the `Nimtim` project folder:

```bash
npm install
npm run build
```

This creates a `dist/` folder containing all the production-ready files:

```
dist/
├── index.html
├── favicon.jpeg
├── logo.jpeg
├── robots.txt
├── sitemap.xml
└── assets/
    ├── index-XXXX.js       (main JS bundle)
    ├── index-XXXX.css      (main CSS)
    ├── about-page-XXXX.js  (lazy-loaded chunks)
    ├── *.woff2              (font files)
    └── ...                  (other chunks)
```

Keep this `dist/` folder ready — you'll upload it in Step 5.

---

## Step 2: Set PHP Version to 8.2

1. Log in to **Hostinger hPanel**
2. Go to **Websites** → click **Dashboard** on your domain
3. In the left sidebar, search for **PHP Configuration** (under Advanced)
4. Set the PHP version to **PHP 8.2** (or higher)
5. Click **Update**

> Laravel 12 requires PHP 8.2 minimum. If you don't see 8.2, contact Hostinger support.

---

## Step 3: Create the MySQL Database

1. In hPanel, go to **Databases** → **MySQL Databases**
2. Create a new database:
   - Database name: `nimtim_db` (Hostinger will prefix it, e.g., `u123456789_nimtim_db`)
   - Username: `nimtim_user` (Hostinger will prefix it, e.g., `u123456789_nimtim_user`)
   - Password: create a strong password
3. **Write down these 3 values** — you'll need them for Laravel's `.env`

---

## Step 4: Enable SSH Access

1. In hPanel, go to **Advanced** → **SSH Access**
2. Click **Enable**
3. Note the SSH connection details:
   - Host: `ssh.nimtimlogistics.com` (or the IP shown)
   - Port: `65002` (Hostinger's default SSH port)
   - Username: (shown in hPanel)
4. Connect from your terminal:

```bash
ssh -p 65002 u123456789@ssh.nimtimlogistics.com
```

Enter your hosting password when prompted. You should now be in your home directory (`/home/u123456789/`).

---

## Step 5: Upload the Laravel Backend

### 5a. Upload via File Manager or FTP

Upload the entire `nimtim-api` folder to your **home directory** (NOT inside public_html).

**Using hPanel File Manager:**
1. Go to **Files** → **File Manager**
2. Navigate to the home directory `/home/u123456789/` (or just `/`)
3. Upload `nimtim-api` folder here

**Using FTP/SFTP** (for large uploads):
1. In hPanel, go to **Files** → **FTP Accounts**
2. Use FileZilla or WinSCP with the FTP credentials
3. Upload `nimtim-api` to the root `/home/u123456789/`

> **Important:** Do NOT upload `nimtim-api/vendor/` folder. We'll install it on the server via Composer.

Your home directory should look like:

```
/home/u123456789/
├── domains/
├── public_html/          ← website root (we'll add frontend here)
├── nimtim-api/           ← Laravel backend
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── routes/
│   ├── storage/
│   ├── artisan
│   ├── composer.json
│   └── ...
└── ...
```

### 5b. Install Composer Dependencies via SSH

Connect via SSH and run:

```bash
cd ~/nimtim-api
composer install --optimize-autoloader --no-dev
```

> Hostinger shared hosting comes with Composer pre-installed.

### 5c. Configure Laravel `.env`

Create/edit the `.env` file in nimtim-api:

```bash
cd ~/nimtim-api
nano .env
```

Paste this (replace the values with your actual database credentials from Step 3):

```env
APP_NAME="Nimtim Global Logistics"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://nimtimlogistics.com

APP_LOCALE=en
APP_FALLBACK_LOCALE=en

BCRYPT_ROUNDS=12

LOG_CHANNEL=stack
LOG_STACK=single
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=u123456789_nimtim_db
DB_USERNAME=u123456789_nimtim_user
DB_PASSWORD=your_strong_password_here

SESSION_DRIVER=database
SESSION_LIFETIME=120

FILESYSTEM_DISK=public
QUEUE_CONNECTION=sync

CACHE_STORE=file

SANCTUM_STATEFUL_DOMAINS=nimtimlogistics.com,www.nimtimlogistics.com
```

Save and exit (`Ctrl+X`, then `Y`, then `Enter`).

### 5d. Generate App Key and Run Migrations

```bash
cd ~/nimtim-api

# Generate the application key
php artisan key:generate

# Run database migrations
php artisan migrate --force

# Seed default admin user and site settings
php artisan db:seed --force
```

### 5e. Fix the Storage Symlink for Hostinger

Hostinger uses `public_html` instead of Laravel's default `public`. We need to update the symlink path.

Edit `config/filesystems.php`:

```bash
nano ~/nimtim-api/config/filesystems.php
```

Find the `links` array (near the bottom) and change it to:

```php
'links' => [
    base_path('../public_html/storage') => storage_path('app/public'),
],
```

Save and exit. Then create the symlink:

```bash
php artisan storage:link
```

### 5f. Set Directory Permissions

```bash
chmod -R 775 ~/nimtim-api/storage
chmod -R 775 ~/nimtim-api/bootstrap/cache
```

### 5g. Cache Configuration for Production

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## Step 6: Upload the React Frontend

### 6a. Upload dist/ contents to public_html

Upload the **contents of** the `dist/` folder (that you built in Step 1) into `public_html/`.

**Using hPanel File Manager:**
1. Go to **Files** → **File Manager**
2. Navigate to `public_html/`
3. Delete any existing default files (index.html, .htaccess, etc.)
4. Upload everything from your local `dist/` folder

After upload, `public_html/` should contain:

```
public_html/
├── index.html              ← React entry point
├── favicon.jpeg
├── logo.jpeg
├── robots.txt
├── sitemap.xml
├── favicon.svg
├── assets/                 ← JS, CSS, and font files
│   ├── index-XXXX.js
│   ├── index-XXXX.css
│   ├── about-page-XXXX.js
│   ├── blog-page-XXXX.js
│   └── ... (other chunks and font files)
└── api/                    ← we'll create this next
```

---

## Step 7: Connect the API to public_html

This is the critical step. The React frontend calls `/api/*` endpoints, so we need `public_html/api/` to route requests to the Laravel backend.

### 7a. Create the api/ directory

Via SSH:

```bash
mkdir ~/public_html/api
```

### 7b. Create the API entry point

Create `public_html/api/index.php`:

```bash
nano ~/public_html/api/index.php
```

Paste this:

```php
<?php

/**
 * Nimtim API Entry Point
 * Routes all /api/* requests to the Laravel backend
 */

define('LARAVEL_START', microtime(true));

// Determine the base path of the Laravel installation
$laravelBase = dirname(__DIR__, 2) . '/nimtim-api';

// Register the Composer autoloader
require $laravelBase . '/vendor/autoload.php';

// Bootstrap Laravel
$app = require_once $laravelBase . '/bootstrap/app.php';

// Run the application
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
);

$response->send();

$kernel->terminate($request, $response);
```

Save and exit.

### 7c. Create the API .htaccess

Create `public_html/api/.htaccess`:

```bash
nano ~/public_html/api/.htaccess
```

Paste this:

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    # Redirect Trailing Slashes If Not A Folder
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    # Send Requests To Front Controller
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
```

Save and exit.

---

## Step 8: Configure SPA Routing

React Router needs all non-file, non-API URLs to serve `index.html`.

Create/edit `public_html/.htaccess`:

```bash
nano ~/public_html/.htaccess
```

Paste this:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /

    # Force HTTPS
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

    # Don't touch API requests — let api/.htaccess handle them
    RewriteRule ^api/ - [L]

    # Don't touch storage requests
    RewriteRule ^storage/ - [L]

    # Don't rewrite existing files (JS, CSS, images, fonts)
    RewriteCond %{REQUEST_FILENAME} -f
    RewriteRule ^ - [L]

    # Don't rewrite existing directories
    RewriteCond %{REQUEST_FILENAME} -d
    RewriteRule ^ - [L]

    # Everything else → React app (SPA routing)
    RewriteRule ^ index.html [L]
</IfModule>

# Enable Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json text/xml application/xml text/javascript image/svg+xml
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType font/woff2 "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/svg+xml "access plus 1 month"
</IfModule>
```

Save and exit.

---

## Step 9: Enable SSL (HTTPS)

1. In hPanel, go to **Security** → **SSL**
2. Hostinger provides free SSL. Click **Install** for your domain
3. Wait a few minutes for the certificate to be issued
4. Verify by visiting `https://nimtimlogistics.com`

> The `.htaccess` we created in Step 8 already forces HTTPS redirects.

---

## Step 10: Test Everything

### Test the website

Open `https://nimtimlogistics.com` in your browser. You should see the homepage.

### Test navigation

Click through all pages — Home, About, Services, Tracking, Contact. Each should load without a full page refresh.

### Test the API

Open `https://nimtimlogistics.com/api/settings` in your browser. You should see a JSON response with site settings.

### Test admin login

1. Go to `https://nimtimlogistics.com/admin`
2. Log in with:
   - Email: `admin@nimtimlogistics.com`
   - Password: `NimtimAdmin2024!`
3. **Immediately change this password** via Admin Panel → Change Password

### Test contact form

1. Go to the Contact page
2. Fill in and submit the form
3. Check Admin Panel → Submissions to verify it was received

### Test image upload

1. In admin panel, go to Blog Posts → Create New
2. Try uploading an image (under 2MB)
3. Verify the image preview appears

---

## Complete File Structure on Hostinger

After deployment, your Hostinger file structure should look like this:

```
/home/u123456789/
│
├── nimtim-api/                     ← Laravel backend (OUTSIDE public_html)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/        ← API controllers
│   │   │   └── Middleware/
│   │   └── Models/
│   ├── bootstrap/
│   │   └── cache/                  ← must be writable (775)
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php
│   ├── storage/                    ← must be writable (775)
│   │   ├── app/public/             ← uploaded images stored here
│   │   ├── framework/
│   │   └── logs/
│   ├── vendor/                     ← installed via composer
│   ├── .env                        ← production environment config
│   ├── artisan
│   └── composer.json
│
└── public_html/                    ← website root (served by Apache)
    ├── index.html                  ← React SPA entry point
    ├── .htaccess                   ← SPA routing + HTTPS + caching
    ├── favicon.jpeg
    ├── logo.jpeg
    ├── robots.txt
    ├── sitemap.xml
    ├── assets/                     ← Vite build output (JS, CSS, fonts)
    │   ├── index-XXXX.js
    │   ├── index-XXXX.css
    │   ├── about-page-XXXX.js
    │   ├── blog-page-XXXX.js
    │   ├── admin-layout-XXXX.js
    │   ├── montserrat-latin-*.woff2
    │   ├── red-hat-display-*.woff2
    │   └── ...
    ├── storage/                    ← symlink → nimtim-api/storage/app/public
    └── api/                        ← Laravel API proxy
        ├── index.php               ← custom entry point → nimtim-api
        └── .htaccess               ← routes all API requests to index.php
```

---

## Default Admin Credentials

| Field | Value |
|-------|-------|
| URL | `https://nimtimlogistics.com/admin` |
| Email | `admin@nimtimlogistics.com` |
| Password | `NimtimAdmin2024!` |
| Role | Super Admin |

**Change the password immediately after first login.**

---

## Environment Variables Reference

### Frontend `.env` (local machine, before building)

| Variable | Value |
|----------|-------|
| `VITE_API_URL` | `https://nimtimlogistics.com/api` |

### Backend `nimtim-api/.env` (on Hostinger)

| Variable | Value |
|----------|-------|
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_URL` | `https://nimtimlogistics.com` |
| `DB_CONNECTION` | `mysql` |
| `DB_HOST` | `localhost` |
| `DB_PORT` | `3306` |
| `DB_DATABASE` | `u123456789_nimtim_db` |
| `DB_USERNAME` | `u123456789_nimtim_user` |
| `DB_PASSWORD` | (your password) |
| `FILESYSTEM_DISK` | `public` |
| `CACHE_STORE` | `file` |
| `QUEUE_CONNECTION` | `sync` |
| `SANCTUM_STATEFUL_DOMAINS` | `nimtimlogistics.com,www.nimtimlogistics.com` |

---

## Updating the Website After Changes

When you make changes to the code and need to redeploy:

### Frontend changes (React)

```bash
# 1. Build locally
cd Nimtim
npm run build

# 2. Upload dist/ contents to public_html/ via File Manager or FTP
#    (overwrite existing files)
```

### Backend changes (Laravel)

```bash
# 1. Upload changed files to nimtim-api/ via File Manager or FTP
# 2. SSH into Hostinger and run:
cd ~/nimtim-api
composer install --optimize-autoloader --no-dev   # only if composer.json changed
php artisan migrate --force                        # only if new migrations
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## Maintenance Commands (via SSH)

```bash
# Connect to Hostinger
ssh -p 65002 u123456789@ssh.nimtimlogistics.com

# Navigate to Laravel
cd ~/nimtim-api

# Clear all caches
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Rebuild caches for production
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Run new migrations
php artisan migrate --force

# Check logs for errors
tail -50 storage/logs/laravel.log

# Check application health
curl https://nimtimlogistics.com/api/settings
```

---

## Troubleshooting

| Problem | Cause | Solution |
|---------|-------|----------|
| Blank page on homepage | JavaScript not loading | Check `public_html/assets/` has all JS/CSS files |
| Pages 404 on refresh | SPA routing broken | Check `public_html/.htaccess` exists and has the rewrite rules |
| API returns 404 | API not connected | Check `public_html/api/index.php` exists and paths are correct |
| API returns 500 | Laravel error | SSH in and check `~/nimtim-api/storage/logs/laravel.log` |
| "Request failed" on login | Wrong API URL | Rebuild frontend with correct `VITE_API_URL` |
| CORS errors in console | Domain mismatch | Check `SANCTUM_STATEFUL_DOMAINS` in Laravel `.env` |
| Images not uploading | Storage not writable | Run `chmod -R 775 ~/nimtim-api/storage` |
| Uploaded images not showing | Storage link broken | Check `public_html/storage` symlink exists. Re-run `php artisan storage:link` |
| Admin changes not reflecting | Old cache | Run `php artisan cache:clear` via SSH |
| Database connection refused | Wrong credentials | Double-check `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` in `.env` — remember Hostinger prefixes them |
| "Class not found" error | Vendor missing | Run `composer install --optimize-autoloader --no-dev` |
| Site loads but looks broken | CSS missing | Ensure `public_html/assets/index-XXXX.css` was uploaded |
| SSL not working | Certificate not installed | Go to hPanel → Security → SSL and install the free certificate |

---

## Post-Deployment Checklist

- [ ] PHP version set to 8.2+ in hPanel
- [ ] MySQL database created with credentials noted
- [ ] `nimtim-api/` uploaded to home directory (outside public_html)
- [ ] `composer install` run via SSH
- [ ] Laravel `.env` configured with database credentials
- [ ] `php artisan key:generate` run
- [ ] `php artisan migrate --force` run
- [ ] `php artisan db:seed --force` run
- [ ] `php artisan storage:link` run
- [ ] Production caches built (`config:cache`, `route:cache`, `view:cache`)
- [ ] Storage and bootstrap/cache permissions set to 775
- [ ] `dist/` contents uploaded to `public_html/`
- [ ] `public_html/api/index.php` created with correct Laravel path
- [ ] `public_html/api/.htaccess` created
- [ ] `public_html/.htaccess` created with SPA routing + HTTPS
- [ ] SSL certificate installed via hPanel
- [ ] Homepage loads at `https://nimtimlogistics.com`
- [ ] All pages work on refresh (SPA routing)
- [ ] API responds at `https://nimtimlogistics.com/api/settings`
- [ ] Admin login works at `https://nimtimlogistics.com/admin`
- [ ] Default admin password changed
- [ ] Contact form submission works
- [ ] Image upload works from admin panel
