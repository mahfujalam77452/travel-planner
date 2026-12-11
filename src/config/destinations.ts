const make = (key: string, name: string, city: string, latitude: number, longitude: number) =>
  ({ key, name, city, country: 'Bangladesh', latitude, longitude });

export const DESTINATIONS = [
  make('jaflong', 'Jaflong', 'Sylhet', 25.1569, 91.9943),
  make('coxs-bazar', "Cox's Bazar", "Cox's Bazar", 21.4272, 92.0058),
  make('sajek', 'Sajek Valley', 'Rangamati', 23.382, 92.2938),
  make('sreemangal', 'Sreemangal', 'Moulvibazar', 24.3065, 91.7296),
  make('saint-martin', 'Saint Martin', "Cox's Bazar", 20.6274, 92.3226),
  make('kuakata', 'Kuakata', 'Patuakhali', 21.8167, 90.121),
  make('sundarbans', 'Sundarbans', 'Bagerhat', 21.857, 89.774),
  make('bandarban', 'Bandarban', 'Bandarban', 22.1953, 92.2184),
  make('rangamati', 'Rangamati', 'Rangamati', 22.6533, 92.1753),
  make('tanguar-haor', 'Tanguar Haor', 'Sunamganj', 25.15, 91.07),
];

export function findDestination(input: string) {
  const text = input.trim().toLowerCase();
  return DESTINATIONS.find((d) => d.key === text || d.name.toLowerCase() === text);
}