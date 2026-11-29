export const hotelStatistics = [
  { id: "stars", value: 5 },
  { id: "rooms", value: 127 },
  { id: "categories", value: 7 },
  { id: "pools", value: 2 },
  { id: "events", value: 1500 },
] as const;

export const nearbyLandmarks = [
  { id: "airport", distance: 10.9 },
  { id: "tower", distance: 1.3 },
  { id: "mansourMall", distance: 2.4 },
  { id: "baghdadMall", distance: 2.6 },
  { id: "fair", distance: 2.6 },
  { id: "zawraa", distance: 3.6 },
] as const;

export const hotelContact = {
  phones: [
    { label: "+964 781 220 4560", dial: "+9647812204560" },
    { label: "+964 784 446 4440", dial: "+9647844464440" },
  ],
  email: "info@alyarmoukhotel.com",
  mapEmbed: "https://maps.google.com/maps?iwloc=near&output=embed&q=al+yarmouk+international++hotel&t=m&z=14",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Al+Yarmouk+International+Hotel%2C+4+Streets%2C+Baghdad%2C+Iraq",
} as const;
