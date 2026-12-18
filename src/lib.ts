import { Args } from "grimoire-kolmafia";
import {
  Location,
  canEquip,
  inebrietyLimit,
  isDarkMode,
  myAdventures,
  myFamiliar,
  myInebriety,
  myPrimestat,
  myTurncount,
  print,
  visitUrl,
} from "kolmafia";
import {
  $familiar,
  $item,
  $location,
  $stat,
  Counter,
  SourceTerminal,
  get,
  have,
} from "libram";

export function shouldRedigitize(): boolean {
  const digitizesLeft = SourceTerminal.getDigitizeUsesRemaining();
  const monsterCount = SourceTerminal.getDigitizeMonsterCount() + 1;
  // triangular number * 10 - 3
  const digitizeAdventuresUsed = monsterCount * (monsterCount + 1) * 5 - 3;
  // Redigitize if fewer adventures than this digitize usage.
  return (
    SourceTerminal.have() &&
    SourceTerminal.canDigitize() &&
    myAdventures() / 0.96 < digitizesLeft * digitizeAdventuresUsed
  );
}

const HIGHLIGHT = isDarkMode() ? "yellow" : "blue";
export function printh(message: string) {
  print(message, HIGHLIGHT);
}

export function printd(message: string) {
  if (args.debug) {
    print(message, HIGHLIGHT);
  }
}

let monsterManuelCached: boolean | undefined = undefined;
export function monsterManuelAvailable(): boolean {
  if (monsterManuelCached !== undefined) return Boolean(monsterManuelCached);
  monsterManuelCached = visitUrl("questlog.php?which=3").includes(
    "Monster Manuel",
  );
  return Boolean(monsterManuelCached);
}

export function sober() {
  return (
    myInebriety() <=
    inebrietyLimit() + (myFamiliar() === $familiar`Stooper` ? -1 : 0)
  );
}

export const args = Args.create(
  "crimbo26",
  "A script for farming skeleton stuff",
  {
    ascend: Args.flag({
      help: "Whether you plan to ascend right after this",
      default: false,
    }),
    turns: Args.number({
      help: "The number of turns to run (use negative numbers for the number of turns remaining)",
      default: Infinity,
    }),
    location: Args.location({
      help: "The location to adventure in.",
      default: $location`Endless Hell Labyrinth`,
    }),
    mode: Args.string({
      help: "What to do in the Endless Hell Labyrinth.",
      options: [
        ["adventure", "Adventure in the zone given by poi."],
        ["factoids", "Collect factoids for monsters."],
        ["towers", "Fight in guard towers."],
        ["piles", "Collect gem piles."],
        ["meat", "Collect meat mounds."],
        ["vein", "Mine gem veins."],
      ],
      default: "adventure",
    }),
    poi: Args.string({
      help: "The three letters POI.",
    }),
    element: Args.string({
      help: "Only visit rooms of this element.",
      options: [
        ["physical"],
        ["hot"],
        ["cold"],
        ["stench"],
        ["spooky"],
        ["sleaze"],
      ],
    }),
    shrub: Args.boolean({
      help: "Whether to use the Crimbo Shrub when farming Crimbo zones.",
      default: false,
    }),
    debug: Args.flag({
      help: "Turn on debug printing",
      default: false,
    }),
  },
);

export type RealmType =
  "spooky" | "stench" | "hot" | "cold" | "sleaze" | "fantasy" | "pirate";
export function realmAvailable(identifier: RealmType): boolean {
  if (identifier === "fantasy") {
    return get(`_frToday`) || get(`frAlways`);
  } else if (identifier === "pirate") {
    return get(`_prToday`) || get(`prAlways`);
  }
  return (
    get(`_${identifier}AirportToday`, false) ||
    get(`${identifier}AirportAlways`, false)
  );
}

function untangleDigitizes(turnCount: number, chunks: number): number {
  const turnsPerChunk = turnCount / chunks;
  const monstersPerChunk = Math.sqrt((turnsPerChunk + 3) / 5 + 1 / 4) - 1 / 2;
  return Math.round(chunks * monstersPerChunk);
}

/**
 *
 * @returns The number of digitized monsters that we expect to fight today
 */
export function digitizedMonstersRemaining(turns = myTurncount()): number {
  if (!SourceTerminal.have()) return 0;

  const digitizesLeft = SourceTerminal.getDigitizeUsesRemaining();
  if (digitizesLeft === SourceTerminal.getMaximumDigitizeUses()) {
    return untangleDigitizes(turns, SourceTerminal.getMaximumDigitizeUses());
  }

  const monsterCount = SourceTerminal.getDigitizeMonsterCount() + 1;

  const turnsLeftAtNextMonster = turns - Counter.get("Digitize Monster");
  if (turnsLeftAtNextMonster <= 0) return 0;
  const turnsAtLastDigitize =
    turnsLeftAtNextMonster + ((monsterCount + 1) * monsterCount * 5 - 3);
  return (
    untangleDigitizes(turnsAtLastDigitize, digitizesLeft + 1) -
    SourceTerminal.getDigitizeMonsterCount()
  );
}

export const canPickpocket = () =>
  myPrimestat() === $stat`moxie` ||
  [have, canEquip].some((func) => func($item`mime army infiltration glove`));
export const shouldPickpocket = () =>
  myInebriety() <= inebrietyLimit() &&
  canPickpocket() &&
  have($item`deft pirate hook`); // && unlikely to be the guy you can't pickpocket, I guess?

export function getLocation() {
  return args.location;
}

export function isCrimboZone(location: Location): boolean {
  return location.zone.startsWith("Crimbo");
}
