FROM node:24-alphine as build
WORKDIR /app
RUN corepack enable
COPY package*.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . . 
RUN pnpm run build

#ETAPA 2
FROM node:24-alphine as production
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/main.js"]