const resourceColors = {
  Food: "#f28c28",
  Wood: "#8b5a2b",
  Stone: "#7d7d7d",
  Gold: "#ffd700",
};

export default function UnitTable({ units, unitCounts, onCountChange }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: "#2b2b3d", color: "#fff" }}>
          <th style={{ padding: "8px" }}>Unit</th>
          <th>Age</th>
          <th style={{ color: resourceColors.Food }}>Food</th>
          <th style={{ color: resourceColors.Wood }}>Wood</th>
          <th style={{ color: resourceColors.Stone }}>Stone</th>
          <th style={{ color: resourceColors.Gold }}>Gold</th>
          <th>Total</th>
          <th>Count</th>
        </tr>
      </thead>
      <tbody>
        {units.map(unit => {
          const count = unitCounts[unit.id] || 0;
          const food = (unit.cost?.Food || 0) * count;
          const wood = (unit.cost?.Wood || 0) * count;
          const stone = (unit.cost?.Stone || 0) * count;
          const gold = (unit.cost?.Gold || 0) * count;
          const total = food + wood + stone + gold;

          return (
            <tr
              key={unit.id}
              style={{
                background: "#4b4b4bff",
                textAlign: "center",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#8f8fdbff")}
              onMouseLeave={e => (e.currentTarget.style.background = "#4b4b4bff")}
            >
              <td style={{ textAlign: "left", paddingLeft: "8px", display: "flex", alignItems: "center" }}>
                <img
                  src={`/img/${unit.id}.png`}
                  alt={unit.internal_name}
                  style={{ width: "32px", height: "32px", marginRight: "8px" }}
                />
                {unit.internal_name}
              </td>
              <td>{unit.age}</td>
              <td style={{ color: resourceColors.Food }}>{unit.cost?.Food || 0}</td>
              <td style={{ color: resourceColors.Wood }}>{unit.cost?.Wood || 0}</td>
              <td style={{ color: resourceColors.Stone }}>{unit.cost?.Stone || 0}</td>
              <td style={{ color: resourceColors.Gold }}>{unit.cost?.Gold || 0}</td>
              <td>{total}</td>
              <td>
                <input
                  type="number"
                  min="0"
                  value={count}
                  onChange={e => onCountChange(unit.id, e.target.value)}
                  style={{
                    width: "50px",
                    padding: "4px",
                    borderRadius: "4px",
                    border: "1px solid #030303ff",
                    textAlign: "center",
                  }}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
