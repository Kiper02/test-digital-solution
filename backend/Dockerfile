FROM node:20-alpine

WORKDIR /app
COPY backend/package.json backend/yarn.lock ./
COPY backend/loadData.sh ./
RUN yarn install --frozen-lockfile --production

COPY backend/dist ./dist
COPY backend/prisma ./prisma
RUN apk add --no-cache curl postgresql-client
RUN npx prisma generate

EXPOSE 5000
HEALTHCHECK --interval=5s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/health || exit 1

CMD ["sh", "-c", "while ! pg_isready -h db -U admin; do sleep 1; done && \
     npx prisma db push && \
     (node dist/server.js &) && \
     sleep 2 && \
     sh ./loadData.sh && \
     fg %1"]