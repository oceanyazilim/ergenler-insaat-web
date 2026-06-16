# ============================================================
# Ergenler İnşaat — Static site (Nginx)
# Build:  HTML pages are regenerated from tools/data.js
# Runtime: tiny nginx:alpine image serving the generated site
# ============================================================

# ---- Build stage ----
FROM node:20-alpine AS builder
WORKDIR /app
COPY tools ./tools
COPY assets ./assets
COPY css ./css
COPY js ./js
RUN node tools/generate.js && \
    mkdir -p /out && \
    cp -r index.html hakkimizda.html hizmetler.html projeler.html iletisim.html 404.html sitemap.xml robots.txt /out/ && \
    cp -r hizmetler projeler css js assets /out/

# ---- Runtime stage ----
FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /out /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/ >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
