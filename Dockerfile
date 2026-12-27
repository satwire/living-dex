# Sprites that are not in the repository
FROM node:26-alpine AS sprites
WORKDIR /app
COPY package.json ./
COPY data ./data
COPY scripts/fetch-sprites.js ./scripts/
COPY public/sprites ./public/sprites
RUN node scripts/fetch-sprites.js

FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json ./
# Drop npm after the install because it bundles vulnerable packages
RUN npm ci --omit=dev \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
COPY data ./data
COPY public ./public
COPY --from=sprites /app/public/sprites ./public/sprites
COPY src ./src
USER node
CMD ["node", "src/server.js"]
