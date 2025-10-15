FROM node:18-alpine
WORKDIR /app
COPY package.json tsconfig.base.json ./
COPY apps/web/package.json apps/web/tsconfig.json apps/web/vite.config.ts ./apps/web/
RUN npm install
COPY apps/web ./apps/web
WORKDIR /app/apps/web
RUN npm run build || true
EXPOSE 5173
CMD ["npm", "run", "dev"]