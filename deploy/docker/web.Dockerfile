FROM node:22-alpine AS builder

WORKDIR /workspace
COPY package.json package-lock.json ./
COPY apps/ops-support-copilot/package.json ./apps/ops-support-copilot/package.json
COPY apps/ops-support-copilot-e2e/package.json ./apps/ops-support-copilot-e2e/package.json
RUN npm ci

COPY . .
RUN npm run build --workspace=@ops-support-copilot/ops-support-copilot

FROM node:22-alpine AS runner

ENV NODE_ENV=production
WORKDIR /app

COPY --from=builder /workspace/apps/ops-support-copilot/.next/standalone ./
COPY --from=builder /workspace/apps/ops-support-copilot/.next/static ./apps/ops-support-copilot/.next/static
COPY --from=builder /workspace/apps/ops-support-copilot/public ./apps/ops-support-copilot/public

EXPOSE 3000

CMD ["node", "apps/ops-support-copilot/server.js"]
