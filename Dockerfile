FROM nginx:alpine
COPY index.html styles.css engine.js app.js /usr/share/nginx/html/
EXPOSE 80
