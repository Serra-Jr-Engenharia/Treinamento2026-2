# ---------- Build ----------
FROM node:20-alpine AS build
WORKDIR /Api
RUN apk add --no-cache openssl

COPY package*.json ./
COPY prisma ./prisma
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build


EXPOSE 3333
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/server.js"]