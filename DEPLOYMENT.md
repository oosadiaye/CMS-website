# VPS Deployment Guide — Salus Trust HMO

Full-stack deployment: React 19 + Vite frontend and Laravel 12 API backend.

## Requirements

- Ubuntu 22.04+
- PHP 8.2+
- MySQL 8.0+
- Node.js 18+
- Nginx
- Composer

---

## 1. Install Server Dependencies

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install nginx mysql-server git curl unzip -y

# PHP 8.2 + extensions
sudo add-apt-repository ppa:ondrej/php -y
sudo apt install php8.2-fpm php8.2-mysql php8.2-mbstring php8.2-xml php8.2-curl php8.2-zip php8.2-gd php8.2-bcmath -y

# Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y
```

---

## 2. Clone the Repository

```bash
cd /var/www
sudo git clone https://github.com/oosadiaye/CMS-website.git salus
sudo chown -R $USER:www-data salus
```

---

## 3. Set Up MySQL

```bash
sudo mysql
```

```sql
CREATE DATABASE salushmo;
CREATE USER 'salus'@'localhost' IDENTIFIED BY 'YourStrongPassword';
GRANT ALL PRIVILEGES ON salushmo.* TO 'salus'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 4. Set Up Laravel Backend

```bash
cd /var/www/salus/salus-api

composer install --no-dev --optimize-autoloader

cp .env.example .env
nano .env
```

Update these values in `.env`:

```env
APP_NAME="Salus Trust API"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api.yourdomain.com
FRONTEND_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=salushmo
DB_USERNAME=salus
DB_PASSWORD=YourStrongPassword

FILESYSTEM_DISK=public

SANCTUM_STATEFUL_DOMAINS=yourdomain.com
CORS_ALLOWED_ORIGINS=https://yourdomain.com
```

Then run:

```bash
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache

sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache
```

---

## 5. Build the React Frontend

```bash
cd /var/www/salus/salus-trust

echo "VITE_API_URL=https://api.yourdomain.com/api" > .env

npm install
npm run build
```

The built files will be in `dist/`.

---

## 6. Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/salus
```

```nginx
# Frontend — yourdomain.com
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/salus/salus-trust/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff2?)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}

# API — api.yourdomain.com
server {
    listen 80;
    server_name api.yourdomain.com;
    root /var/www/salus/salus-api/public;
    index index.php;

    client_max_body_size 10M;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known) {
        deny all;
    }
}
```

Enable the config:

```bash
sudo ln -s /etc/nginx/sites-available/salus /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 7. SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com
```

---

## 8. DNS Setup

Point these A records to your VPS IP address:

| Type | Name | Value |
|------|------|-------|
| A | `yourdomain.com` | Your VPS IP |
| A | `www` | Your VPS IP |
| A | `api` | Your VPS IP |

---

## Post-Deployment Checklist

1. Visit `https://yourdomain.com` — frontend loads
2. Visit `https://api.yourdomain.com/api/posts/published` — API responds with JSON
3. Visit `https://yourdomain.com/admin/login` — admin login works
4. Log in and go to **Settings** to configure SMTP for email delivery
5. Test the contact form and password reset flow

> Replace `yourdomain.com` and `YourStrongPassword` with your actual values throughout.
