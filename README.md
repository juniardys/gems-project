# GEMS Project oleh Juniardy Setiowidayoga
Proyek ini diimplementasikan untuk melakukan perhitungan menggunakan metode **BOQ Cost Weighted Progress**.

## Requirements
- PHP 8.2
- Composer
- Node.js v22+
- MySQL v8+

## Lokal Development

### 1. Pastikan sudah install semua requirements
- PHP: https://www.php.net/downloads.php
- Composer: https://getcomposer.org/download/
- Node.js: https://nodejs.org/en/download/
- MySQL: https://dev.mysql.com/downloads/mysql/

### 2. Clone Project
```bash
git clone <repository-url>
```

### 3. Setup Environment Variable
```bash
cp .env.example .env
```
Lengkapi environment variable berikut untuk database MySQL
```bash
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=gems
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Install Project Dependencies
```bash
composer install
npm install
```

### 5. Generate Laravel Application Key
```bash
php artisan key:generate
```

### 6. Database Migration
```bash
php artisan migrate
```

### 7. Seed Database
```bash
php artisan db:seed
```

### 8. Generate Wayfinder
```bash
php artisan wayfinder:generate --with-form
```

### 9. Run Project
```bash
composer run dev
```

## Author
Juniardy Setiowidayoga
[Github](https://github.com/juniardys)
[LinkedIn](https://www.linkedin.com/in/juuns99)