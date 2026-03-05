FROM node:20-alpine AS base

# Install pnpm
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy workspace files
COPY pnpm-workspace.yaml ../pnpm-workspace.yaml
COPY package.json ../package.json
COPY pnpm-lock.yaml* ../pnpm-lock.yaml

# Copy admin package files
COPY admin/package.json ./

# Install dependencies
RUN pnpm install

# Copy admin source
COPY admin/ ./

# Build
FROM base AS build
RUN pnpm build

# Production
FROM node:20-alpine AS production
WORKDIR /app

RUN npm install -g pnpm

COPY --from=build /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/public ./public

EXPOSE 3000

CMD ["pnpm", "start"]
