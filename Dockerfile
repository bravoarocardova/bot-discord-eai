# ===== BUILD STAGE =====
FROM node:lts-alpine3.22 AS builder

WORKDIR /app

COPY package*.json .
RUN npm ci

COPY . .
RUN npm run build

# ===== RUN STAGE =====
FROM node:lts-alpine3.22

WORKDIR /app

COPY package*.json .
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production

CMD [ "npm", "start" ]