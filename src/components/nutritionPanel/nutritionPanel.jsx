import NutritionCard from "../nutritionCard/nutritionCard";

import caloriesIcon from "../../assets/calorie.png";
import proteineIcon from "../../assets/proteine.png";
import glucideIcon from "../../assets/glucide.png";
import lipideIcon from "../../assets/lipide.png";

const NUTRITION_ITEMS = [
  {
    type: "calories",
    icon: caloriesIcon,
    unit: "kCal",
    label: "Calories",
    countKey: "calorieCount",
  },
  {
    type: "proteine",
    icon: proteineIcon,
    unit: "g",
    label: "Protéines",
    countKey: "proteinCount",
  },
  {
    type: "glucide",
    icon: glucideIcon,
    unit: "g",
    label: "Glucides",
    countKey: "carbohydrateCount",
  },
  {
    type: "lipide",
    icon: lipideIcon,
    unit: "g",
    label: "Lipides",
    countKey: "lipidCount",
  },
];

function NutritionPanel({ nutrition }) {
  if (!nutrition) return null;

  return (
    <aside className="flex h-full min-h-0 w-(--app-dashboard-nutrition-width) shrink-0 flex-col justify-between">
      {NUTRITION_ITEMS.map(({ type, icon, unit, label, countKey }) => (
        <NutritionCard
          key={type}
          type={type}
          icon={icon}
          value={nutrition[countKey]}
          unit={unit}
          label={label}
        />
      ))}
    </aside>
  );
}

export default NutritionPanel;
