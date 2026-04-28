const iconBgByType = {
  calories: "bg-(--app-nutrition-calories-bg)",
  proteine: "bg-(--app-nutrition-proteine-bg)",
  glucide: "bg-(--app-nutrition-glucide-bg)",
  lipide: "bg-(--app-nutrition-lipide-bg)",
};

function NutritionCard({ icon, value, unit, label, type }) {
  const iconBg = iconBgByType[type] ?? "";

  return (
    <div className="flex h-[20%] items-center justify-evenly rounded-[5px] bg-surface">
      <div
        className={`flex size-[60px] items-center justify-center rounded-md ${iconBg}`}
      >
        <img src={icon} alt={label} className="size-[60px]" />
      </div>

      <div>
        <p className="text-xl font-bold">
          {value}
          {unit}
        </p>
        <p className="text-sm text-muted">{label}</p>
      </div>
    </div>
  );
}

export default NutritionCard;
