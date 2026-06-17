// ==================== TURRET DATA (100+ turrets) ====================
export const TURRET_CATEGORIES = [
  { id: 'laser', name: 'Laser', color: '#00d4ff', icon: '⚡' },
  { id: 'plasma', name: 'Plasma', color: '#ff00aa', icon: '🔮' },
  { id: 'tesla', name: 'Tesla', color: '#aa00ff', icon: '⚛' },
  { id: 'cryo', name: 'Cryo', color: '#00ffff', icon: '❄' },
  { id: 'void', name: 'Void', color: '#8800ff', icon: '🌀' },
  { id: 'nano', name: 'Nano', color: '#00ff88', icon: '🧬' },
  { id: 'fire', name: 'Inferno', color: '#ff4400', icon: '🔥' },
  { id: 'sonic', name: 'Sonic', color: '#ffaa00', icon: '🔊' },
  { id: 'gravity', name: 'Gravity', color: '#6600ff', icon: '🌐' },
  { id: 'quantum', name: 'Quantum', color: '#ff66ff', icon: '✨' },
];

function generateTurrets() {
  const turrets = [];
  const rarities = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
  const rarityColors = { common: '#8899aa', uncommon: '#00cc66', rare: '#0088ff', epic: '#aa00ff', legendary: '#ffaa00', mythic: '#ff0066' };
  
  const turretDefs = [
    // LASER (1-10)
    { id: 1, name: 'Pulse Laser', cat: 'laser', rarity: 'common', dmg: 10, rate: 0.8, range: 5, cost: 50, desc: 'Basic pulse laser with steady damage', special: 'Piercing Shot', specialDesc: 'Every 5th shot pierces through 2 enemies' },
    { id: 2, name: 'Twin Beam', cat: 'laser', rarity: 'common', dmg: 8, rate: 1.2, range: 4, cost: 60, desc: 'Dual laser beams for fast attacks', special: 'Split Fire', specialDesc: 'Fires at 2 targets simultaneously' },
    { id: 3, name: 'Sniper Laser', cat: 'laser', rarity: 'uncommon', dmg: 45, rate: 0.2, range: 10, cost: 120, desc: 'Long range precision laser', special: 'Critical Strike', specialDesc: '25% chance for 3x damage' },
    { id: 4, name: 'Scatter Laser', cat: 'laser', rarity: 'uncommon', dmg: 6, rate: 2.0, range: 3, cost: 80, desc: 'Rapid fire scatter pattern', special: 'Overload', specialDesc: 'Occasionally fires a burst of 8 beams' },
    { id: 5, name: 'Prism Tower', cat: 'laser', rarity: 'rare', dmg: 25, rate: 0.6, range: 6, cost: 200, desc: 'Refracts beam to hit nearby enemies', special: 'Chain Refraction', specialDesc: 'Beam bounces to 4 additional targets' },
    { id: 6, name: 'Death Ray', cat: 'laser', rarity: 'epic', dmg: 100, rate: 0.1, range: 12, cost: 500, desc: 'Devastating focused energy beam', special: 'Annihilate', specialDesc: 'Charges for 3s then deals 500% dmg to boss' },
    { id: 7, name: 'Photon Cascade', cat: 'laser', rarity: 'epic', dmg: 35, rate: 1.0, range: 7, cost: 400, desc: 'Cascading photon bursts', special: 'Photon Storm', specialDesc: 'Creates expanding ring of photons every 10s' },
    { id: 8, name: 'Solar Flare', cat: 'laser', rarity: 'legendary', dmg: 60, rate: 0.8, range: 8, cost: 800, desc: 'Harnesses solar energy for massive damage', special: 'Supernova', specialDesc: 'Explodes dealing AoE damage in huge radius' },
    { id: 9, name: 'Omega Beam', cat: 'laser', rarity: 'legendary', dmg: 80, rate: 0.5, range: 15, cost: 1200, desc: 'Ultimate laser technology', special: 'Omega Protocol', specialDesc: 'Locks onto strongest enemy, damage ramps up 10%/s' },
    { id: 10, name: 'Celestial Ray', cat: 'laser', rarity: 'mythic', dmg: 150, rate: 0.3, range: 20, cost: 2000, desc: 'Orbital strike from the heavens', special: 'Divine Judgment', specialDesc: 'Calls orbital strike dealing 2000 dmg in area' },
    
    // PLASMA (11-20)
    { id: 11, name: 'Plasma Bolt', cat: 'plasma', rarity: 'common', dmg: 12, rate: 0.7, range: 5, cost: 55, desc: 'Standard plasma projectile', special: 'Plasma Burn', specialDesc: 'Applies burn dealing 5 dmg/s for 3s' },
    { id: 12, name: 'Plasma Spreader', cat: 'plasma', rarity: 'common', dmg: 8, rate: 0.9, range: 4, cost: 65, desc: 'Wide plasma spray pattern', special: 'Melt', specialDesc: 'Reduces enemy armor by 10%' },
    { id: 13, name: 'Plasma Cannon', cat: 'plasma', rarity: 'uncommon', dmg: 30, rate: 0.4, range: 6, cost: 150, desc: 'Heavy plasma explosive rounds', special: 'Splash Damage', specialDesc: 'Deals 50% damage in 2-unit radius' },
    { id: 14, name: 'Ion Storm', cat: 'plasma', rarity: 'uncommon', dmg: 15, rate: 0.8, range: 5, cost: 130, desc: 'Ionized plasma cloud generator', special: 'Ion Field', specialDesc: 'Creates slowing field that deals damage over time' },
    { id: 15, name: 'Plasma Vortex', cat: 'plasma', rarity: 'rare', dmg: 40, rate: 0.5, range: 7, cost: 250, desc: 'Spinning plasma vortex launcher', special: 'Vortex Pull', specialDesc: 'Pulls enemies toward center, stacking damage' },
    { id: 16, name: 'Fusion Core', cat: 'plasma', rarity: 'rare', dmg: 50, rate: 0.3, range: 4, cost: 300, desc: 'Compact fusion reactor turret', special: 'Meltdown', specialDesc: 'Overloads dealing massive AoE but disables 5s' },
    { id: 17, name: 'Star Forge', cat: 'plasma', rarity: 'epic', dmg: 65, rate: 0.6, range: 8, cost: 450, desc: 'Forges mini-stars as projectiles', special: 'Stellar Impact', specialDesc: 'Mini-stars explode on impact creating fire patches' },
    { id: 18, name: 'Plasma Hydra', cat: 'plasma', rarity: 'epic', dmg: 25, rate: 1.5, range: 6, cost: 500, desc: 'Multi-headed plasma turret', special: 'Hydra Split', specialDesc: 'Each shot splits into 3 seeking projectiles' },
    { id: 19, name: 'Antimatter Gun', cat: 'plasma', rarity: 'legendary', dmg: 120, rate: 0.2, range: 9, cost: 1000, desc: 'Fires antimatter particles', special: 'Annihilation', specialDesc: 'On kill, enemy explodes dealing 200% of its HP as AoE' },
    { id: 20, name: 'Big Bang Cannon', cat: 'plasma', rarity: 'mythic', dmg: 200, rate: 0.15, range: 25, cost: 2500, desc: 'Recreates the big bang in miniature', special: 'Genesis Wave', specialDesc: 'Spawns expanding wave destroying all enemies in path' },
    
    // TESLA (21-30)
    { id: 21, name: 'Spark Coil', cat: 'tesla', rarity: 'common', dmg: 8, rate: 1.5, range: 3, cost: 45, desc: 'Electric discharge coil', special: 'Chain Lightning', specialDesc: 'Arcs to 2 nearby enemies' },
    { id: 22, name: 'Thunder Post', cat: 'tesla', rarity: 'common', dmg: 14, rate: 0.6, range: 5, cost: 70, desc: 'Concentrated lightning strikes', special: 'Stun', specialDesc: '15% chance to stun for 1s' },
    { id: 23, name: 'Arc Pylon', cat: 'tesla', rarity: 'uncommon', dmg: 12, rate: 1.0, range: 4, cost: 110, desc: 'Continuous arc between enemies', special: 'Arc Web', specialDesc: 'Creates web of electricity between all enemies in range' },
    { id: 24, name: 'Storm Caller', cat: 'tesla', rarity: 'uncommon', dmg: 20, rate: 0.8, range: 6, cost: 140, desc: 'Summons localized storms', special: 'Lightning Storm', specialDesc: 'Periodically summons storm hitting random enemies' },
    { id: 25, name: 'Tesla Dome', cat: 'tesla', rarity: 'rare', dmg: 18, rate: 0.5, range: 5, cost: 220, desc: 'Protective electric dome', special: 'Shield', specialDesc: 'Creates barrier that damages enemies passing through' },
    { id: 26, name: 'Overcharge Tower', cat: 'tesla', rarity: 'rare', dmg: 35, rate: 0.7, range: 5, cost: 280, desc: 'Overcharged electrical system', special: 'Supercharge', specialDesc: 'Boosts nearby turret damage by 25% for 5s' },
    { id: 27, name: 'Ball Lightning', cat: 'tesla', rarity: 'epic', dmg: 45, rate: 0.4, range: 7, cost: 420, desc: 'Launches seeking ball lightning', special: 'Chain Explosion', specialDesc: 'Ball lightning explodes into 6 smaller orbs on hit' },
    { id: 28, name: 'Mjolnir', cat: 'tesla', rarity: 'epic', dmg: 70, rate: 0.3, range: 8, cost: 550, desc: 'Legendary hammer-strike lightning', special: 'Gods Wrath', specialDesc: 'Massive AOE lightning strike every 15s' },
    { id: 29, name: 'Dynamo Core', cat: 'tesla', rarity: 'legendary', dmg: 55, rate: 1.0, range: 6, cost: 900, desc: 'Self-powering electromagnetic core', special: 'EMP Blast', specialDesc: 'Disables all enemies in range for 3s, cooldown 20s' },
    { id: 30, name: 'Zeus Array', cat: 'tesla', rarity: 'mythic', dmg: 180, rate: 0.5, range: 30, cost: 2200, desc: 'Array of divine lightning rods', special: 'Thundergod', specialDesc: 'Continuous lightning hitting every enemy on map for 5s' },
    
    // CRYO (31-40)
    { id: 31, name: 'Frost Jet', cat: 'cryo', rarity: 'common', dmg: 5, rate: 2.0, range: 3, cost: 40, desc: 'Freezing spray nozzle', special: 'Slow', specialDesc: 'Slows enemies by 20%' },
    { id: 32, name: 'Ice Shard', cat: 'cryo', rarity: 'common', dmg: 12, rate: 0.8, range: 5, cost: 60, desc: 'Launches sharp ice crystals', special: 'Frostbite', specialDesc: 'Stacking slow, 5 stacks = freeze for 2s' },
    { id: 33, name: 'Blizzard Gen', cat: 'cryo', rarity: 'uncommon', dmg: 8, rate: 0.5, range: 6, cost: 100, desc: 'Generates localized blizzards', special: 'Whiteout', specialDesc: 'Area slow + damage over time in wide radius' },
    { id: 34, name: 'Cryo Mine', cat: 'cryo', rarity: 'uncommon', dmg: 30, rate: 0.2, range: 3, cost: 90, desc: 'Deploys freezing mines on path', special: 'Flash Freeze', specialDesc: 'Mine freezes all enemies in radius for 3s' },
    { id: 35, name: 'Glacier Tower', cat: 'cryo', rarity: 'rare', dmg: 20, rate: 0.6, range: 5, cost: 200, desc: 'Creates glacier barriers', special: 'Ice Wall', specialDesc: 'Blocks path with ice wall, enemies must break through' },
    { id: 36, name: 'Hailstorm', cat: 'cryo', rarity: 'rare', dmg: 25, rate: 1.0, range: 7, cost: 260, desc: 'Rains massive hailstones', special: 'Meteor Ice', specialDesc: 'Giant hailstone every 8s dealing massive damage' },
    { id: 37, name: 'Permafrost', cat: 'cryo', rarity: 'epic', dmg: 40, rate: 0.4, range: 6, cost: 400, desc: 'Permanent freezing field', special: 'Eternal Frost', specialDesc: 'Frozen enemies take 50% more damage from all sources' },
    { id: 38, name: 'Avalanche Engine', cat: 'cryo', rarity: 'epic', dmg: 60, rate: 0.3, range: 8, cost: 480, desc: 'Triggers devastating avalanches', special: 'White Death', specialDesc: 'Sweeping wave that pushes and damages all enemies' },
    { id: 39, name: 'Absolute Zero', cat: 'cryo', rarity: 'legendary', dmg: 90, rate: 0.2, range: 7, cost: 850, desc: 'Reaches absolute zero temperature', special: 'Entropy Stop', specialDesc: 'Freezes time for all enemies in range for 4s' },
    { id: 40, name: 'Ice Age', cat: 'cryo', rarity: 'mythic', dmg: 130, rate: 0.4, range: 35, cost: 2000, desc: 'Brings an ice age to the battlefield', special: 'Glacial Epoch', specialDesc: 'Entire map frozen, all enemies take damage and slow 80%' },
    
    // VOID (41-50)
    { id: 41, name: 'Void Siphon', cat: 'void', rarity: 'common', dmg: 9, rate: 0.9, range: 4, cost: 55, desc: 'Drains energy from enemies', special: 'Life Drain', specialDesc: 'Heals base HP by 5% of damage dealt' },
    { id: 42, name: 'Shadow Bolt', cat: 'void', rarity: 'common', dmg: 13, rate: 0.7, range: 5, cost: 65, desc: 'Dark energy projectile', special: 'Dark Mark', specialDesc: 'Marked enemies take 15% more damage' },
    { id: 43, name: 'Warp Gate', cat: 'void', rarity: 'uncommon', dmg: 0, rate: 0.1, range: 8, cost: 150, desc: 'Teleports enemies backward on path', special: 'Dimensional Rift', specialDesc: 'Sends enemy back 30% of path every 5s' },
    { id: 44, name: 'Nightmare Spire', cat: 'void', rarity: 'uncommon', dmg: 18, rate: 0.6, range: 5, cost: 130, desc: 'Haunts enemies with nightmares', special: 'Fear', specialDesc: 'Enemies run backwards for 2s' },
    { id: 45, name: 'Black Hole Gen', cat: 'void', rarity: 'rare', dmg: 50, rate: 0.1, range: 6, cost: 350, desc: 'Creates micro black holes', special: 'Singularity', specialDesc: 'Pulls all enemies to center, crushing them' },
    { id: 46, name: 'Void Reaper', cat: 'void', rarity: 'rare', dmg: 35, rate: 0.5, range: 5, cost: 280, desc: 'Summons void reapers', special: 'Execute', specialDesc: 'Instantly kills enemies below 15% HP' },
    { id: 47, name: 'Dark Matter', cat: 'void', rarity: 'epic', dmg: 55, rate: 0.4, range: 7, cost: 500, desc: 'Weaponized dark matter', special: 'Gravity Well', specialDesc: 'Creates gravity field slowing and damaging enemies' },
    { id: 48, name: 'Entropy Engine', cat: 'void', rarity: 'epic', dmg: 40, rate: 0.8, range: 6, cost: 450, desc: 'Accelerates entropy decay', special: 'Decay', specialDesc: 'Enemies lose 3% max HP per second in range' },
    { id: 49, name: 'Oblivion Gate', cat: 'void', rarity: 'legendary', dmg: 100, rate: 0.2, range: 8, cost: 1100, desc: 'Gateway to oblivion', special: 'Banish', specialDesc: '5% chance to instantly remove any non-boss enemy' },
    { id: 50, name: 'End of All', cat: 'void', rarity: 'mythic', dmg: 250, rate: 0.1, range: 40, cost: 3000, desc: 'The end of everything', special: 'Apocalypse', specialDesc: 'Deals 10% of all enemies current HP every 5s globally' },
    
    // NANO (51-60)
    { id: 51, name: 'Nano Swarm', cat: 'nano', rarity: 'common', dmg: 7, rate: 1.5, range: 4, cost: 50, desc: 'Cloud of nanobots', special: 'Corrosion', specialDesc: 'Reduces enemy armor by 5 per hit' },
    { id: 52, name: 'Repair Drone', cat: 'nano', rarity: 'common', dmg: 0, rate: 1.0, range: 5, cost: 70, desc: 'Heals nearby turrets', special: 'Regenerate', specialDesc: 'Restores 2% HP to turrets in range every second' },
    { id: 53, name: 'Nano Assembler', cat: 'nano', rarity: 'uncommon', dmg: 15, rate: 0.6, range: 5, cost: 120, desc: 'Assembles nano-weapons on the fly', special: 'Adapt', specialDesc: 'Changes damage type to enemy weakness' },
    { id: 54, name: 'Disassembler', cat: 'nano', rarity: 'uncommon', dmg: 22, rate: 0.5, range: 5, cost: 140, desc: 'Disassembles enemies at molecular level', special: 'Deconstruct', specialDesc: 'Reduces enemy max HP by 10% permanently' },
    { id: 55, name: 'Hive Mind', cat: 'nano', rarity: 'rare', dmg: 30, rate: 0.8, range: 6, cost: 250, desc: 'Coordinated nanobot hive', special: 'Swarm Intelligence', specialDesc: 'Damage increases by 5% for each nano turret placed' },
    { id: 56, name: 'Nano Shield', cat: 'nano', rarity: 'rare', dmg: 10, rate: 0.3, range: 7, cost: 220, desc: 'Protective nanobot barrier', special: 'Reactive Armor', specialDesc: 'Absorbs 30% of damage to nearby turrets' },
    { id: 57, name: 'Grey Goo', cat: 'nano', rarity: 'epic', dmg: 45, rate: 0.5, range: 5, cost: 420, desc: 'Self-replicating nanobots', special: 'Replication', specialDesc: 'Creates copy of itself every 30s (max 3)' },
    { id: 58, name: 'Nano Forge', cat: 'nano', rarity: 'epic', dmg: 35, rate: 0.7, range: 6, cost: 480, desc: 'Forges nano-weapons for allies', special: 'Upgrade All', specialDesc: 'Temporarily upgrades all turrets in range by 1 level' },
    { id: 59, name: 'Techno Plague', cat: 'nano', rarity: 'legendary', dmg: 70, rate: 0.3, range: 8, cost: 950, desc: 'Infectious nanobot plague', special: 'Pandemic', specialDesc: 'Infected enemies spread damage to nearby enemies' },
    { id: 60, name: 'Singularity Swarm', cat: 'nano', rarity: 'mythic', dmg: 160, rate: 0.6, range: 30, cost: 2400, desc: 'Universe-consuming nanobot swarm', special: 'Assimilate', specialDesc: 'Converts killed enemies into allied nano-drones' },
    
    // INFERNO (61-70)
    { id: 61, name: 'Flame Jet', cat: 'fire', rarity: 'common', dmg: 11, rate: 1.2, range: 3, cost: 50, desc: 'Short range flamethrower', special: 'Ignite', specialDesc: 'Burns enemies for 8 dmg/s for 3s' },
    { id: 62, name: 'Fireball Tower', cat: 'fire', rarity: 'common', dmg: 18, rate: 0.5, range: 6, cost: 70, desc: 'Launches explosive fireballs', special: 'Explosion', specialDesc: 'AoE damage on impact' },
    { id: 63, name: 'Magma Pool', cat: 'fire', rarity: 'uncommon', dmg: 15, rate: 0.3, range: 4, cost: 100, desc: 'Creates pools of magma on path', special: 'Lava Floor', specialDesc: 'Leaves burning ground for 5s dealing continuous damage' },
    { id: 64, name: 'Phoenix Nest', cat: 'fire', rarity: 'uncommon', dmg: 20, rate: 0.7, range: 5, cost: 150, desc: 'Summons fire phoenix', special: 'Rebirth', specialDesc: 'When destroyed, resurrects at full power after 10s' },
    { id: 65, name: 'Inferno Wall', cat: 'fire', rarity: 'rare', dmg: 30, rate: 0.4, range: 6, cost: 240, desc: 'Creates walls of fire', special: 'Firewall', specialDesc: 'Enemies passing through take 200% damage' },
    { id: 66, name: 'Dragon Breath', cat: 'fire', rarity: 'rare', dmg: 40, rate: 0.6, range: 7, cost: 300, desc: 'Breathes dragon fire in a cone', special: 'Dragon Rage', specialDesc: 'Damage increases 10% for each consecutive hit' },
    { id: 67, name: 'Meteor Strike', cat: 'fire', rarity: 'epic', dmg: 80, rate: 0.2, range: 10, cost: 500, desc: 'Calls down meteors from space', special: 'Armageddon', specialDesc: 'Rains 5 meteors in random locations every 12s' },
    { id: 68, name: 'Hellfire Engine', cat: 'fire', rarity: 'epic', dmg: 55, rate: 0.5, range: 6, cost: 460, desc: 'Burns with the fires of hell', special: 'Hellgate', specialDesc: 'Opens portal releasing fire demons that attack enemies' },
    { id: 69, name: 'Solar Core', cat: 'fire', rarity: 'legendary', dmg: 95, rate: 0.4, range: 9, cost: 1000, desc: 'Miniature sun as weapon', special: 'Corona', specialDesc: 'Expanding corona wave dealing damage in growing radius' },
    { id: 70, name: 'World Burner', cat: 'fire', rarity: 'mythic', dmg: 220, rate: 0.3, range: 35, cost: 2800, desc: 'Sets the entire world ablaze', special: 'Ragnarok', specialDesc: 'Everything burns - all enemies take 5% max HP/s for 8s' },
    
    // SONIC (71-80)
    { id: 71, name: 'Sound Blaster', cat: 'sonic', rarity: 'common', dmg: 9, rate: 1.0, range: 4, cost: 45, desc: 'Focused sound waves', special: 'Pushback', specialDesc: 'Pushes enemies back slightly on hit' },
    { id: 72, name: 'Bass Cannon', cat: 'sonic', rarity: 'common', dmg: 15, rate: 0.6, range: 5, cost: 65, desc: 'Deep bass frequency weapon', special: 'Vibrate', specialDesc: 'Shakes enemies reducing their accuracy' },
    { id: 73, name: 'Ultrasonic', cat: 'sonic', rarity: 'uncommon', dmg: 12, rate: 1.2, range: 6, cost: 110, desc: 'High frequency sonic weapon', special: 'Shatter', specialDesc: 'Destroys enemy shields instantly' },
    { id: 74, name: 'Resonator', cat: 'sonic', rarity: 'uncommon', dmg: 20, rate: 0.5, range: 5, cost: 130, desc: 'Resonance frequency finder', special: 'Resonance', specialDesc: 'Finds and exploits enemy weak frequency for 2x damage' },
    { id: 75, name: 'Sonic Boom', cat: 'sonic', rarity: 'rare', dmg: 35, rate: 0.3, range: 8, cost: 240, desc: 'Creates devastating sonic booms', special: 'Shockwave', specialDesc: 'Circular shockwave knocking back all enemies' },
    { id: 76, name: 'Harmony Tower', cat: 'sonic', rarity: 'rare', dmg: 15, rate: 0.8, range: 6, cost: 200, desc: 'Harmonizes with other sonic towers', special: 'Harmony', specialDesc: '+20% damage for each other sonic turret in range' },
    { id: 77, name: 'Banshee Wail', cat: 'sonic', rarity: 'epic', dmg: 50, rate: 0.4, range: 7, cost: 440, desc: 'Terrifying banshee screams', special: 'Terror', specialDesc: 'Enemies flee in random directions for 2s' },
    { id: 78, name: 'Noise Bomb', cat: 'sonic', rarity: 'epic', dmg: 60, rate: 0.3, range: 8, cost: 500, desc: 'Deploys concentrated noise bombs', special: 'Deafen', specialDesc: 'Deafened enemies cant communicate - disables auras' },
    { id: 79, name: 'Thunder God', cat: 'sonic', rarity: 'legendary', dmg: 85, rate: 0.5, range: 9, cost: 900, desc: 'The sound of god', special: 'Divine Echo', specialDesc: 'Each attack echoes 3 times at 50% damage' },
    { id: 80, name: 'Big Bang Echo', cat: 'sonic', rarity: 'mythic', dmg: 170, rate: 0.2, range: 40, cost: 2600, desc: 'The echo of creation itself', special: 'Primordial Sound', specialDesc: 'All enemies stunned and take massive damage globally' },
    
    // GRAVITY (81-90)
    { id: 81, name: 'Gravity Pad', cat: 'gravity', rarity: 'common', dmg: 6, rate: 0.5, range: 3, cost: 50, desc: 'Increases gravity on enemies', special: 'Heavy', specialDesc: 'Slows enemies by 30% in area' },
    { id: 82, name: 'Repulsor', cat: 'gravity', rarity: 'common', dmg: 10, rate: 0.8, range: 4, cost: 60, desc: 'Gravitational repulsion field', special: 'Push', specialDesc: 'Pushes enemies away from turret' },
    { id: 83, name: 'Orbit Trap', cat: 'gravity', rarity: 'uncommon', dmg: 15, rate: 0.3, range: 5, cost: 120, desc: 'Traps enemies in orbit', special: 'Orbital Lock', specialDesc: 'Enemies orbit turret for 3s taking continuous damage' },
    { id: 84, name: 'Tidal Force', cat: 'gravity', rarity: 'uncommon', dmg: 22, rate: 0.6, range: 5, cost: 140, desc: 'Generates tidal gravity waves', special: 'Tidal Wave', specialDesc: 'Wave sweeps enemies backward along path' },
    { id: 85, name: 'Gravity Lens', cat: 'gravity', rarity: 'rare', dmg: 35, rate: 0.4, range: 7, cost: 250, desc: 'Focuses gravity like a lens', special: 'Gravitational Lensing', specialDesc: 'Bends other turret projectiles toward enemies' },
    { id: 86, name: 'Mass Driver', cat: 'gravity', rarity: 'rare', dmg: 45, rate: 0.3, range: 8, cost: 280, desc: 'Weaponized mass acceleration', special: 'Railgun', specialDesc: 'Fires at light speed, instant hit, ignores all shields' },
    { id: 87, name: 'Neutron Star', cat: 'gravity', rarity: 'epic', dmg: 60, rate: 0.4, range: 6, cost: 450, desc: 'Mini neutron star generator', special: 'Crushing Gravity', specialDesc: 'Enemies in range lose 50% move speed and take 2x dmg' },
    { id: 88, name: 'Space Warp', cat: 'gravity', rarity: 'epic', dmg: 50, rate: 0.5, range: 7, cost: 500, desc: 'Warps space itself', special: 'Dimensional Fold', specialDesc: 'Folds space making path 50% longer in area' },
    { id: 89, name: 'Event Horizon', cat: 'gravity', rarity: 'legendary', dmg: 100, rate: 0.2, range: 6, cost: 1000, desc: 'Creates actual event horizons', special: 'No Escape', specialDesc: 'Nothing escapes - enemies in range cant move for 5s' },
    { id: 90, name: 'Cosmic Crusher', cat: 'gravity', rarity: 'mythic', dmg: 200, rate: 0.3, range: 30, cost: 2500, desc: 'Crushes with the weight of a galaxy', special: 'Galactic Compression', specialDesc: 'All enemies compressed to 1 point taking 999 damage' },
    
    // QUANTUM (91-105)
    { id: 91, name: 'Qubit Shooter', cat: 'quantum', rarity: 'common', dmg: 11, rate: 0.9, range: 5, cost: 55, desc: 'Fires quantum bits', special: 'Superposition', specialDesc: 'Hits both alive and dead states - guaranteed damage' },
    { id: 92, name: 'Entangle Ray', cat: 'quantum', rarity: 'common', dmg: 8, rate: 1.0, range: 4, cost: 60, desc: 'Quantum entanglement beam', special: 'Entangle', specialDesc: 'Damage to one entangled enemy hits the other too' },
    { id: 93, name: 'Tunnel Gun', cat: 'quantum', rarity: 'uncommon', dmg: 25, rate: 0.5, range: 10, cost: 130, desc: 'Quantum tunneling projectiles', special: 'Phase Through', specialDesc: 'Shots ignore all shields and armor' },
    { id: 94, name: 'Observer Tower', cat: 'quantum', rarity: 'uncommon', dmg: 18, rate: 0.7, range: 6, cost: 120, desc: 'Observation collapses enemy wave function', special: 'Collapse', specialDesc: 'Observed enemies take 30% more damage' },
    { id: 95, name: 'Schrodinger Box', cat: 'quantum', rarity: 'rare', dmg: 40, rate: 0.4, range: 5, cost: 260, desc: 'Enemy state: dead and alive', special: 'Uncertainty', specialDesc: '50% chance to instantly kill, 50% chance to heal' },
    { id: 96, name: 'Probability Storm', cat: 'quantum', rarity: 'rare', dmg: 30, rate: 0.6, range: 7, cost: 280, desc: 'Manipulates probability fields', special: 'Lucky Strike', specialDesc: 'Random chance for 1-10x damage multiplier' },
    { id: 97, name: 'Wave Function', cat: 'quantum', rarity: 'epic', dmg: 55, rate: 0.5, range: 8, cost: 480, desc: 'Weaponized wave functions', special: 'Decoherence', specialDesc: 'Destroys enemy buffs and special abilities' },
    { id: 98, name: 'Multiverse Cannon', cat: 'quantum', rarity: 'epic', dmg: 45, rate: 0.7, range: 6, cost: 520, desc: 'Attacks from multiple dimensions', special: 'Parallel Strike', specialDesc: 'Hits target from 5 parallel dimensions simultaneously' },
    { id: 99, name: 'Time Crystal', cat: 'quantum', rarity: 'legendary', dmg: 80, rate: 0.8, range: 7, cost: 950, desc: 'Crystallized time as weapon', special: 'Time Loop', specialDesc: 'Enemies in range relive last 3s of damage every 3s' },
    { id: 100, name: 'Planck Destroyer', cat: 'quantum', rarity: 'legendary', dmg: 110, rate: 0.3, range: 10, cost: 1200, desc: 'Operates at Planck scale', special: 'Reality Tear', specialDesc: 'Tears reality dealing true damage ignoring everything' },
    { id: 101, name: 'God Particle', cat: 'quantum', rarity: 'mythic', dmg: 300, rate: 0.2, range: 50, cost: 5000, desc: 'The Higgs boson weaponized', special: 'Mass Extinction', specialDesc: 'Gives infinite mass to all enemies, crushing them' },
    { id: 102, name: 'Chrono Spire', cat: 'quantum', rarity: 'legendary', dmg: 70, rate: 0.6, range: 8, cost: 1100, desc: 'Manipulates time flow', special: 'Time Dilation', specialDesc: 'Slows time by 50% for enemies in range for 6s' },
    { id: 103, name: 'Phase Cannon', cat: 'quantum', rarity: 'epic', dmg: 48, rate: 0.8, range: 7, cost: 500, desc: 'Phases between dimensions while firing', special: 'Phase Shift', specialDesc: 'Turret becomes invulnerable for 3s every 15s' },
    { id: 104, name: 'String Weaver', cat: 'quantum', rarity: 'rare', dmg: 32, rate: 0.5, range: 6, cost: 300, desc: 'Weaves string theory into weapons', special: 'Eleven Dimensions', specialDesc: 'Attacks from all 11 dimensions for unavoidable damage' },
    { id: 105, name: 'Infinity Engine', cat: 'quantum', rarity: 'mythic', dmg: 999, rate: 0.05, range: 100, cost: 9999, desc: 'Infinite power, infinite destruction', special: 'Beyond Infinity', specialDesc: 'One shot, one kill. Even bosses. 60s cooldown.' },
  ];

  turretDefs.forEach(t => {
    const cat = TURRET_CATEGORIES.find(c => c.id === t.cat);
    turrets.push({
      ...t,
      category: cat,
      rarityColor: rarityColors[t.rarity],
      maxLevel: 10,
      unlockWorld: Math.ceil(t.id / 11),
      upgradeCostMultiplier: 1.5,
    });
  });

  return turrets;
}

export const TURRETS = generateTurrets();

// ==================== WORLD DATA ====================
export const WORLDS = [
  { id: 1, name: 'Cyber City', desc: 'Neon-lit metropolis of the future', color: '#00d4ff', enemies: ['Drone', 'Hacker Bot', 'Cyber Hound'], bgColor: '#0a0a2e', boss10: 'MEGA SENTINEL', boss20: 'CYBER OVERLORD', terrain: 'urban' },
  { id: 2, name: 'Quantum Realm', desc: 'Reality shifts with every step', color: '#ff66ff', enemies: ['Phase Walker', 'Qubit Swarm', 'Reality Glitch'], bgColor: '#1a0a2e', boss10: 'QUANTUM BEAST', boss20: 'REALITY EATER', terrain: 'abstract' },
  { id: 3, name: 'Neon Wasteland', desc: 'Post-apocalyptic neon desert', color: '#ff4400', enemies: ['Wasteland Raider', 'Sand Crawler', 'Neon Mutant'], bgColor: '#2e0a0a', boss10: 'WASTELAND KING', boss20: 'NUCLEAR TITAN', terrain: 'desert' },
  { id: 4, name: 'Deep Ocean', desc: 'Abyssal depths of an alien ocean', color: '#0066ff', enemies: ['Depth Lurker', 'Coral Beast', 'Abyss Swimmer'], bgColor: '#0a0a3e', boss10: 'KRAKEN PRIME', boss20: 'LEVIATHAN', terrain: 'ocean' },
  { id: 5, name: 'Volcanic Core', desc: 'Inside an active supervolcano', color: '#ff6600', enemies: ['Magma Golem', 'Fire Imp', 'Ash Wraith'], bgColor: '#2e1a0a', boss10: 'VOLCANO LORD', boss20: 'INFERNAL DRAGON', terrain: 'volcanic' },
  { id: 6, name: 'Crystal Caves', desc: 'Caverns of living crystals', color: '#aa00ff', enemies: ['Crystal Spider', 'Gem Elemental', 'Prism Ghost'], bgColor: '#1a0a3e', boss10: 'CRYSTAL KING', boss20: 'PRISMATIC HYDRA', terrain: 'crystal' },
  { id: 7, name: 'Frozen Nexus', desc: 'Where all timelines converge in ice', color: '#88ddff', enemies: ['Time Freeze', 'Frost Phantom', 'Chrono Yeti'], bgColor: '#0a1a2e', boss10: 'FROST EMPEROR', boss20: 'TIME DEVOURER', terrain: 'ice' },
  { id: 8, name: 'Shadow Dimension', desc: 'The dark mirror of reality', color: '#440088', enemies: ['Shadow Clone', 'Void Stalker', 'Dark Entity'], bgColor: '#0a0a1a', boss10: 'SHADOW MONARCH', boss20: 'VOID EMPEROR', terrain: 'shadow' },
  { id: 9, name: 'Neural Network', desc: 'Inside a planet-sized AI brain', color: '#00ff88', enemies: ['Logic Virus', 'Data Worm', 'AI Sentinel'], bgColor: '#0a2e1a', boss10: 'NEURAL TITAN', boss20: 'SINGULARITY AI', terrain: 'digital' },
  { id: 10, name: 'Final Frontier', desc: 'The edge of the universe itself', color: '#ffffff', enemies: ['Cosmic Horror', 'Star Devourer', 'Universe End'], bgColor: '#050510', boss10: 'COSMIC DESTROYER', boss20: 'THE FINAL BOSS', terrain: 'cosmic' },
];

// ==================== ENEMY DATA ====================
export function getEnemyForWave(worldId, wave) {
  const world = WORLDS[worldId - 1];
  const baseHP = 50 + (worldId - 1) * 200 + wave * 15;
  const baseSpeed = 1.0 + (wave * 0.005);
  const count = Math.min(5 + Math.floor(wave * 1.2), 80);
  const isBossWave = wave % 10 === 0;
  
  return {
    hp: isBossWave ? baseHP * 10 : baseHP,
    speed: isBossWave ? baseSpeed * 0.5 : baseSpeed,
    count: isBossWave ? 1 : count,
    reward: Math.floor(10 + wave * 2 + worldId * 5),
    isBoss: isBossWave,
    name: isBossWave ? (wave === 50 ? world.boss20 || 'MEGA BOSS' : world.boss10 || 'BOSS') : world.enemies[wave % world.enemies.length],
    armor: worldId * 2 + Math.floor(wave / 5),
    type: world.terrain,
  };
}

// ==================== ACHIEVEMENTS ====================
export const ACHIEVEMENTS = [
  { id: 'first_blood', name: 'First Blood', desc: 'Kill your first enemy', icon: '🎯', reward: 50 },
  { id: 'wave_10', name: 'Getting Started', desc: 'Survive 10 waves', icon: '🌊', reward: 100 },
  { id: 'wave_50', name: 'Wave Master', desc: 'Survive 50 waves in one level', icon: '🏆', reward: 500 },
  { id: 'turret_10', name: 'Arsenal Builder', desc: 'Unlock 10 turrets', icon: '🔧', reward: 200 },
  { id: 'turret_50', name: 'War Machine', desc: 'Unlock 50 turrets', icon: '⚙️', reward: 1000 },
  { id: 'turret_100', name: 'Full Arsenal', desc: 'Unlock all 105 turrets', icon: '🏅', reward: 5000 },
  { id: 'world_1', name: 'Cyber Conqueror', desc: 'Complete World 1', icon: '🌃', reward: 300 },
  { id: 'world_5', name: 'Halfway There', desc: 'Complete 5 worlds', icon: '🌍', reward: 2000 },
  { id: 'world_10', name: 'Universe Savior', desc: 'Complete all 10 worlds', icon: '✨', reward: 10000 },
  { id: 'boss_first', name: 'Boss Slayer', desc: 'Defeat your first boss', icon: '👹', reward: 200 },
  { id: 'boss_10', name: 'Boss Hunter', desc: 'Defeat 10 bosses', icon: '⚔️', reward: 1000 },
  { id: 'no_damage', name: 'Perfect Defense', desc: 'Complete a level without taking damage', icon: '🛡️', reward: 500 },
  { id: 'speed_run', name: 'Speed Demon', desc: 'Complete a level in under 5 minutes', icon: '⚡', reward: 300 },
  { id: 'kill_1000', name: 'Destroyer', desc: 'Kill 1000 enemies total', icon: '💀', reward: 500 },
  { id: 'kill_10000', name: 'Annihilator', desc: 'Kill 10000 enemies total', icon: '☠️', reward: 2000 },
  { id: 'prestige_1', name: 'Reborn', desc: 'Prestige for the first time', icon: '🔄', reward: 1000 },
  { id: 'daily_7', name: 'Dedicated', desc: '7-day login streak', icon: '📅', reward: 500 },
  { id: 'daily_30', name: 'Committed', desc: '30-day login streak', icon: '🗓️', reward: 2000 },
  { id: 'combo_5', name: 'Combo Master', desc: 'Create a 5-element combo', icon: '🔗', reward: 300 },
  { id: 'legendary', name: 'Legendary Find', desc: 'Unlock a legendary turret', icon: '⭐', reward: 500 },
];

// ==================== COMMANDER CLASSES ====================
export const COMMANDER_CLASSES = [
  { id: 'tactician', name: 'Tactician', desc: 'Master of strategy and positioning', color: '#00d4ff', bonus: '+15% turret range', icon: '🎯', skills: ['Extended Range', 'Eagle Eye', 'Tactical Retreat', 'Command Aura', 'Perfect Strategy'] },
  { id: 'engineer', name: 'Engineer', desc: 'Expert at building and upgrading', color: '#00ff88', bonus: '-20% build cost', icon: '🔧', skills: ['Discount Build', 'Quick Setup', 'Overclock', 'Mass Upgrade', 'Ultimate Blueprint'] },
  { id: 'psionic', name: 'Psionic', desc: 'Wields psychic power against enemies', color: '#aa00ff', bonus: '+25% special ability damage', icon: '🧠', skills: ['Mind Blast', 'Psychic Shield', 'Telekinesis', 'Mind Control', 'Psionic Storm'] },
  { id: 'warlord', name: 'Warlord', desc: 'Pure damage and destruction', color: '#ff4400', bonus: '+20% all damage', icon: '⚔️', skills: ['Battle Cry', 'Berserker', 'War Drums', 'Devastating Strike', 'Armageddon'] },
];

// ==================== RESEARCH TREE ====================
export const RESEARCH_CATEGORIES = [
  { id: 'offense', name: 'Offense', items: ['Damage +5%', 'Crit Chance +2%', 'Attack Speed +3%', 'Armor Pen +5', 'Boss Damage +10%'] },
  { id: 'defense', name: 'Defense', items: ['Base HP +10%', 'Shield Regen +5%', 'Damage Reduction +3%', 'Repair Speed +10%', 'Invulnerability 2s/60s'] },
  { id: 'economy', name: 'Economy', items: ['Gold +10%', 'Build Cost -5%', 'Upgrade Cost -5%', 'Wave Bonus +15%', 'Interest +2%/wave'] },
  { id: 'utility', name: 'Utility', items: ['Range +5%', 'Slow Effect +10%', 'Cooldown -5%', 'AoE Radius +10%', 'Global Buff Duration +20%'] },
];

export const DAILY_CHALLENGES = [
  'Win with only laser turrets', 'Win without upgrading', 'Win with max 5 turrets',
  'Reach wave 30 in under 3 minutes', 'Kill 500 enemies', 'Win without losing any HP',
  'Use only rare+ turrets', 'Beat a boss in under 10 seconds', 'Win with 3 different element types only',
  'Survive 50 waves on World 3+',
];

export const ELEMENTAL_COMBOS = {
  'fire+cryo': { name: 'Steam Explosion', effect: 'AoE damage + blind', multiplier: 2.0 },
  'tesla+cryo': { name: 'Superconductor', effect: 'Chain lightning hits all frozen', multiplier: 2.5 },
  'fire+nano': { name: 'Thermite Swarm', effect: 'Unstoppable burning nanobots', multiplier: 1.8 },
  'void+quantum': { name: 'Reality Break', effect: 'Enemies phase in/out taking damage', multiplier: 3.0 },
  'gravity+sonic': { name: 'Shockwave Crush', effect: 'Compressed enemies hit by sonic boom', multiplier: 2.2 },
  'laser+plasma': { name: 'Photon Plasma', effect: 'Superheated light beam', multiplier: 1.5 },
  'nano+tesla': { name: 'EMP Swarm', effect: 'Nanobots carry electric charge', multiplier: 2.0 },
  'cryo+void': { name: 'Absolute Darkness', effect: 'Frozen in void, cant be healed', multiplier: 2.5 },
  'fire+gravity': { name: 'Gravity Bomb', effect: 'Pull enemies into fire explosion', multiplier: 2.3 },
  'sonic+quantum': { name: 'Resonance Cascade', effect: 'Sound disrupts quantum state - random effects', multiplier: 3.5 },
};