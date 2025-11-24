<VirtualHost *:80>
    ServerName segpublica.muniquintero.cl
    Redirect permanent / https://segpublica.muniquintero.cl/
</VirtualHost>

<IfModule mod_ssl.c>
<VirtualHost *:443>
    ServerName segpublica.muniquintero.cl
    DocumentRoot /var/www/segpublica

    SSLEngine on
    SSLCertificateFile /etc/letsencrypt/live/segpublica.muniquintero.cl/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/segpublica.muniquintero.cl/privkey.pem

    <Directory /var/www/segpublica>
        AllowOverride All
        Require all granted
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>

    ProxyPass /api http://localhost:4000/api
    ProxyPassReverse /api http://localhost:4000/api
</VirtualHost>
</IfModule>
