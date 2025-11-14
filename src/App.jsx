import { useState } from "react";
import { getCivList, getUnitsForCiv } from "./utils/aoeParser";
import CivSelect from "./components/CivSelect";
import UnitTable from "./components/UnitTable";
import ArmyTotal from "./components/ArmyTotal";
import AgeFilter from "./components/AgeFilter";

export default function App() {
  const civs = getCivList();
  const [selectedCiv, setSelectedCiv] = useState(civs[0]);
  const [unitCounts, setUnitCounts] = useState({});
  const [hideTrait2, setHideTrait2] = useState(false);
  const [budget, setBudget] = useState({ Food: 0, Wood: 0, Stone: 0, Gold: 0 });
  const [showBudget, setShowBudget] = useState(false);
  const [selectedAges, setSelectedAges] = useState([3, 4]); // default Castle + Imperial Age

  const units = getUnitsForCiv(selectedCiv)
    .filter(unit => selectedAges.includes(unit.age))
    .filter(unit => !hideTrait2 || unit.trait !== 2);

  const handleCountChange = (unitId, count) => {
    setUnitCounts(prev => ({ ...prev, [unitId]: Number(count) }));
  };

  const handleCivChange = civ => {
    setSelectedCiv(civ);
    setUnitCounts({}); 
  };

  return (
    <div className="app">
      <h1>AoE2 Army Builder</h1>

      <CivSelect civs={civs} value={selectedCiv} onChange={handleCivChange} />


      {/* Budget */}
      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={() => setShowBudget(!showBudget)}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #444",
            background: "#333366",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {showBudget ? "Hide Budget" : "Show Budget"}
        </button>

        {showBudget && (
          <div style={{ marginTop: "8px", padding: "8px", background: "#222244", borderRadius: "8px", color: "#fff" }}>
            {["Food", "Wood", "Stone", "Gold"].map(res => (
              <div key={res} style={{ marginBottom: "6px" }}>
                <label>{res} Budget: </label>
                <input
                  type="number"
                  min="0"
                  value={budget[res]}
                  onChange={e => setBudget(prev => ({ ...prev, [res]: Number(e.target.value) }))}
                  style={{ width: "80px", marginLeft: "6px", padding: "4px", borderRadius: "4px", border: "1px solid #ccc" }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Army total */}
      <ArmyTotal units={units} unitCounts={unitCounts} budget={budget} />

        <div style={{ marginTop: "10px", marginBottom: "10px" }}>
        <label>
          <input
            type="checkbox"
            checked={hideTrait2}
            onChange={e => setHideTrait2(e.target.checked)}
          />
          Hide Naval Units
        </label>
      </div>

      <AgeFilter selectedAges={selectedAges} setSelectedAges={setSelectedAges} />

      {/* Unit table */}
      <UnitTable units={units} unitCounts={unitCounts} onCountChange={handleCountChange} />
    </div>
  );
}
