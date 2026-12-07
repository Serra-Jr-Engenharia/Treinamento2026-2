FROM node:24.21.0 AS build

COPY src /app/src
COPY package.json /app
COPY prisma7.config.ts /app
COPY prisma /app/prisma

WORKDIR /app

RUN npm install
RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "run", "serve"]
