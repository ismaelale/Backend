# ETAPA 1: Build
FROM node:24-alpine AS build
WORKDIR /app
RUN apk add --no-cache python3 make g++
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

# ETAPA 2: Producción
FROM node:24-alpine AS production
WORKDIR /app
RUN apk add --no-cache python3 make g++
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile

# Copiar compilado y carpeta de fuentes para pdfmake
COPY --from=build /app/dist ./dist
COPY --from=build /app/Fonts ./Fonts

EXPOSE 3000
CMD ["node", "dist/main.js"]