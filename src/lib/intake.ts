export const PROCEDURES = ['Dental implants or major dental work', 'Bariatric surgery', 'Cosmetic surgery', 'Orthopedic surgery', 'Fertility', 'Something else'] as const
export type Procedure = (typeof PROCEDURES)[number]
export const PAGE_PROCEDURE: Record<string, Procedure> = { '/implants': PROCEDURES[0], '/bariatric': PROCEDURES[1] }
