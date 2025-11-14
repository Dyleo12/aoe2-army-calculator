import { useState } from "react";

const ageNames = [
  { id: 1, label: "Dark Age" },
  { id: 2, label: "Feudal Age" },
  { id: 3, label: "Castle Age" },
  { id: 4, label: "Imperial Age" },
];

export default function AgeFilter({ selectedAges, setSelectedAges }) {
  const [expanded, setExpanded] = useState(false);

  const toggleAge = (ageId) => {
    if (selectedAges.includes(ageId)) {
      setSelectedAges(selectedAges.filter(a => a !== ageId));
    } else {
      setSelectedAges([...selectedAges, ageId]);
    }
  };

  return (
    <div style={{ marginBottom: "12px" }}>
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          padding: "6px 12px",
          borderRadius: "6px",
          border: "1px solid #444",
          background: "#333366",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        {expanded ? "Hide Age Options" : "Show Age Options"}
      </button>

      {expanded && (
        <div style={{ marginTop: "8px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {ageNames.map(age => (
            <button
              key={age.id}
              onClick={() => toggleAge(age.id)}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #444",
                background: selectedAges.includes(age.id) ? "#5a9cff" : "#222244",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              {age.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
