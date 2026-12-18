import { Args } from "grimoire-kolmafia";
import { myAdventures } from "kolmafia";
import {
  $items,
  $slots,
  Session,
  setDefaultMaximizeOptions,
  sinceKolmafiaRevision,
} from "libram";

import { defaultEffects, prebuff } from "./effects";
import { CrimboEngine } from "./engine";
import { args, monsterManuelAvailable, printh } from "./lib";
import Tasks from "./tasks";

export function main(command?: string) {
  Args.fill(args, command);

  if (args.help) {
    Args.showHelp(args);
    return;
  }

  if (args.mode === "adventure" && !/^[a-z]{3}$/i.test(args.poi ?? "")) {
    throw new Error(
      "mode=adventure needs poi, the three letters of a labyrinth zone (e.g. poi=fxw)",
    );
  }

  if (args.mode === "factoids" && !monsterManuelAvailable()) {
    throw new Error("mode=factoids needs a Monster Manuel");
  }

  setDefaultMaximizeOptions({
    preventEquip: $items`familiar shackle`,
    preventSlot: $slots`crown-of-thrones, buddy-bjorn`,
  });

  sinceKolmafiaRevision(29524); // Endless Hell Labyrinth monsters

  const targetTurns =
    args.turns > 0 && args.turns !== Infinity
      ? args.turns
      : // Add args.turns to adventures in case it's a negative input, harmless if it's 0
        // Multiply by 1.3 as a generous estimate of turngen from things like gnome and mafia ring
        Math.ceil((myAdventures() + (args.turns < 0 ? args.turns : 0)) * 1.3);
  prebuff(targetTurns);
  const engine = new CrimboEngine(Tasks, {
    default_task_options: { effects: defaultEffects() },
  });
  engine.print();

  const sessionStart = Session.current();

  try {
    engine.run();
  } finally {
    engine.destruct();
  }

  const sessionResults = Session.current().diff(sessionStart);

  printh(`SESSION RESULTS:`);
  for (const [item, count] of sessionResults.items.entries()) {
    printh(`ITEM ${item} QTY ${count}`);
  }
}
