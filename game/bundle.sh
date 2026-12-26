#!/bin/sh
set -eu
sed '/^import /d;s/^export //' game/floor.mjs game/motion.mjs >public/party.js
echo ';const offlinePractice=(()=>{' >>public/party.js
sed '/^import /d;s/^export //' game/sim.mjs game/engine.mjs >>public/party.js
cat game/practice.js >>public/party.js
cat game/draw.js game/raster.js game/mesh.js game/ui.js >>public/party.js
node --check public/party.js
zip -jq public/party-kit.zip game/index.html game/server.mjs game/engine.mjs game/floor.mjs game/sim.mjs game/Start.cmd game/README.txt public/*.webp public/*.svg public/party.js public/party.css public/qr.js public/QR-LICENSE.txt
