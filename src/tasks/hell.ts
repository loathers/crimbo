import { CrimboStrategy, CrimboTask } from "../engine";
import {
  Room,
  adventureIn,
  availableTowers,
  farthestRoom,
  isElementalRoom,
  labyrinthMonsters,
  leavePoi,
  openRooms,
  refreshLabyrinth,
  roomMonsters,
  roomWithLetters,
  visitPoi,
} from "../labyrinth";
import { args, getLocation, printh } from "../lib";
import Macro from "../macro";
import { taskOutfit } from "../outfit";
import { OutfitSpec, Quest } from "grimoire-kolmafia";
import {
  Item,
  Monster,
  Skill,
  haveEquipped,
  lastMonster,
  mallPrice,
  monsterFactoidsAvailable,
  myAdventures,
  runChoice,
} from "kolmafia";
import {
  $effect,
  $item,
  $items,
  $skill,
  CombatLoversLocket,
  get,
  have,
} from "libram";

const MAX_FACTOIDS = 3;
const LOCKET = $item`combat lover's locket`;

type HellActivity = {
  done: () => boolean;
  room: () => Room | null;
  adventure: () => void;
  outfit?: () => OutfitSpec;
  post?: () => void;
};

let hellRoom: Room | null = null;
function areaRoom(): Room {
  hellRoom ??= roomWithLetters((args.poi ?? "").toLowerCase());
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

  const scored = rooms.map((room) => ({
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
    ({ index }) => !finishedTowers.has(index),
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
    const options = visitPoi(tower);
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

const ACTIVITIES: Record<string, HellActivity> = {
  adventure: ADVENTURE,
  factoids: FACTOIDS,
  towers: TOWERS,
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
    completed: () => activity().done() || fragment.completed(),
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
        taskOutfit(
          { isFree: false, wandererType: getLocation() },
          hellOutfit(),
        ),
      sobriety: "either",
    },
  ] as CrimboTask[],
};
