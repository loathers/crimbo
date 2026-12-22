import {
  Monster,
  availableChoiceOptions,
  currentRound,
  getMonsters,
  handlingChoice,
  myTurncount,
  runChoice,
  visitUrl,
} from "kolmafia";
import { $location, maxBy } from "libram";

const GRID_SIZE = 1333;
const GRID_CENTRE = 666;
const ROOM_CODE_COUNT = 26 * 26 * 26;
const UPDATE_OVERLAP = 50;
const ELEMENTS = ["", "physical", "hot", "cold", "stench", "spooky", "sleaze"];

// [grid index, element | exits << 3, code, POI prototype, POI title, guard tower, POI image]
type RoomRow = [number, number, number, number, string, number, string];
// tower grid index -> [the tower outside it, open]
type Towers = Record<string, [number, number]>;
type Words = Record<string, string[]>;
type Protos = Record<string, { k: string }>;
type Updates = {
  rooms: RoomRow[];
  protos?: Protos;
  towers?: Towers;
  spent?: number[];
  towersused?: number[];
  seq: number;
  more: boolean;
};

export type Room = {
  index: number;
  x: number;
  y: number;
  letters: string;
  name: string;
  // physical in the default region, else hot, cold, stench, spooky or sleaze
  element: string;
  gate: number;
  proto: number;
};

let words: Words | null = null;
let towers: Towers = {};
const protos: Protos = {};
let spent = new Set<number>();
let towersUsed = new Set<number>();
let seq = 0;
const rows = new Map<number, RoomRow>();
let rooms: Room[] | null = null;
let monstersByLetter: Map<string, Monster> | null = null;

function pageVar<T>(page: string, name: string): T | null {
  const match = page.match(
    new RegExp(`^var ${name} = (.+?);\\s*(?://|$)`, "m"),
  );
  return match ? (JSON.parse(match[1]) as T) : null;
}

function fetchUpdates(since: number): void {
  for (let more = true; more;) {
    const updates = JSON.parse(
      visitUrl(`crimbo26.php?action=updates&since=${since}&mine=1`, false),
    ) as Updates;
    for (const row of updates.rooms) rows.set(row[0], row);
    Object.assign(protos, updates.protos);
    if (updates.towers) towers = updates.towers;
    if (updates.spent) spent = new Set(updates.spent);
    if (updates.towersused) towersUsed = new Set(updates.towersused);
    more = updates.more && updates.seq > since;
    since = updates.seq;
    seq = Math.max(seq, updates.seq);
  }
  rooms = null;
}

export function refreshLabyrinth(): void {
  if (words) {
    fetchUpdates(Math.max(0, seq - UPDATE_OVERLAP));
    return;
  }
  const page = visitUrl("crimbo26.php", false);
  const live = pageVar<{ towers?: Towers; protos?: Protos }>(page, "LIVE");
  words = pageVar<Words>(page, "WORDS");
  if (!words || !live) throw new Error("Could not read the Hell Labyrinth map");
  towers = live.towers ?? {};
  Object.assign(protos, live.protos);
  fetchUpdates(0);
}

// A room is locked while any guard tower on its chain, innermost first, is closed.
function isLocked(gate: number): boolean {
  for (let hops = 0; gate && hops < 100; hops++) {
    const tower = towers[gate];
    if (!tower) return false;
    if (!tower[1]) return true;
    gate = tower[0];
  }
  return false;
}

function toRoom(row: RoomRow, zoneWords: Words): Room | null {
  const element = ELEMENTS[row[1] & 7];
  const code = row[2];
  if (!element || code >= ROOM_CODE_COUNT) return null;
  const letters = [
    Math.floor(code / 676),
    Math.floor(code / 26) % 26,
    code % 26,
  ];
  const lists = [
    zoneWords[`${element}_1`],
    zoneWords[`${element}_2`],
    zoneWords.all_3,
  ];
  const parts = letters.map((letter, index) => lists[index]?.[letter] ?? "");
  if (parts.some((part) => !part)) return null;
  return {
    index: row[0],
    x: (row[0] % GRID_SIZE) - GRID_CENTRE,
    y: Math.floor(row[0] / GRID_SIZE) - GRID_CENTRE,
    letters: letters.map((letter) => String.fromCharCode(97 + letter)).join(""),
    name: `The ${parts.map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")}`,
    element,
    gate: row[5],
    proto: row[3],
  };
}

/**
 * @returns The open rooms with a valid zone that no closed guard tower locks.
 */
export function openRooms(): Room[] {
  if (!words) refreshLabyrinth();
  const zoneWords = words ?? {};
  rooms ??= [...rows.values()]
    .map((row) => toRoom(row, zoneWords))
    .filter((room): room is Room => room !== null && !isLocked(room.gate));
  return rooms;
}

/**
 * @returns Whether the room is in an elemental region, which costs HP every combat round.
 */
export function isElementalRoom(room: Room): boolean {
  return room.element !== "physical";
}

export function roomDistance(room: Room): number {
  return Math.hypot(room.x, room.y);
}

// Zones farther from the start are better, e.g. their monsters drop Hell gems more often.
export function farthestRoom(candidates: Room[]): Room | null {
  return candidates.length ? maxBy(candidates, roomDistance) : null;
}

/**
 * @param letters The zone's three letters, e.g. "fxw" for The Fiendish X-Ray Windmill.
 * @param element Only rooms of this element, e.g. "physical"; any element when absent.
 * @returns The open room with those letters farthest from the start.
 */
export function roomWithLetters(letters: string, element?: string): Room {
  const room = farthestRoom(
    openRooms().filter(
      (room) =>
        room.letters === letters && (!element || room.element === element),
    ),
  );
  if (!room) {
    throw new Error(
      `No open, unlocked ${element ? `${element} ` : ""}Hell Labyrinth zone with the letters ${letters}`,
    );
  }
  return room;
}

/**
 * @returns The 26 labyrinth monsters by their zone letter.
 */
export function labyrinthMonsters(): Map<string, Monster> {
  monstersByLetter ??= new Map(
    getMonsters($location`Endless Hell Labyrinth`).flatMap((monster) => {
      const letter = /^hellmob([a-z])\.gif$/.exec(monster.image)?.[1];
      return letter ? [[letter, monster] as const] : [];
    }),
  );
  return monstersByLetter;
}

export function roomMonsters(room: Room): Monster[] {
  const monsters = labyrinthMonsters();
  return [...room.letters].flatMap((letter) => monsters.get(letter) ?? []);
}

/**
 * @param kind The POI prototype's key, e.g. "trial" for a pile of gems.
 * @returns The unlocked POIs of that kind this player can still use.
 */
export function availablePois(kind: string): Room[] {
  return openRooms().filter(
    (room) => protos[room.proto]?.k === kind && !spent.has(room.index),
  );
}

/**
 * @returns The guard towers this player can still fight: standing, unlocked and not fought out.
 */
export function availableTowers(): Room[] {
  return availablePois("guardtower").filter(
    (room) => towers[room.index]?.[1] === 0 && !towersUsed.has(room.index),
  );
}

export function adventureIn(room: Room): void {
  const turns = myTurncount();
  const page = visitUrl(
    `crimbo26.php?action=adventure&pos=${room.x},${room.y}`,
    false,
  );
  if (handlingChoice()) runChoice(-1);
  // a fight the autoattack already won leaves no round and, when free, no turn
  else if (
    currentRound() === 0 &&
    !page.includes("MONSTERID") &&
    myTurncount() === turns
  ) {
    throw new Error(
      `Could not adventure in ${room.name} at ${room.x}, ${room.y}`,
    );
  }
}

/**
 * Opens a room's POI choice.
 * @returns The POI's page and its choice's options, empty when no choice opened.
 */
export function visitPoi(room: Room): {
  page: string;
  options: Record<number, string>;
} {
  const page = visitUrl(
    `crimbo26.php?action=poi&pos=${room.x},${room.y}`,
    false,
  );
  return { page, options: handlingChoice() ? availableChoiceOptions() : {} };
}

export function leavePoi(): void {
  visitUrl("crimbo26.php?action=leave", false);
}
