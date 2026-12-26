FROM node:24-bookworm-slim
WORKDIR /app
RUN mkdir -p /app/data && chown node:node /app/data
COPY source/game/engine.mjs source/game/sim.mjs source/game/floor.mjs source/game/index.html ./source/game/
COPY source/public/ ./source/public/
COPY source/drizzle/0000_cooing_phil_sheldon.sql ./source/drizzle/
COPY selfhost/server.mjs selfhost/test.mjs ./selfhost/
ENV HOST=0.0.0.0 PORT=8080 PARTY_DB=/app/data/rooms.sqlite
USER node
EXPOSE 8080
CMD ["node", "selfhost/server.mjs"]
