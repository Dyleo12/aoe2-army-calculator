
export default function CivSelect({ civs, value, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      {civs.map(civ => (
        <option key={civ} value={civ}>{civ}</option>
      ))}
    </select>
  );
}
