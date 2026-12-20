import { CrimboStrategy, CrimboTask } from "../engine";
import {
  Room,
  adventureIn,
  availablePois,
  availableTowers,
  farthestRoom,
  isElementalRoom,
  labyrinthMonsters,
  leavePoi,
  openRooms,
  refreshLabyrinth,
  roomDistance,
  roomMonsters,
  roomWithLetters,
  visitPoi,
} from "../labyrinth";
import { args, getLocation, printh } from "../lib";
import Macro from "../macro";
import { taskOutfit } from "../outfit";
import { OutfitSpec, Quest } from "grimoire-kolmafia";
import {
  Familiar,
  Item,
  Monster,
  Skill,
  availableAmount,
  familiarWeight,
  haveEquipped,
  lastMonster,
  mallPrice,
  monsterFactoidsAvailable,
  myAdventures,
  numericModifier,
  runChoice,
  weightAdjustment,
} from "kolmafia";
import {
  $effect,
  $familiar,
  $familiars,
  $item,
  $items,
  $skill,
  CombatLoversLocket,
  get,
  have,
  maxBy,
} from "libram";

const MAX_FACTOIDS = 3;
const LOCKET = $item`combat lover's locket`;

type HellActivity = {
  done: () => boolean;
  room: () => Room | null;
  adventure: () => void;
  // merged into the farming outfit
  outfit?: () => OutfitSpec;
  // worn instead of the farming outfit
  ownOutfit?: () => OutfitSpec;
  noncombat?: boolean;
  post?: () => void;
};

const inElement = (room: Room) =>
  !args.element || room.element === args.element;

let hellRoom: Room | null = null;
function areaRoom(): Room {
  hellRoom ??= roomWithLetters((args.poi ?? "").toLowerCase(), args.element);
  return hellRoom;
}

const ADVENTURE: HellActivity = {
  done: () => false,
  room: areaRoom,
  adventure: () => adventureIn(areaRoom()),
};

// KoLmafia doesn't cache a monster missing from your Manuel, so every uncached lookup is a page request.
const factoidCounts = new Map<Monster, number>();
function factoids(monster: Monster): number {
  let count = factoidCounts.get(monster);
  if (count === undefined) {
    count = monsterFactoidsAvailable(monster, false);
    factoidCounts.set(monster, count);
  }
  return count;
}

let factoidRoom: Room | null = null;
let factoidLetters = "";
let factoidRooms: Room[] | null = null;
// The room with the most monsters still missing factoids, staying put on a tie.
function chooseFactoidRoom(): Room | null {
  const letters = [...labyrinthMonsters()]
    .filter(([, monster]) => factoids(monster) < MAX_FACTOIDS)
    .map(([letter]) => letter)
    .join("");
  const rooms = openRooms();
  if (letters === factoidLetters && rooms === factoidRooms) return factoidRoom;
  factoidLetters = letters;
  factoidRooms = rooms;

  const scored = rooms.filter(inElement).map((room) => ({
    room,
    score: [...room.letters].filter((letter) => letters.includes(letter))
      .length,
  }));
  const top = scored.reduce((best, { score }) => Math.max(best, score), 0);
  const best = scored
    .filter(({ score }) => top && score === top)
    .map(({ room }) => room);
  factoidRoom =
    best.find(({ index }) => index === factoidRoom?.index) ??
    farthestRoom(best);
  return factoidRoom;
}

// The locket's monster list can't be read once its reminisces are spent, so then none count as known.
let locketKnown: Set<Monster> | null = null;
const locketFought = new Set<Monster>();
function needsLocket(monster: Monster): boolean {
  if (!CombatLoversLocket.have()) return false;
  locketKnown ??= new Set(
    CombatLoversLocket.reminiscesLeft() > 0
      ? CombatLoversLocket.unlockedLocketMonsters()
      : [],
  );
  return !locketKnown.has(monster) && !locketFought.has(monster);
}

const FACTOIDS: HellActivity = {
  done: () => !chooseFactoidRoom(),
  room: chooseFactoidRoom,
  adventure: () => {
    const room = chooseFactoidRoom();
    if (room) adventureIn(room);
  },
  outfit: () => {
    const room = chooseFactoidRoom();
    return room && roomMonsters(room).some(needsLocket)
      ? { equip: [LOCKET] }
      : {};
  },
  post: () => {
    const monster = lastMonster();
    if (factoidCounts.has(monster)) {
      factoidCounts.set(monster, monsterFactoidsAvailable(monster, false));
    }
    if (haveEquipped(LOCKET)) locketFought.add(monster);
  },
};

const finishedTowers = new Set<number>();
let towerRoom: Room | null = null;
function chooseTower(): Room | null {
  const towers = availableTowers().filter(
    (room) => inElement(room) && !finishedTowers.has(room.index),
  );
  towerRoom =
    towers.find(({ index }) => index === towerRoom?.index) ??
    farthestRoom(towers);
  return towerRoom;
}

const TOWERS: HellActivity = {
  done: () => !chooseTower(),
  room: chooseTower,
  adventure: () => {
    const tower = chooseTower();
    if (!tower) return;
    const { options } = visitPoi(tower);
    const fight = Object.entries(options).find(([, text]) =>
      /attack|fight/i.test(text),
    );
    if (fight) {
      runChoice(Number(fight[0]));
      return;
    }
    printh(
      `No fight option at the guard tower in ${tower.name} (${tower.x}, ${tower.y}): ${JSON.stringify(options)}`,
    );
    finishedTowers.add(tower.index);
  },
  post: () => {
    leavePoi();
    refreshLabyrinth();
  },
};

const PILE_GEMS = new Map<string, Item>([
  ["hot", $item`Hell ruby`],
  ["cold", $item`Hell sapphire`],
  ["stench", $item`Hell emerald`],
  ["spooky", $item`Hell hematite`],
  ["sleaze", $item`Hell amethyst`],
]);
// The spreadsheet's piles need about 1 resistance per 15 squares from the start; a visit shows a pile's own requirement.
const PILE_DISTANCE_PER_RESISTANCE = 15;
const pileRequirements = new Map<number, number>();
const unreachablePiles = new Set<number>();

function resistanceModifier(element: string): string {
  return `${element.charAt(0).toUpperCase()}${element.slice(1)} Resistance`;
}

function pileRequirement(pile: Room): number {
  return (
    pileRequirements.get(pile.index) ??
    Math.ceil(roomDistance(pile) / PILE_DISTANCE_PER_RESISTANCE)
  );
}

function gemPiles(element: string): Room[] {
  return availablePois("trial").filter(
    (room) =>
      room.element === element &&
      inElement(room) &&
      !unreachablePiles.has(room.index),
  );
}

// The elemental gem you have fewest of, among those with a pile left in reach.
function pileGem(): { element: string; gem: Item } | null {
  const gems = [...PILE_GEMS]
    .filter(([element]) => gemPiles(element).length > 0)
    .map(([element, gem]) => ({ element, gem }));
  return gems.length
    ? maxBy(gems, ({ gem }) => availableAmount(gem), true)
    : null;
}

const EQUIPMENT_FAMILIARS = $familiars`Disembodied Hand, Left-Hand Man`;
const resistanceSwitches = new Map<string, string[]>();
function resistanceFamiliarSwitches(modifier: string): string[] {
  let switches = resistanceSwitches.get(modifier);
  if (!switches) {
    switches = Familiar.all()
      .filter(
        (familiar) =>
          have(familiar) &&
          (EQUIPMENT_FAMILIARS.includes(familiar) ||
            numericModifier(
              familiar,
              modifier,
              familiarWeight(familiar) + weightAdjustment(),
              $item.none,
            ) > 0),
      )
      .map((familiar) => `+switch ${familiar}`);
    resistanceSwitches.set(modifier, switches);
  }
  return switches;
}

// The resistance a pile's page asks for, if it names one.
function requiredResistance(page: string): number | null {
  const text = page.replace(/<[^>]*>/g, " ");
  const match =
    /(\d+)[^\d.]{0,40}resist/i.exec(text) ??
    /resist[^\d.]{0,40}?(\d+)/i.exec(text);
  return match ? Number(match[1]) : null;
}

let pileVisit: {
  pile: Room;
  gem: Item;
  amount: number;
  resistance: number;
} | null = null;
const PILES: HellActivity = {
  done: () => !pileGem(),
  room: () => null,
  noncombat: true,
  ownOutfit: () => {
    const target = pileGem();
    if (!target) return {};
    const modifier = resistanceModifier(target.element);
    return { modifier: [modifier, ...resistanceFamiliarSwitches(modifier)] };
  },
  adventure: () => {
    const target = pileGem();
    if (!target) return;
    const { element, gem } = target;
    const resistance = numericModifier(resistanceModifier(element));
    const piles = gemPiles(element);
    const pile = farthestRoom(
      piles.filter((room) => pileRequirement(room) <= resistance),
    );
    if (!pile) {
      printh(
        `No ${element} gem pile is in reach of ${resistance} ${resistanceModifier(element)}`,
      );
      for (const room of piles) unreachablePiles.add(room.index);
      return;
    }

    const { page, options } = visitPoi(pile);
    const required = requiredResistance(page);
    if (required !== null) {
      pileRequirements.set(pile.index, required);
      if (required > resistance) return;
    }
    const take = Object.entries(options).find(([, label]) =>
      /pick them up/i.test(label),
    );
    if (!take) {
      printh(
        `No gem option at the pile in ${pile.name} (${pile.x}, ${pile.y}): ${JSON.stringify(options)}`,
      );
      unreachablePiles.add(pile.index);
      return;
    }
    pileVisit = { pile, gem, amount: availableAmount(gem), resistance };
    runChoice(Number(take[0]));
  },
  post: () => {
    if (pileVisit && availableAmount(pileVisit.gem) <= pileVisit.amount) {
      pileRequirements.set(pileVisit.pile.index, pileVisit.resistance + 1);
    }
    pileVisit = null;
    leavePoi();
    refreshLabyrinth();
  },
};

// The farthest unspent POI of a kind, taken with its option that costs a turn.
function poiActivity(kind: string, ownOutfit?: () => OutfitSpec): HellActivity {
  const finished = new Set<number>();
  const choose = () =>
    farthestRoom(
      availablePois(kind).filter(
        (room) => inElement(room) && !finished.has(room.index),
      ),
    );
  return {
    done: () => !choose(),
    room: () => null,
    noncombat: true,
    ownOutfit,
    adventure: () => {
      const poi = choose();
      if (!poi) return;
      const { options } = visitPoi(poi);
      // POI actions show their turn cost, e.g. "Pick them Up (1)" or "Mine the Vein (1 Adventure)"
      const take = Object.entries(options).find(([, label]) =>
        /\(1(?: Adventure)?\)$/i.test(label),
      );
      if (take) {
        runChoice(Number(take[0]));
        return;
      }
      printh(
        `No ${kind} option in ${poi.name} (${poi.x}, ${poi.y}): ${JSON.stringify(options)}`,
      );
      finished.add(poi.index);
    },
    post: () => {
      leavePoi();
      refreshLabyrinth();
    },
  };
}

const MEAT = poiActivity("meat");

const VEIN_PICKAXES = $items`7-Foot Dwarven mattock, Mer-kin digpick, dwarvish war mattock`;
const UNTESTED_PICKAXES = $items`cyber-mattock, high-energy mining laser, high-temperature mining drill, battery-powered drill`;
const HAND = $familiar`Disembodied Hand`;
const VEIN = poiActivity("vein", () => ({
  ...(have(HAND) ? { familiar: HAND } : {}),
  bonuses: new Map([
    ...VEIN_PICKAXES.map((pickaxe) => [pickaxe, 200] as const),
    ...UNTESTED_PICKAXES.map((pickaxe) => [pickaxe, 100] as const),
  ]),
}));

const ACTIVITIES: Record<string, HellActivity> = {
  adventure: ADVENTURE,
  factoids: FACTOIDS,
  towers: TOWERS,
  piles: PILES,
  meat: MEAT,
  vein: VEIN,
};
const activity = () => ACTIVITIES[args.mode] ?? ADVENTURE;
const hellOutfit = () => activity().outfit?.() ?? {};
const isElemental = () => {
  const room = activity().room();
  return room !== null && isElementalRoom(room);
};

function freeKillTask(
  fragment: Omit<CrimboTask, "do" | "sobriety" | "name" | "outfit" | "combat">,
  action: Item | Skill,
  source: OutfitSpec = {},
): CrimboTask {
  return {
    name: `${action}`,
    do: () => activity().adventure(),
    post: () => activity().post?.(),
    sobriety: "sober",
    outfit: () =>
      taskOutfit(
        { isFree: true, wandererType: getLocation() },
        source,
        hellOutfit(),
      ),
    combat: new CrimboStrategy(() =>
      Macro.crimboKillWith(action, isElemental()),
    ),
    ...fragment,
    completed: () =>
      activity().noncombat || activity().done() || fragment.completed(),
  };
}

// function freeRunTask(
//   fragment: Omit<CrimboTask, "do" | "sobriety" | "name" | "outfit" | "combat">,
//   action: Item | Skill,
//   source: OutfitSpec = {},
// ): CrimboTask {
//   return {
//     name: `${action}`,
//     do: () => getLocation(),
//     sobriety: "sober",
//     outfit: () => islandOutfit("freerun", source),
//     combat: new CrimboStrategy(() => Macro.crimboRunWith(action, isElemental())),
//     ...fragment,
//   };
// }

// const NC_FORCERS = [
//       {
//       name: "Clara's Bell",
//       completed: () => get("_claraBellUsed"),
//       ready: () => have($item`Clara's bell`),
//       do: () => use($item`Clara's bell`),
//       sobriety: "either",
//     },
//     {
//       name: "Pillkeeper",
//       completed: () => get("_freePillKeeperUsed"),
//       ready: () => have($item`Eight Days a Week Pill Keeper`),
//       do: () => cliExecute("pillkeeper noncombat"),
//       sobriety: "either",
//     },
//     {
//       name: "Fiesta Exit",
//       completed: () => CinchoDeMayo.currentCinch() < 60,
//       ready: () => CinchoDeMayo.have(),
//       do: () => useSkill($skill`Cincho: Fiesta Exit`),
//       sobriety: "either",
//     },
//     {
//       name: "Apriling Tuba",
//       completed: () => !AprilingBandHelmet.canPlay("Apriling band tuba"),
//       do: () => AprilingBandHelmet.play("Apriling band tuba"),
//       sobriety: "either",
//     },
// ];

export const HELL_QUEST: Quest<CrimboTask> = {
  name: "Crimbo26",
  tasks: [
    // {
    //   name: "Forced Noncombat",
    //   completed: () => !get("noncombatForcerActive"),
    //   do: () => getLocation(),
    //   sobriety: "either",
    //   outfit: () => ({
    //     ...(myInebriety() > inebrietyLimit()
    //       ? { offhand: $item`Drunkula's wineglass` }
    //       : {}),
    //   }),
    // },
    // Timer Free Kills
    freeKillTask(
      {
        completed: () => have($effect`Everything Looks Yellow`),
        ready: () =>
          have($item`Jurassic Parka`) && have($skill`Torso Awareness`),
      },
      $skill`Spit jurassic acid`,
      {
        shirt: $item`Jurassic Parka`,
        modes: {
          parka: "dilophosaur",
        },
      },
    ),
    freeKillTask(
      {
        completed: () => have($effect`Everything Looks Red`),
        ready: () => have($skill`Free-For-All`),
      },
      $skill`Free-For-All`,
    ),
    // Timer Free Runs
    // freeRunTask(
    //   {
    //     ready: () => AsdonMartin.installed(),
    //     prepare: () => AsdonMartin.fillTo(50),
    //     completed: () => true,
    //     // getBanishedMonsters().has($skill`Asdon Martin: Spring-Loaded Front Bumper`),
    //   },
    //   $skill`Asdon Martin: Spring-Loaded Front Bumper`,
    // ),
    // freeRunTask(
    //   {
    //     ready: () => have($item`spring shoes`),
    //     completed: () => have($effect`Everything Looks Green`),
    //   },
    //   $skill`Spring Away`,
    //   { acc1: $item`spring shoes` },
    // ),
    // freeRunTask(
    //   {
    //     completed: () => get("cosmicBowlingBallReturnCombats") >= 1,
    //     ready: () => get("hasCosmicBowlingBall"),
    //   },
    //   $skill`Bowl a Curveball`,
    // ),
    // NC Forcers
    //...NC_FORCERS,
    // Free Kills
    freeKillTask(
      { completed: () => get("shockingLickCharges") === 0 },
      $skill`Shocking Lick`,
    ),
    freeKillTask(
      {
        completed: () => get("_firedJokestersGun"),
        ready: () => have($item`The Jokester's gun`),
      },
      $skill`Fire the Jokester's Gun`,
      { weapon: $item`The Jokester's gun` },
    ),
    freeKillTask(
      {
        completed: () => get("_shatteringPunchUsed") >= 3,
        ready: () => have($skill`Shattering Punch`),
      },
      $skill`Shattering Punch`,
    ),
    freeKillTask(
      {
        completed: () => get("_gingerbreadMobHitUsed"),
        ready: () => have($skill`Gingerbread Mob Hit`),
      },
      $skill`Gingerbread Mob Hit`,
    ),
    freeKillTask(
      {
        completed: () => get("_shadowBricksUsed") >= 13,
        ready: () => mallPrice($item`shadow brick`) < get("valueOfAdventure"),
        acquire: [
          {
            item: $item`shadow brick`,
          },
        ],
      },
      $item`shadow brick`,
    ),
    freeKillTask(
      {
        completed: () => get("_usedReplicaBatoomerang") >= 3,
        ready: () => have($item`replica bat-oomerang`),
      },
      $item`replica bat-oomerang`,
    ),
    freeKillTask(
      {
        completed: () => get("_chestXRayUsed") >= 3,
        ready: () => have($item`Lil' Doctor™ bag`),
      },
      $skill`Chest X-Ray`,
      { acc1: $item`Lil' Doctor™ bag` },
    ),
    freeKillTask(
      {
        completed: () => get("_assertYourAuthorityCast") >= 3,
        ready: () =>
          $items`Sheriff moustache, Sheriff badge, Sheriff pistol`.every((it) =>
            have(it),
          ),
      },
      $skill`Assert your Authority`,
      {
        weapon: $item`Sheriff pistol`,
        acc1: $item`Sheriff badge`,
        acc2: $item`Sheriff moustache`,
      },
    ),
    // Free Runs
    // freeRunTask(
    //   {
    //     completed: () => get("_feelHatredUsed") >= 3,
    //     ready: () => have($skill`Emotionally Chipped`),
    //   },
    //   $skill`Feel Hatred`,
    // ),
    // freeRunTask(
    //   {
    //     completed: () => get("_snokebombUsed") >= 3,
    //     ready: () => have($skill`Snokebomb`),
    //   },
    //   $skill`Snokebomb`,
    // ),
    // freeRunTask(
    //   {
    //     completed: () => get("_reflexHammerUsed") >= 3,
    //     ready: () => have($item`Lil' Doctor™ bag`),
    //   },
    //   $skill`Reflex Hammer`,
    //   { acc1: $item`Lil' Doctor™ bag` },
    // ),
    // Regular Attack
    {
      name: "Hell Adventuring",
      completed: () => myAdventures() === 0 || activity().done(),
      do: () => activity().adventure(),
      post: () => activity().post?.(),
      combat: new CrimboStrategy(() => Macro.crimboCombat(isElemental())),
      outfit: () =>
        activity().ownOutfit?.() ??
        taskOutfit(
          { isFree: false, wandererType: getLocation() },
          hellOutfit(),
        ),
      sobriety: "either",
    },
  ] as CrimboTask[],
};
