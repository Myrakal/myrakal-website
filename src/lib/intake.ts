export const PROCEDURES = ['Dental implants or major dental work', 'Bariatric surgery', 'Cosmetic surgery', 'Orthopedic surgery', 'Fertility', 'Something else'] as const
export type Procedure = (typeof PROCEDURES)[number]
