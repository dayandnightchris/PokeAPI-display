import { titleCase } from './format'

const versionInfoCache = new Map()

export const generationOrder = {
  'generation-i': 1,
  'generation-ii': 2,
  'generation-iii': 3,
  'generation-iv': 4,
  'generation-v': 5,
  'generation-vi': 6,
  'generation-vii': 7,
  'generation-viii': 8,
  'generation-ix': 9
}

// Map generation number to the list of version names in that generation
export const generationVersions = {
  1: ['red', 'blue', 'yellow'],
  2: ['gold', 'silver', 'crystal'],
  3: ['ruby', 'sapphire', 'emerald', 'firered', 'leafgreen', 'colosseum', 'xd'],
  4: ['diamond', 'pearl', 'platinum', 'heartgold', 'soulsilver'],
  5: ['black', 'white', 'black-2', 'white-2'],
  6: ['x', 'y', 'omega-ruby', 'alpha-sapphire'],
  7: ['sun', 'moon', 'ultra-sun', 'ultra-moon', 'lets-go-pikachu', 'lets-go-eevee'],
  // Gen 8 support is SWSH-only for now: BDSP/PLA are omitted from this
  // roster, which is what isSupportedVersion gates on — they keep their
  // versionDisplayNames/versionAbbreviations entries for future enablement,
  // but stay out of same-gen sibling logic, dropdowns, and trade suggestions.
  8: ['sword', 'shield'],
  9: ['scarlet', 'violet', 'legends-za'],
}

// Map version name to generation number
export const versionGeneration = {
  'red': 1, 'blue': 1, 'yellow': 1,
  'gold': 2, 'silver': 2, 'crystal': 2,
  'ruby': 3, 'sapphire': 3, 'emerald': 3, 'firered': 3, 'leafgreen': 3,
  'colosseum': 3, 'xd': 3,
  'diamond': 4, 'pearl': 4, 'platinum': 4, 'heartgold': 4, 'soulsilver': 4,
  'black': 5, 'white': 5, 'black-2': 5, 'white-2': 5,
  'x': 6, 'y': 6, 'omega-ruby': 6, 'alpha-sapphire': 6,
  'sun': 7, 'moon': 7, 'ultra-sun': 7, 'ultra-moon': 7,
  'lets-go-pikachu': 7, 'lets-go-eevee': 7,
  'sword': 8, 'shield': 8, 'brilliant-diamond': 8, 'shining-pearl': 8, 'legends-arceus': 8,
  'scarlet': 9, 'violet': 9, 'legends-za': 9,
}

// Map version name to display name
// Canonical dropdown ordering: generation first, then the hand-ordered
// generationVersions roster (release order, side games last) — NOT
// alphabetical, so e.g. Gen 4 reads Diamond, Pearl, Platinum, HG, SS.
const versionOrderIndex = {}
Object.values(generationVersions).forEach(versions => {
  versions.forEach((v, i) => { versionOrderIndex[v] = i })
})

export function compareVersions(a, b) {
  const genDiff = (versionGeneration[a] || 0) - (versionGeneration[b] || 0)
  if (genDiff !== 0) return genDiff
  const ia = versionOrderIndex[a]
  const ib = versionOrderIndex[b]
  if (ia != null && ib != null) return ia - ib
  if (ia != null) return -1
  if (ib != null) return 1
  return String(a).localeCompare(String(b))
}

export const versionDisplayNames = {
  'red': 'Red', 'blue': 'Blue', 'yellow': 'Yellow',
  'gold': 'Gold', 'silver': 'Silver', 'crystal': 'Crystal',
  'ruby': 'Ruby', 'sapphire': 'Sapphire', 'emerald': 'Emerald',
  'firered': 'Fire Red', 'leafgreen': 'Leaf Green',
  'colosseum': 'Colosseum', 'xd': 'XD',
  'diamond': 'Diamond', 'pearl': 'Pearl', 'platinum': 'Platinum',
  'heartgold': 'Heart Gold', 'soulsilver': 'Soul Silver',
  'black': 'Black', 'white': 'White', 'black-2': 'Black 2', 'white-2': 'White 2',
  'x': 'X', 'y': 'Y', 'omega-ruby': 'Omega Ruby', 'alpha-sapphire': 'Alpha Sapphire',
  'sun': 'Sun', 'moon': 'Moon', 'ultra-sun': 'Ultra Sun', 'ultra-moon': 'Ultra Moon',
  'lets-go-pikachu': "Let's Go Pikachu", 'lets-go-eevee': "Let's Go Eevee",
  'sword': 'Sword', 'shield': 'Shield',
  'brilliant-diamond': 'Brilliant Diamond', 'shining-pearl': 'Shining Pearl',
  'legends-arceus': 'Legends: Arceus',
  'scarlet': 'Scarlet', 'violet': 'Violet',
  'legends-za': 'Legends: Z-A',
}

// Map individual version name to abbreviated display name
export const versionAbbreviations = {
  'red': 'R', 'blue': 'B', 'yellow': 'Y',
  'gold': 'G', 'silver': 'S', 'crystal': 'C',
  'ruby': 'R', 'sapphire': 'S', 'emerald': 'E',
  'firered': 'FR', 'leafgreen': 'LG',
  'colosseum': 'Col', 'xd': 'XD',
  'diamond': 'D', 'pearl': 'P', 'platinum': 'Pt',
  'heartgold': 'HG', 'soulsilver': 'SS',
  'black': 'B', 'white': 'W', 'black-2': 'B2', 'white-2': 'W2',
  'x': 'X', 'y': 'Y',
  'omega-ruby': 'OR', 'alpha-sapphire': 'AS',
  'sun': 'S', 'moon': 'M', 'ultra-sun': 'US', 'ultra-moon': 'UM',
  'lets-go-pikachu': 'LGP', 'lets-go-eevee': 'LGE',
  'sword': 'Sw', 'shield': 'Sh',
  'brilliant-diamond': 'BD', 'shining-pearl': 'SP',
  'legends-arceus': 'LA',
  'scarlet': 'Sc', 'violet': 'Vi',
  'legends-za': 'LZ-A',
}

// Map version group name to display name
export const versionGroupDisplayNames = {
  'red-blue': 'R/B', 'yellow': 'Y',
  'gold-silver': 'G/S', 'crystal': 'C',
  'ruby-sapphire': 'R/S', 'emerald': 'E',
  'firered-leafgreen': 'FR/LG', 'colosseum': 'Col', 'xd': 'XD',
  'diamond-pearl': 'D/P', 'platinum': 'Pt', 'heartgold-soulsilver': 'HG/SS',
  'black-white': 'B/W', 'black-2-white-2': 'B2/W2',
  'x-y': 'X/Y', 'omega-ruby-alpha-sapphire': 'OR/AS',
  'sun-moon': 'S/M', 'ultra-sun-ultra-moon': 'US/UM',
  'lets-go-pikachu-lets-go-eevee': 'LGPE',
  'sword-shield': 'Sw/Sh', 'the-isle-of-armor': 'IoA', 'the-crown-tundra': 'CT',
  'brilliant-diamond-and-shining-pearl': 'BD/SP', 'brilliant-diamond-shining-pearl': 'BD/SP', 'legends-arceus': 'LA',
  'scarlet-violet': 'S/V', 'the-teal-mask': 'TM', 'the-indigo-disk': 'ID',
  'legends-za': 'LZ-A',
  'mega-dimension': 'MD',
}

// Map generation number to list of version group names
export const generationVersionGroups = {
  1: ['red-blue', 'yellow'],
  2: ['gold-silver', 'crystal'],
  3: ['ruby-sapphire', 'emerald', 'firered-leafgreen', 'colosseum', 'xd'],
  4: ['diamond-pearl', 'platinum', 'heartgold-soulsilver'],
  5: ['black-white', 'black-2-white-2'],
  6: ['x-y', 'omega-ruby-alpha-sapphire'],
  7: ['sun-moon', 'ultra-sun-ultra-moon', 'lets-go-pikachu-lets-go-eevee'],
  8: ['sword-shield', 'the-isle-of-armor', 'the-crown-tundra'],
  9: ['scarlet-violet', 'the-teal-mask', 'the-indigo-disk', 'legends-za', 'mega-dimension'],
}

// Map a version group (PokéAPI name) to its individual version names.
// Some groups (DLC, Legends) reuse their base game's versions.
export const versionGroupToVersions = {
  'red-blue': ['red', 'blue'],
  'yellow': ['yellow'],
  'gold-silver': ['gold', 'silver'],
  'crystal': ['crystal'],
  'ruby-sapphire': ['ruby', 'sapphire'],
  'emerald': ['emerald'],
  'firered-leafgreen': ['firered', 'leafgreen'],
  'colosseum': ['colosseum'],
  'xd': ['xd'],
  'diamond-pearl': ['diamond', 'pearl'],
  'platinum': ['platinum'],
  'heartgold-soulsilver': ['heartgold', 'soulsilver'],
  'black-white': ['black', 'white'],
  'black-2-white-2': ['black-2', 'white-2'],
  'x-y': ['x', 'y'],
  'omega-ruby-alpha-sapphire': ['omega-ruby', 'alpha-sapphire'],
  'sun-moon': ['sun', 'moon'],
  'ultra-sun-ultra-moon': ['ultra-sun', 'ultra-moon'],
  'lets-go-pikachu-lets-go-eevee': ['lets-go-pikachu', 'lets-go-eevee'],
  'sword-shield': ['sword', 'shield'],
  'the-isle-of-armor': ['sword', 'shield'],
  'the-crown-tundra': ['sword', 'shield'],
  'brilliant-diamond-and-shining-pearl': ['brilliant-diamond', 'shining-pearl'],
  'brilliant-diamond-shining-pearl': ['brilliant-diamond', 'shining-pearl'], // API name since Jan 2026
  'legends-arceus': ['legends-arceus'],
  'scarlet-violet': ['scarlet', 'violet'],
  'the-teal-mask': ['scarlet', 'violet'],
  'the-indigo-disk': ['scarlet', 'violet'],
  'legends-za': ['legends-za'],
  'mega-dimension': ['legends-za'],
}

// Version group canonical ordering for comparisons
export const versionGroupOrder = {
  'red-blue': 1, 'yellow': 2,
  'gold-silver': 3, 'crystal': 4,
  'ruby-sapphire': 5, 'emerald': 6, 'firered-leafgreen': 7, 'colosseum': 7.5, 'xd': 7.6,
  'diamond-pearl': 8, 'platinum': 9, 'heartgold-soulsilver': 10,
  'black-white': 11, 'black-2-white-2': 12,
  'x-y': 13, 'omega-ruby-alpha-sapphire': 14,
  'sun-moon': 15, 'ultra-sun-ultra-moon': 16, 'lets-go-pikachu-lets-go-eevee': 17,
  'sword-shield': 18, 'the-isle-of-armor': 19, 'the-crown-tundra': 20,
  'brilliant-diamond-and-shining-pearl': 21, 'brilliant-diamond-shining-pearl': 21, 'legends-arceus': 22,
  'scarlet-violet': 23, 'the-teal-mask': 24, 'the-indigo-disk': 25,
  'legends-za': 26, 'mega-dimension': 27,
}

// Color for each version, used for version tags in the location page
export const versionColors = {
  // Gen 1
  'red': '#EF4444',
  'blue': '#3B82F6',
  'yellow': '#EAB308',
  // Gen 2
  'gold': '#D97706',
  'silver': '#94A3B8',
  'crystal': '#22D3EE',
  // Gen 3
  'ruby': '#DC2626',
  'sapphire': '#2563EB',
  'emerald': '#10B981',
  'firered': '#F97316',
  'leafgreen': '#22C55E',
  'colosseum': '#CA8A04',
  'xd': '#7C3AED',
  // Gen 4
  'diamond': '#60A5FA',
  'pearl': '#F472B6',
  'platinum': '#94A3B8',
  'heartgold': '#EAB308',
  'soulsilver': '#9CA3AF',
  // Gen 5
  'black': '#6B7280',
  'white': '#D1D5DB',
  'black-2': '#6B7280',
  'white-2': '#D1D5DB',
  // Gen 6
  'x': '#6366F1',
  'y': '#EF4444',
  'omega-ruby': '#DC2626',
  'alpha-sapphire': '#2563EB',
  // Gen 7
  'sun': '#F59E0B',
  'moon': '#8B5CF6',
  'ultra-sun': '#EA580C',
  'ultra-moon': '#7C3AED',
  'lets-go-pikachu': '#EAB308',
  'lets-go-eevee': '#92400E',
  // Gen 8
  'sword': '#38BDF8',
  'shield': '#EC4899',
  'brilliant-diamond': '#60A5FA',
  'shining-pearl': '#F472B6',
  'legends-arceus': '#0EA5E9',
  // Gen 9
  'scarlet': '#DC2626',
  'violet': '#7C3AED',
  'legends-za': '#059669',
}

// Determine which version groups can provide transfer-only moves for the selected version.
// Returns a Set of version group names, or null if no transfers are possible.
// Highest generation the app supports end-to-end. Gen 8 = SWSH only.
export const MAX_SUPPORTED_GEN = 8

// A version the app can actually offer in selectors: it belongs to a
// supported generation's version list. generationVersions is the canonical
// per-gen roster (Gen 8 lists only sword/shield — BDSP/PLA are unsupported
// even though display names exist for them).
export function isSupportedVersion(version) {
  const gen = versionGeneration[version]
  if (!gen || gen > MAX_SUPPORTED_GEN) return false
  return (generationVersions[gen] || []).includes(version)
}

// The July 2026 API change split the DLC "versions" per base game
// (the-isle-of-armor-sword etc.). For every player-facing purpose they ARE
// the base game — encounter data read from the API should normalize through
// this before touching version logic or display.
export const VERSION_ALIASES = {
  'the-isle-of-armor-sword': 'sword',
  'the-isle-of-armor-shield': 'shield',
  'the-crown-tundra-sword': 'sword',
  'the-crown-tundra-shield': 'shield',
}

export function normalizeVersionName(version) {
  return VERSION_ALIASES[version] || version
}

// Normalize the version names inside an encounter's version_details array
// (returns the input untouched when nothing needs aliasing).
export function normalizeVersionDetails(versionDetails) {
  if (!versionDetails?.some(vd => VERSION_ALIASES[vd.version?.name])) return versionDetails
  return versionDetails.map(vd => VERSION_ALIASES[vd.version?.name]
    ? { ...vd, version: { ...vd.version, name: VERSION_ALIASES[vd.version.name] } }
    : vd)
}

// The version group a version belongs to, derived from the canonical
// versionGroupToVersions map.
export function versionGroupForVersion(version) {
  for (const [vg, versions] of Object.entries(versionGroupToVersions)) {
    if (versions.includes(version)) return vg
  }
  return null
}

// In-generation trade isolation. LGPE can only trade within LGPE (Pokémon GO
// transfers aside), and the Gen 8+ side games are similarly closed off from
// their generation siblings. Everything else trades freely within its gen.
const TRADE_ISLANDS = {
  'lets-go-pikachu': 'lgpe', 'lets-go-eevee': 'lgpe',
  'brilliant-diamond': 'bdsp', 'shining-pearl': 'bdsp',
  'legends-arceus': 'pla',
  'legends-za': 'za',
}

export function canTradeBetween(versionA, versionB) {
  if (!versionA || !versionB) return false
  const genA = versionGeneration[versionA]
  const genB = versionGeneration[versionB]
  if (!genA || !genB || genA !== genB) return false
  return (TRADE_ISLANDS[versionA] ?? `gen-${genA}`) === (TRADE_ISLANDS[versionB] ?? `gen-${genB}`)
}

export function getTransferSourceVersionGroups(selectedVersion, versionGroup) {
  if (!selectedVersion || !versionGroup) return null

  const gen = versionGeneration[selectedVersion]
  if (!gen) return null

  // Gen 3: hard cutoff, no transfers
  if (gen === 3) return null

  // LGPE, BDSP, PLA, Gen 9+: no transfers
  const noTransferVersionGroups = new Set([
    'lets-go-pikachu-lets-go-eevee',
    'brilliant-diamond-shining-pearl', // renamed in the API Jan 2026
    'legends-arceus',
    'scarlet-violet', 'the-teal-mask', 'the-indigo-disk',
    'legends-za', 'mega-dimension',
  ])
  if (noTransferVersionGroups.has(versionGroup)) return null

  const sources = new Set()

  // Gen 1-2: bidirectional transfers between Gen 1 and Gen 2
  if (gen === 1 || gen === 2) {
    const otherGen = gen === 1 ? 2 : 1
    for (const vg of (generationVersionGroups[otherGen] || [])) {
      sources.add(vg)
    }
    return sources.size > 0 ? sources : null
  }

  // Gen 4-6: forward from Gen 3+
  if (gen >= 4 && gen <= 6) {
    for (let g = 3; g < gen; g++) {
      for (const vg of (generationVersionGroups[g] || [])) {
        sources.add(vg)
      }
    }
    return sources.size > 0 ? sources : null
  }

  // SM/USUM (Gen 7, but NOT LGPE): Gen 3+ forward AND Gen 1-2 via Virtual Console
  if (gen === 7) {
    for (let g = 1; g <= 6; g++) {
      for (const vg of (generationVersionGroups[g] || [])) {
        sources.add(vg)
      }
    }
    return sources.size > 0 ? sources : null
  }

  // SWSH (Gen 8, sword-shield / IoA / CT only): same as SM/USUM
  if (gen === 8) {
    const swshVgs = new Set(['sword-shield', 'the-isle-of-armor', 'the-crown-tundra'])
    if (!swshVgs.has(versionGroup)) return null
    for (let g = 1; g <= 7; g++) {
      for (const vg of (generationVersionGroups[g] || [])) {
        sources.add(vg)
      }
    }
    return sources.size > 0 ? sources : null
  }

  return null
}

// The region(s) each game takes place in. Location-based evolutions (Mt.
// Coronet, Moss Rock…) and region-specific ones (Pikachu → Alolan Raichu)
// only happen in a game set in that region.
export const versionRegions = {
  'red': ['kanto'], 'blue': ['kanto'], 'yellow': ['kanto'],
  'gold': ['johto', 'kanto'], 'silver': ['johto', 'kanto'], 'crystal': ['johto', 'kanto'],
  'ruby': ['hoenn'], 'sapphire': ['hoenn'], 'emerald': ['hoenn'],
  'firered': ['kanto'], 'leafgreen': ['kanto'],
  'colosseum': ['orre'], 'xd': ['orre'],
  'diamond': ['sinnoh'], 'pearl': ['sinnoh'], 'platinum': ['sinnoh'],
  'heartgold': ['johto', 'kanto'], 'soulsilver': ['johto', 'kanto'],
  'black': ['unova'], 'white': ['unova'], 'black-2': ['unova'], 'white-2': ['unova'],
  'x': ['kalos'], 'y': ['kalos'],
  'omega-ruby': ['hoenn'], 'alpha-sapphire': ['hoenn'],
  'sun': ['alola'], 'moon': ['alola'], 'ultra-sun': ['alola'], 'ultra-moon': ['alola'],
  'lets-go-pikachu': ['kanto'], 'lets-go-eevee': ['kanto'],
  'sword': ['galar'], 'shield': ['galar'],
}

// Whether a Pokémon's game index for this version means it is in the game.
// Let's Go's index table still lists every Pokémon from Ultra Sun and Ultra
// Moon (802 of them) though only 153 are in the game, so there a learnset or
// encounter is the only real evidence.
const GAME_INDEX_UNRELIABLE = new Set(['lets-go-pikachu', 'lets-go-eevee'])
export function gameIndexMeansAvailable(version) {
  return !GAME_INDEX_UNRELIABLE.has(version)
}

// Let's Go Pikachu/Eevee only has the original 151 plus Meltan and Melmetal.
export function inLetsGoDex(nationalDexId) {
  return nationalDexId <= 151 || nationalDexId === 808 || nationalDexId === 809
}

// Regions of the games in a version group (e.g. 'diamond-pearl' → ['sinnoh']).
export function versionGroupRegions(versionGroup) {
  return versionRegions[versionGroupToVersions[versionGroup]?.[0]] || []
}

// Where a version sits in the version-group order, counting its DLC — Sword
// resolves to The Crown Tundra, so content added by either DLC is included.
export function latestVersionGroupOrder(version) {
  let latest = null
  for (const [vg, versions] of Object.entries(versionGroupToVersions)) {
    const order = versionGroupOrder[vg]
    if (order != null && versions.includes(version) && (latest == null || order > latest)) latest = order
  }
  return latest
}

// Time-of-day (day/night) evolution requires a day/night cycle, which exists
// from Gen 2 onward EXCEPT FireRed/LeafGreen, Colosseum, and XD (and not Gen 1).
const NO_DAY_NIGHT_VERSIONS = new Set(['red', 'blue', 'yellow', 'firered', 'leafgreen', 'colosseum', 'xd'])
export function versionHasDayNight(version) {
  if (!version) return true
  return !NO_DAY_NIGHT_VERSIONS.has(version)
}

export async function getVersionInfo(versionName) {
  if (!versionName) return null

  const key = String(versionName).trim().toLowerCase()
  if (!key) return null

  if (versionInfoCache.has(key)) return versionInfoCache.get(key)

  try {
    const versionRes = await fetch(`https://pokeapi.co/api/v2/version/${key}/`)
    if (!versionRes.ok) return null
    const versionData = await versionRes.json()

    const versionGroupName = versionData?.version_group?.name || null
    const versionGroupUrl = versionData?.version_group?.url || null

    let generationName = null
    let pokedexes = []
    if (versionGroupUrl) {
      const groupRes = await fetch(versionGroupUrl)
      if (groupRes.ok) {
        const groupData = await groupRes.json()
        generationName = groupData?.generation?.name || null
        // Regional pokédexes for this version group (e.g. ['original-johto']).
        pokedexes = (groupData?.pokedexes || []).map(p => p.name)
      }
    }

    const info = { versionGroup: versionGroupName, generation: generationName, pokedexes }
    versionInfoCache.set(key, info)
    return info
  } catch (err) {
    console.error('Failed to fetch version info:', key, err)
    return null
  }
}

/**
 * Return the display name for an egg group, adjusted for the selected generation.
 *
 * PokeAPI uses the original Stadium 2-era internal names (ground, plant,
 * humanshape, indeterminate, no-eggs).  The in-game names were updated:
 *   - Gen 4 (Diamond/Pearl): ground → Field, plant → Grass,
 *     humanshape → Human-Like, indeterminate → Amorphous
 *   - Gen 5 (Black/White): no-eggs → No Eggs Discovered
 *
 * For gens before those thresholds we display the legacy name; otherwise the
 * modern one.  If no generation is provided we default to the modern name.
 */
const eggGroupModernNames = {
  'ground':        'Field',
  'plant':         'Grass',
  'humanshape':    'Human-Like',
  'indeterminate': 'Amorphous',
  'no-eggs':       'No Eggs Discovered',
}

const eggGroupLegacyNames = {
  'ground':        'Ground',
  'plant':         'Plant',
  'humanshape':    'Humanshape',
  'indeterminate': 'Indeterminate',
  'no-eggs':       'No Eggs',
}

export function getEggGroupDisplayName(apiName, generationNum) {
  // Groups that changed in Gen 4
  if (['ground', 'plant', 'humanshape', 'indeterminate'].includes(apiName)) {
    if (generationNum && generationNum < 4) return eggGroupLegacyNames[apiName]
    return eggGroupModernNames[apiName]
  }
  // "no-eggs" changed in Gen 5
  if (apiName === 'no-eggs') {
    if (generationNum && generationNum < 5) return eggGroupLegacyNames[apiName]
    return eggGroupModernNames[apiName]
  }
  // All other groups: just title-case the API name
  return titleCase(apiName)
}

// Group version names the way the version dropdowns render them: one array
// per generation (ascending), each in release order — [[{ name, display, gen }]].
export function groupVersionsByGen(versionNames) {
  const grouped = new Map()
  ;[...versionNames].sort(compareVersions).forEach(v => {
    const gen = versionGeneration[v] || 0
    if (!grouped.has(gen)) grouped.set(gen, [])
    grouped.get(gen).push({ name: v, display: versionDisplayNames[v] || v, gen })
  })
  return [...grouped.entries()].sort((a, b) => a[0] - b[0]).map(([, items]) => items)
}

// Every version the selectors can offer, grouped for a dropdown, optionally
// narrowed to the ones `keep` accepts.
export function supportedVersionGroups(keep = () => true) {
  const versions = Object.values(generationVersions).flat()
  return groupVersionsByGen(versions.filter(v => isSupportedVersion(v) && keep(v)))
}

/**
 * Static version groups for use as a fallback dropdown before entity-specific
 * versions are loaded.  Capped at MAX_SUPPORTED_GEN (matching the selectors).
 */
export const defaultVersionGroups = supportedVersionGroups()

// Let's Go Pikachu/Eevee dropped abilities, held items and breeding.
const LETS_GO_VERSIONS = new Set(['lets-go-pikachu', 'lets-go-eevee'])

// Abilities arrived in Gen 3 (Ruby/Sapphire); Let's Go removed them.
export function versionHasAbilities(version) {
  return (versionGeneration[version] || 0) >= 3 && !LETS_GO_VERSIONS.has(version)
}

// Breeding arrived in Gen 2 (Gold/Silver). Colosseum, XD, Let's Go and the
// Legends games have no Day Care.
const NO_BREEDING_VERSIONS = new Set([
  'colosseum', 'xd', 'lets-go-pikachu', 'lets-go-eevee', 'legends-arceus', 'legends-za',
])
export function versionHasBreeding(version) {
  return (versionGeneration[version] || 0) >= 2 && !NO_BREEDING_VERSIONS.has(version)
}
