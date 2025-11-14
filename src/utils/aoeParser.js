import data from "../data/data.json";

// Return array of civ names
export function getCivList() {
  return Object.keys(data.techtrees); 
}

export function getUnitsForCiv(civName) {
  const civ = data.techtrees[civName]; 
  if (!civ) return [];

  return civ.units.map(u => {
    const unitInfo = data.data.units[u.id];
    return {
      id: u.id,
      internal_name: unitInfo.internal_name,
      cost: unitInfo.Cost,
      age: u.age,
      trait:unitInfo.Trait,
    };
  });
}
