import { garboValue } from "../value";
import { Familiar, familiarWeight, weightAdjustment } from "kolmafia";
import {
  $effect,
  $familiar,
  $item,
  $items,
  $location,
  Robortender,
  findLeprechaunMultiplier,
  get,
  have,
  maxBy,
} from "libram";

import { GeneralFamiliar, MenuOptions } from "./lib";

type ConstantValueFamiliar = {
  familiar: Familiar;
  value: (options: MenuOptions) => number;
};

const ownedFamiliars = Familiar.all().filter(have);

const standardFamiliars: ConstantValueFamiliar[] = [
  {
    familiar: $familiar`Obtuse Angel`,
    value: () => 0.02 * garboValue($item`time's arrow`),
  },
  {
    familiar: $familiar`Stocking Mimic`,
    value: ({ allowEquipment }) =>
      (allowEquipment
        ? garboValue(...$items`Polka Pop, BitterSweetTarts, Piddles`) / 6
        : 0) +
      (1 / 3 + (have($effect`Jingle Jangle Jingle`) ? 0.1 : 0)) *
        (familiarWeight($familiar`Stocking Mimic`) + weightAdjustment()),
  },
  {
    familiar: $familiar`Shorter-Order Cook`,
    value: ({ allowEquipment }) =>
      garboValue(
        ...$items`short beer, short stack of pancakes, short stick of butter, short glass of water, short white`,
      ) / (allowEquipment ? 9 : 11),
  },
  {
    familiar: $familiar`Robortender`,
    value: () =>
      garboValue($item`elemental sugarcube`) / 5 +
      (Robortender.currentDrinks().includes($item`Feliz Navidad`)
        ? get("garbo_felizValue", 0) * 0.25
        : 0) +
      (Robortender.currentDrinks().includes($item`Newark`)
        ? get("garbo_newarkValue", 0) * 0.25
        : 0),
  },
  {
    familiar: $familiar`Twitching Space Critter`,

    // Item is ludicrously overvalued and incredibly low-volume.
    // We can remove this cap once the price reaches a lower equilibrium
    // we probably won't, but we can.
    value: () => Math.min(garboValue($item`twitching space egg`) * 0.0002, 690),
  },
  {
    familiar: $familiar`Hobo Monkey`,
    value: () => 75,
  },
  {
    familiar: $familiar`Red-Nosed Snapper`,
    value: ({ location }) =>
      location === $location`Crimbo Train (Caboose)`
        ? garboValue($item`industrial lubricant`) / 11
        : 0,
  },
  {
    familiar: $familiar`Cookbookbat`,
    value: () =>
      (3 *
        garboValue(
          ...$items`Vegetable of Jarlsberg, Yeast of Boris, St. Sneaky Pete's Whey`,
        )) /
      11,
  },
  // For crimbo25, all the mobs in the zones are skeletons so we should only use this familiar there as we have 100% chance of getting a bone
  // {
  //  familiar: $familiar`Skeleton of Crimbo Past`,
  //  value: () => (get("_knuckleboneDrops") < 100 ? 100_000 : 0),
  // },
  ...(ownedFamiliars.length
    ? [
        {
          familiar: maxBy(ownedFamiliars, findLeprechaunMultiplier),
          value: () => 1,
        },
      ]
    : []),
];

export default function getConstantValueFamiliars(
  options: MenuOptions = {},
): GeneralFamiliar[] {
  return standardFamiliars
    .filter(({ familiar }) => have(familiar))
    .map(({ familiar, value }) => ({
      familiar,
      expectedValue: value(options),
      leprechaunMultiplier: findLeprechaunMultiplier(familiar),
      limit: "none",
    }));
}
