export interface Family {
  id: string;
  name: string;
  city: string;
  childAgeMonths: number;
}

const SURNAMES = [
  "Johnson", "Smith", "Williams", "Brown", "Jones",
  "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Wilson", "Anderson", "Taylor", "Thomas", "Moore",
  "Jackson", "Martin", "Lee", "Perez", "Thompson",
] as const;

const CITIES = ["London", "Manchester", "Bristol", "Leeds", "Edinburgh"] as const;

export const families: Family[] = SURNAMES.map((surname, index) => ({
  id: `family-${index + 1}`,
  name: `The ${surname} Family`,
  city: CITIES[index % CITIES.length],
  childAgeMonths: 1 + ((index * 3) % 36),
}));
