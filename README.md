# Trail Spawner Reset Add-on

A Minecraft Bedrock Edition behavior pack add-on that gives every moving player a flame particle trail behind them and automatically resets all trail spawner state (timers and stored player positions) every 5 minutes, announcing the reset to all players with an action bar message and a chat message. The trail spawner runs continuously in the background using the Bedrock scripting API, tracking each player's position so that particles only spawn when a player is actually moving, and clearing all cached movement data on the 5-minute reset cycle.

## Install

1. Open the packed `.mcaddon` file on a device running Minecraft Bedrock Edition. The behavior pack installs automatically.
2. Create or edit a world and enable the "Trail Spawner Reset" behavior pack under Behavior Packs.
3. Make sure scripts are allowed in the world. On some game versions you may need to enable the Beta APIs experiment for the script module to run.
4. Load the world. The add-on starts working immediately, no commands or setup needed.

## Use

- Once the world is running, walk around: flame particles appear behind you roughly every 4 ticks (a few times per second) as long as you move more than 0.1 blocks.
- Stand still and no particles spawn, saving resources.
- Every 5 minutes the trail spawner state is fully reset: the timer and all stored player positions are cleared. Every online player sees "Trail spawners reset!" on their action bar and the chat shows "Trail spawners have been reset."
- The cycle then restarts automatically; no player action is required.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/09ca3e90-c5a6-4b89-829a-34fc695b9dfa?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=09ca3e90-c5a6-4b89-829a-34fc695b9dfa
