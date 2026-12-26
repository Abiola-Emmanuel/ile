export type Listing = {
  id: string;
  title: string;
  area: string;
  address: string;
  price_ngn: number;
  type?: 'rent' | 'sale'; // not in the database yet
  bedrooms: number;
  bathrooms?: number; // not in the database yet
  description: string;
  lat?: number;
  lng?: number;
  agent_id: string;
  agent?: Agent | null; // joined by the listings query
  created_at: string;
  photos: string[];

};

export type Agent = {
  id: string;
  name: string;
  phone: string;
  verified: boolean;
};

const photos = (seed: string) => [1, 2, 3].map((n) => `https://picsum.photos/seed/${seed}-${n}/800/600`);

export const agents: Agent[] = [
  { id: 'a1', name: 'Chidi Okafor', phone: '08030000001', verified: true },
  { id: 'a2', name: 'Blessing Amadi', phone: '08030000002', verified: false },
  { id: 'a3', name: 'Tonye Briggs', phone: '08030000003', verified: true },
];

export const listings: Listing[] = [
  { id: '1', title: '3 bedroom flat with parking', area: 'GRA Phase 2', address: 'Tombia Street', price_ngn: 4500000, type: 'rent', bedrooms: 3, bathrooms: 3, description: 'Spacious flat in a quiet close, with steady water and a gateman.', lat: 4.8156, lng: 7.0098, agent_id: 'a1', created_at: '2026-12-20T10:00:00Z', photos: photos('gra') },
  { id: '2', title: 'Self-contained room near the market', area: 'Rumuola', address: 'Rumuola Road', price_ngn: 650000, type: 'rent', bedrooms: 1, bathrooms: 1, description: 'Clean self-con, close to the junction and bus stops.', lat: 4.834, lng: 7.009, agent_id: 'a2', created_at: '2026-12-19T09:00:00Z', photos: photos('rumuola') },
  { id: '3', title: '4 bedroom duplex with BQ', area: 'Woji', address: 'YKC Estate', price_ngn: 120000000, type: 'sale', bedrooms: 4, bathrooms: 5, description: 'Detached duplex in a gated estate, with a boys quarters.', lat: 4.837, lng: 7.05, agent_id: 'a3', created_at: '2026-12-18T14:00:00Z', photos: photos('woji') },
  { id: '4', title: '2 bedroom flat, newly built', area: 'Peter Odili Road', address: 'Off Peter Odili Road', price_ngn: 2800000, type: 'rent', bedrooms: 2, bathrooms: 2, description: 'First tenancy, fitted kitchen and tiled floors.', lat: 4.795, lng: 7.045, agent_id: 'a1', created_at: '2026-12-17T11:00:00Z', photos: photos('odili') },
  { id: '5', title: 'Office space on the main road', area: 'Trans-Amadi', address: 'Trans-Amadi Industrial Layout', price_ngn: 6000000, type: 'rent', bedrooms: 0, bathrooms: 2, description: 'Open-plan office floor with a backup generator.', lat: 4.81, lng: 7.035, agent_id: 'a3', created_at: '2026-12-16T08:00:00Z', photos: photos('transamadi') },
  { id: '6', title: 'Mini flat in a serene compound', area: 'Eliozu', address: 'Eliozu Road', price_ngn: 1200000, type: 'rent', bedrooms: 1, bathrooms: 1, description: 'Mini flat with a small sitting room and kitchen.', lat: 4.86, lng: 7.03, agent_id: 'a2', created_at: '2026-12-15T13:00:00Z', photos: photos('eliozu') },
  { id: '7', title: '3 bedroom bungalow on half plot', area: 'Rumuokoro', address: 'Rumuokoro Junction', price_ngn: 45000000, type: 'sale', bedrooms: 3, bathrooms: 3, description: 'Bungalow with C of O, room to extend.', lat: 4.87, lng: 6.995, agent_id: 'a1', created_at: '2026-12-14T10:00:00Z', photos: photos('rumuokoro') },
  { id: '8', title: '2 bedroom flat near the park', area: 'Ada George', address: 'Ada George Road', price_ngn: 1800000, type: 'rent', bedrooms: 2, bathrooms: 2, description: 'Ground floor flat, good for a small family.', lat: 4.845, lng: 6.98, agent_id: 'a2', created_at: '2026-12-13T15:00:00Z', photos: photos('adageorge') },
  { id: '9', title: '5 bedroom mansion with pool', area: 'Old GRA', address: 'Forces Avenue', price_ngn: 350000000, type: 'sale', bedrooms: 5, bathrooms: 6, description: 'Large detached home with a pool and a two-car garage.', lat: 4.78, lng: 7.015, agent_id: 'a3', created_at: '2026-12-12T09:00:00Z', photos: photos('oldgra') },
  { id: '10', title: 'Studio apartment, furnished', area: 'D-Line', address: 'D-Line Street', price_ngn: 1500000, type: 'rent', bedrooms: 1, bathrooms: 1, description: 'Furnished studio with AC, close to restaurants.', lat: 4.805, lng: 7.005, agent_id: 'a1', created_at: '2026-12-11T12:00:00Z', photos: photos('dline') },
  { id: '11', title: '3 bedroom terrace in an estate', area: 'Woji', address: 'Elelenwo Road', price_ngn: 3500000, type: 'rent', bedrooms: 3, bathrooms: 4, description: 'Terrace house with a private compound and security.', lat: 4.832, lng: 7.055, agent_id: 'a3', created_at: '2026-12-10T10:00:00Z', photos: photos('woji2') },
  { id: '12', title: 'Plot of land, dry and fenced', area: 'Eliozu', address: 'Airport Road', price_ngn: 18000000, type: 'sale', bedrooms: 0, bathrooms: 0, description: 'Full plot with a fence and gate, survey ready.', lat: 4.865, lng: 7.025, agent_id: 'a2', created_at: '2026-12-09T08:00:00Z', photos: photos('eliozu2') },
];