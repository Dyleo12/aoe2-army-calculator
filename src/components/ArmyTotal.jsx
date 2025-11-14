const resourceColors = {
    Food: "#f28c28",
    Wood: "#8b5a2b",
    Stone: "#7d7d7d",
    Gold: "#ffd700",
};

export default function ArmyTotal({ units, unitCounts, budget = {} }) {
    const armyTotals = { Food: 0, Wood: 0, Stone: 0, Gold: 0, Total: 0 };
    let totalUnits = 0;

    const activeUnits = units.filter(u => (unitCounts[u.id] || 0) > 0);

    activeUnits.forEach(unit => {
        const count = unitCounts[unit.id] || 0;
        totalUnits += count;
        const food = (unit.cost?.Food || 0) * count;
        const wood = (unit.cost?.Wood || 0) * count;
        const stone = (unit.cost?.Stone || 0) * count;
        const gold = (unit.cost?.Gold || 0) * count;
        const total = food + wood + stone + gold;

        armyTotals.Food += food;
        armyTotals.Wood += wood;
        armyTotals.Stone += stone;
        armyTotals.Gold += gold;
        armyTotals.Total += total;
    });

    const getPercentage = (resource) => {
        if (!budget[resource] || budget[resource] <= 0) return 0;
        return (armyTotals[resource] / budget[resource]) * 100;
    };

    return (
        <div
            style={{
                padding: "12px",
                background: "#1e1e2f",
                borderRadius: "12px",
                marginBottom: "15px",
                fontWeight: "bold",
                color: "#fff",
                position: "sticky",
                top: 0,
                zIndex: 10,
                boxShadow: "0 4px 8px rgba(0,0,0,0.3)"
            }}
        >
            {/* Units */}
            <div style={{ marginBottom: "8px", maxHeight: "60px", overflowY: "auto" }}>
                {activeUnits.length === 0}
                {activeUnits.map(unit => (
                    <span
                        key={unit.id}
                        style={{
                            marginRight: "8px",
                            padding: "4px 8px",
                            background: "#333366",
                            borderRadius: "6px",
                            display: "inline-block",
                        }}
                    >
                        <img src={`/img/${unit.id}.png`} alt={unit.internal_name} style={{ width: "20px", marginRight: "4px" }} />
                        × {unitCounts[unit.id]}
                    </span>
                ))}
            </div>

            {/* Total units */}
            <div style={{ marginBottom: "8px" }}>Population: {totalUnits}</div>

            {/* Resource totals */}
            {["Food", "Wood", "Stone", "Gold"].map(res => {
                if (!budget[res] || budget[res] <= 0) return null; 

                const percentage = getPercentage(res);
                const overBudget = armyTotals[res] > budget[res];

                return (
                    <div key={res} style={{ marginBottom: "6px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2px" }}>
                            <span>{res}: {armyTotals[res]}</span>
                            <span>Budget: {budget[res]}</span>
                        </div>
                        <div style={{ background: "#444", borderRadius: "6px", height: "12px", width: "100%" }}>
                            <div
                                style={{
                                    width: `${Math.min(percentage, 100)}%`,
                                    height: "100%",
                                    borderRadius: "6px",
                                    background: overBudget ? "#ff4c4c" : resourceColors[res],
                                    transition: "width 0.2s, background 0.2s",
                                }}
                            />
                        </div>
                    </div>
                );
            })}

            {/* Total resources */}
            <div style={{ background: "#6a5acd", padding: "6px 12px", borderRadius: "6px", minWidth: "70px", textAlign: "center" }}>
                Res: {armyTotals.Total}
            </div>
        </div>
    );
}
