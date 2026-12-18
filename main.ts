// Luxury vanilla-coffee room scent from ordinary kitchen ingredients:
// a gentle stovetop simmer, room scent only, no skin use, no solvents.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `VANILLA-COFFEE ROOM SCENT (stovetop simmer, room only)
Ingredients: 500 ml water, 2 tbsp ground coffee, 1 tsp vanilla extract, 1 tbsp brown sugar, 1 cinnamon stick or 1/2 tsp cinnamon, 2 strips orange peel, pinch of salt.
Method:
1. Add everything to a small saucepan and bring just to a gentle simmer — never a rolling boil.
2. Lower heat to the smallest flame; simmer uncovered 20-30 minutes, topping up water if it drops by half.
3. Turn off heat and let the pan sit warm; the scent keeps drifting for another hour.
Scent: warm cafe vanilla first, then roasted coffee, soft caramel and a whisper of orange — cosy, not sweet-shop.
Safety: room scent only, not for skin. Never leave a simmering pan unattended.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
