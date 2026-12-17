import { args, getLocation, isCrimboZone } from "../lib";
import { getTasks } from "grimoire-kolmafia";
import { myAdventures, myTurncount } from "kolmafia";

import { GLOBAL_QUEST } from "./global";
import { HELL_QUEST } from "./hell";
import { SETUP_QUEST } from "./setup";

const turncount = myTurncount();
const completed = () =>
  args.turns > 0
    ? myTurncount() - turncount >= args.turns || myAdventures() === 0
    : myAdventures() <= -args.turns;

export default getTasks([
  SETUP_QUEST,
  { ...GLOBAL_QUEST, completed },
  { ...HELL_QUEST, completed, ready: () => isCrimboZone(getLocation()) },
]);
