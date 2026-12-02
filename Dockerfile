FROM node:20-alpine AS build

WORKDIR /app

COPY packege*.json ./
COPY . . 

RUN npm install

EXPOSE 3000

CMD ["node", "dist/main.js"]