FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm@10.34.6 && pnpm install --frozen-lockfile --ignore-scripts
COPY *.mjs ./
COPY src ./src
RUN node build.mjs

FROM node:24-bookworm-slim
WORKDIR /app
COPY --from=build /app/*.mjs ./
COPY --from=build /app/offline ./offline
COPY --from=build /app/node_modules/@servicenow/aiux/public/icons/circle-close.svg ./node_modules/@servicenow/aiux/public/icons/circle-close.svg
USER node
ENV CONTAINER_LISTEN=1
CMD ["node","serve.mjs"]
