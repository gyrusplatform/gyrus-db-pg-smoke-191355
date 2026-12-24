FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server.js migrate.js ./
EXPOSE 8080
CMD ["node","server.js"]
