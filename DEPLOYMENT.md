# Dokploy Deployment — Ergenler İnşaat

Bu paketi hazır halde Dokploy paneline (panel.oceanyazilim.com) bağlamak için iki yöntem var. **Yöntem A** en pratik olanı.

---

## Yöntem A — Git Repo + Dokploy (önerilen)

### 1. Projeyi bir Git repoya gönder
GitHub / GitLab / Bitbucket'ta yeni bir özel repo aç (örn. `ergenler-insaat-web`), sonra:

```bash
cd C:\dev\insaat-projesi-website
git init
git add .
git commit -m "Ergenler İnşaat — initial commit"
git branch -M main
git remote add origin git@github.com:KULLANICI/ergenler-insaat-web.git
git push -u origin main
```

### 2. Dokploy panelinde yeni proje
1. **panel.oceanyazilim.com** → giriş yap
2. **Projects** → **Create Project** → ad: `ergenler-insaat`
3. İçinden **Create Service** → **Application** seç
4. Source: **Git** seç
   - Repository URL: az önce oluşturduğun repo
   - Branch: `main`
   - Build Path: `.`
5. Build Type: **Dockerfile** seç (Dockerfile zaten kökte hazır)
6. **Deploy** butonuna bas → container build edilip ayağa kalkar

### 3. Domain ekle
1. Aynı servisin **Domains** sekmesine git
2. **Add Domain** → host alanına `ergenlerinsaatyapi.com`
3. **HTTPS** açık olsun, **Certificate Provider: Let's Encrypt**
4. Container Port: `80`
5. Save → birkaç saniye içinde SSL üretilir

> NOT: DNS A kaydını sunucu IP'sine zaten yönlendirdiniz, doğrudan üretilir.

İkinci kez domain eklemek için aynı yerden `www.ergenlerinsaatyapi.com` ekleyin (host = www, aynı servis).

---

## Yöntem B — Lokal build edip Docker image olarak gönder

Git kullanmak istemiyorsanız, bu CLI'de doğrudan image build edip Dokploy'a yükleyebilirsiniz.

```bash
cd C:\dev\insaat-projesi-website
docker build -t ergenler-insaat:latest .
docker save ergenler-insaat:latest | gzip > ergenler-insaat.tar.gz
```

Sonra panele girip **Docker → Pull/Import** ile bu image'i yükleyin.
(Veya bir registry'ye push edip Dokploy'a registry URL'i verin.)

---

## İçerik güncellemesi sonrası

`tools/data.js` içinde değişiklik yaptınızsa:
- **Yöntem A** kullanıyorsanız → değişikliği commit + push edin, Dokploy otomatik build alır (webhook açıksa) veya panelden **Redeploy** butonuna basın.
- Lokalde test etmek için: `node tools/generate.js` → dosyalar yeniden üretilir.

---

## Doğrulama

Deploy sonrası:

```bash
curl -I https://ergenlerinsaatyapi.com/
curl -I https://ergenlerinsaatyapi.com/hizmetler/villa-insaati.html
curl -I https://ergenlerinsaatyapi.com/sitemap.xml
```

Hepsinden `HTTP/2 200` dönmeli, sertifika **Let's Encrypt R3** olmalı.

---

## Dosya yapısı (deploy paketi)

```
Dockerfile          ← multi-stage build (node → nginx)
nginx.conf          ← gzip, cache, security headers, clean URLs
docker-compose.yml  ← lokal test için
.dockerignore       ← node_modules vs hariç tutar
```
