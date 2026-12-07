import { world, system } from "@minecraft/server";

const RESET_INTERVAL_TICKS = 20 * 60 * 5; // 5 minutes
const TRAIL_PARTICLE = "minecraft:basic_flame_particle";
const TRAIL_SPACING_TICKS = 4; // spawn a trail puff every 4 ticks while moving
const MOVE_THRESHOLD = 0.1; // minimum movement to count as walking

let ticksSinceReset = 0;
let trailTickCounter = 0;
const lastPositions = new Map(); // playerId -> {x, y, z}

function resetTrails() {
  ticksSinceReset = 0;
  trailTickCounter = 0;
  lastPositions.clear();
  for (const player of world.getAllPlayers()) {
    try {
      player.onScreenDisplay.setActionBar("Trail spawners reset!");
    } catch (e) {
      // player may have left, ignore
    }
  }
  world.sendMessage("Trail spawners have been reset.");
}

system.runInterval(() => {
  ticksSinceReset++;
  if (ticksSinceReset >= RESET_INTERVAL_TICKS) {
    resetTrails();
    return;
  }

  trailTickCounter++;
  if (trailTickCounter < TRAIL_SPACING_TICKS) return;
  trailTickCounter = 0;

  for (const player of world.getAllPlayers()) {
    try {
      const pos = player.location;
      const prev = lastPositions.get(player.id);
      lastPositions.set(player.id, { x: pos.x, y: pos.y, z: pos.z });

      if (prev) {
        const dx = pos.x - prev.x;
        const dy = pos.y - prev.y;
        const dz = pos.z - prev.z;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < MOVE_THRESHOLD) continue;
      }

      player.dimension.spawnParticle(TRAIL_PARTICLE, {
        x: pos.x,
        y: pos.y + 0.2,
        z: pos.z
      });
    } catch (e) {
      // skip players that cannot be processed this tick
    }
  }
}, 1);
