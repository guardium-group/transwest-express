export const services = [
  {
    slug: 'warehousing', title: 'Warehousing', image: '/images/warehouse.webp',
    alt: 'Rows of industrial pallet racks in a warehouse aisle', icon: 'warehouse',
    summary: 'Storage for business inventory and palletized freight in Edmonton.',
    intro: 'Need room for incoming freight, seasonal stock, or inventory between shipments? Tell us what you need to store and when it needs to move, and dispatch can discuss a warehousing arrangement that fits.',
    details: ['What you’re storing, including pallet count, dimensions and weight', 'Expected arrival date and storage duration', 'When the inventory needs to leave and any handling requirements'],
    prompt: 'Tell us what you need to store, how much space you need, and for how long.',
  },
  {
    slug: 'long-haul-trucking', title: 'Long-Haul Trucking', image: '/images/longhaul.webp',
    alt: 'A white semi-truck hauling a trailer on a prairie highway', icon: 'truck',
    summary: 'Road freight for shipments travelling between cities and regions.',
    intro: 'When freight needs to travel a long distance, planning starts with the route, the cargo and the delivery window. Share those details with dispatch so we can discuss timing and a freight quote.',
    details: ['Pickup and delivery locations', 'Freight type, count, dimensions and weight', 'Pickup and delivery windows, plus any site constraints'],
    prompt: 'Include pickup and delivery locations, freight details, and your timing.',
  },
  {
    slug: 'refrigerated-freight', title: 'Refrigerated Freight', image: '/images/reefer.webp',
    alt: 'Refrigeration unit on the front of a white reefer trailer', icon: 'snowflake',
    summary: 'Reefer transportation for freight with specific temperature requirements.',
    intro: 'Temperature-sensitive shipments need a clear setpoint and handling instructions before pickup. Tell us what you’re shipping, what temperature it requires, and when it needs to arrive.',
    details: ['Commodity, shipment size and required temperature range', 'Pickup and delivery locations and windows', 'Any temperature records or handling instructions required'],
    prompt: 'Include the freight type, required temperature, route, and timing.',
  },
  {
    slug: 'specialized-transportation', title: 'Specialized Transportation', image: '/images/specialized.webp',
    alt: 'A flatbed trailer with secured, covered industrial cargo', icon: 'boxes',
    summary: 'Transportation planning for freight with unique size or handling needs.',
    intro: 'Some freight needs extra planning around dimensions, loading, site access or handling. Send the shipment specifics to dispatch so we can discuss the requirements before quoting.',
    details: ['Cargo type, exact dimensions and total weight', 'Loading method, site access and any handling constraints', 'Pickup and delivery locations and requested timing'],
    prompt: 'Describe the cargo, its dimensions and weight, the route, and any handling needs.',
  },
] as const;

export type Service = (typeof services)[number];

export const quoteOptions = [
  ...services.map(({ slug, title }) => ({ slug, title })),
  { slug: 'not-sure', title: 'Not Sure Yet' },
];

export function findService(slug: string | undefined) {
  return services.find((service) => service.slug === slug);
}
