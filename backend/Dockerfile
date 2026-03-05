FROM node:20-alpine AS base

# Install pnpm
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy workspace files
COPY pnpm-workspace.yaml ../pnpm-workspace.yaml
COPY package.json ../package.json
COPY pnpm-lock.yaml* ../pnpm-lock.yaml

# Copy backend package files
COPY backend/package.json ./

# Install dependencies
RUN pnpm install

# Copy backend source
COPY backend/ ./

# Generate Prisma Client
RUN pnpm prisma:generate

# Build
FROM base AS build
RUN pnpm build

# Production
FROM node:20-alpine AS production
WORKDIR /app

RUN npm install -g pnpm

COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/prisma ./prisma

EXPOSE 3000

CMD ["pnpm", "start:prod"]
