# --- Stage 1: Base & Dependencies ---
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
# We use 'npm install' so we have devDeps for development
RUN npm install

# --- Stage 2: Development (Target this for Compose) ---
FROM base AS development
ENV NODE_ENV=development
# We don't COPY . . here because Docker Compose will mount your local files.
# This keeps the image lightweight and avoids stale code.
COPY . .
RUN npx prisma generate

# The command is usually handled by compose, but we can set a default
CMD ["npm", "run", "dev"]

# --- Stage 3: Builder (Production Only) ---
FROM base AS builder
WORKDIR /app
COPY . .
RUN npx prisma generate
RUN npm run build

# --- Stage 4: Runner (Production Only) ---
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

# Only pull the standalone output from the builder
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]