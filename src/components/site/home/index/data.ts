export type Row = [string, string, number, number, number, number, number, string, string, string, number, string]
export type Category = 'Imaging' | 'Labs' | 'Dental' | 'Procedures'

export const P: Record<Category, [string, string, string, string, number, Row[]]> = {
  Imaging: ['MRI, knee', '$380', '$1,650', '$2,900', 214, [
    ['Marlowe Imaging', 'Lakeview · 2.1 mi', 450, 1180, 98, 3, 0, '8 of 10', '−12%', 'Quoted $450, paid $450. In and out in 40 minutes.', 41, '0% for 6 months'],
    ['Ashby MRI Center', 'Evanston · 4.8 mi', 520, 1240, 95, 4, 0, '6 of 10', '−5%', 'They called me the next morning with the read.', 27, 'not offered'],
    ['Northgate Diagnostic', 'Schaumburg · 18 mi', 610, 980, 91, 2, 180, '5 of 10', 'flat', 'Easy parking, radiologist fee came separately.', 19, '0% for 6 months'],
    ['Prairie Point Imaging', 'Oak Brook · 16 mi', 890, 1100, 84, 6, 240, '3 of 10', '+4%', 'Fine scan, but a second bill showed up a month later.', 12, 'not offered'],
    ['Lakeshore Medical Center', 'Loop · 3.5 mi', 2400, 1600, 72, 15, 410, '1 of 10', '+9%', 'Hospital billing took three calls to sort out.', 33, '0% for 6 months']]],
  Labs: ['Metabolic and lipid panel', '$28', '$160', '$380', 388, [
    ['Wellfield Labs', 'Lincoln Park · 1.4 mi', 45, 95, 99, 0, 0, 'n/a', 'flat', 'Walked in at 7:30, results by lunch.', 96, '0% for 6 months'],
    ['Corridor Diagnostics', 'West Loop · 2.9 mi', 52, 110, 97, 0, 0, 'n/a', '−3%', 'Cheaper than my copay would have been.', 54, 'not offered'],
    ['Bellmont Lab Services', 'Skokie · 9 mi', 68, 90, 94, 1, 0, 'n/a', 'flat', 'Quick draw, no surprises.', 31, '0% for 6 months'],
    ['Ridgeview Clinic Lab', 'Naperville · 28 mi', 120, 140, 88, 1, 35, 'n/a', '+6%', 'Charged a draw fee I was not told about.', 22, 'not offered'],
    ['Lakeshore Medical Center', 'Loop · 3.5 mi', 380, 260, 74, 0, 90, 'n/a', '+8%', 'Hospital lab rates, billed as outpatient.', 47, '0% for 6 months']]],
  Dental: ['Single dental implant', '$3,200', '$4,800', '$6,500', 96, [
    ['Arden Dental Studio', 'Wicker Park · 3.2 mi', 3600, 3600, 96, 8, 0, '7 of 10', '−6%', 'Crown and abutment were in the price, as promised.', 18, '0% for 6 months'],
    ['Pierce Implant Center', 'Oak Brook · 16 mi', 3900, 3900, 94, 10, 0, '6 of 10', 'flat', 'Surgeon walked me through every step.', 14, 'not offered'],
    ['Halverson Family Dental', 'Arlington Hts · 22 mi', 4200, 4050, 89, 14, 650, '4 of 10', '+3%', 'Bone graft was extra and only mentioned after.', 11, '0% for 6 months'],
    ['Grandview Oral Surgery', 'Evanston · 4.8 mi', 5100, 4900, 92, 35, 0, '3 of 10', 'flat', 'Great surgeon, long wait.', 9, 'not offered'],
    ['Lakeshore Dental Group', 'Gold Coast · 2.0 mi', 6500, 6200, 81, 18, 900, '2 of 10', '+7%', 'Quote did not include the crown.', 13, '0% for 6 months']]],
  Procedures: ['Colonoscopy', '$1,100', '$2,600', '$4,500', 142, [
    ['Kessler GI Center', 'Lincoln Square · 5 mi', 1250, 1250, 97, 9, 0, '6 of 10', '−4%', 'Anesthesia and pathology were in the one price.', 24, '0% for 6 months'],
    ['Westbrook Endoscopy', 'Oak Park · 9 mi', 1400, 1380, 95, 12, 0, '5 of 10', 'flat', 'Smooth prep calls the week before.', 17, 'not offered'],
    ['Northgate Surgery Center', 'Schaumburg · 18 mi', 1650, 1500, 90, 6, 320, '4 of 10', 'flat', 'Pathology lab billed me separately.', 15, '0% for 6 months'],
    ['Elmridge Hospital', 'Elmhurst · 15 mi', 3200, 2100, 80, 28, 550, '2 of 10', '+5%', 'Facility fee doubled the bill.', 21, 'not offered'],
    ['Lakeshore Medical Center', 'Loop · 3.5 mi', 4500, 2600, 76, 40, 700, '1 of 10', '+10%', 'Paid more on insurance than cash would have cost.', 29, '0% for 6 months']]],
}
export const CATS = Object.keys(P) as Category[]
export const CMD: Record<Category, string> = { Imaging: 'mri-knee', Labs: 'lipid-panel', Dental: 'dental-implant', Procedures: 'colonoscopy' }
export const den: Record<Category, string> = { Imaging: '14%', Labs: '2%', Dental: '9%', Procedures: '11%' }
export const money = (v: number) => '$' + v.toLocaleString('en-US')
export const dollars = (s: string) => parseInt(s.replace(/[$,]/g, ''), 10)
export const tnum = (t: string) => (t === 'flat' ? 0 : parseFloat(t.replace('−', '-')) / 100)
export const series = ([, , end, , , , , , t]: Row, k: number) =>
  Array.from({ length: 12 }, (_, i) => end / (1 + tnum(t)) + (end - end / (1 + tnum(t))) * (i / 11) + Math.sin(i * 1.7 + k) * end * 0.035)
export const poly = (arr: number[], w: number, h: number, lo: number, hi: number) =>
  arr.map((v, i) => ((i / (arr.length - 1)) * w).toFixed(1) + ',' + (h - 4 - ((v - lo) / (hi - lo || 1)) * (h - 8)).toFixed(1)).join(' ')
export const F: Record<Category, [string, string, string][]> = {
  Imaging: [['09:14', 'QUOTE', 'marlowe imaging confirmed $450 all-in'], ['09:02', 'BILL', 'lakeshore added a $410 read fee on case #1031'], ['08:47', 'PRICE', 'ashby mri dropped $40 this month'], ['08:30', 'WAIT', 'northgate opened 6 slots for thursday'], ['08:12', 'DENIAL', 'bcbs ppo asked for prior auth on 2 knee mris']],
  Labs: [['09:20', 'QUOTE', 'wellfield labs held $45 for panels'], ['09:05', 'BILL', 'ridgeview charged an undisclosed $35 draw fee'], ['08:51', 'PRICE', 'corridor diagnostics cut lipid panel 3%'], ['08:33', 'WAIT', 'wellfield walk-ins under 15 minutes'], ['08:10', 'PLAN', 'cash beat copay on 9 of 10 panels']],
  Dental: [['09:18', 'QUOTE', 'arden dental: implant + crown $3,600'], ['09:01', 'BILL', 'halverson added a $650 bone graft after'], ['08:44', 'NEGO', 'pierce accepted our $3,900 counteroffer'], ['08:29', 'WAIT', 'grandview booking 5 weeks out'], ['08:07', 'PRICE', 'arden down 6% since june']],
  Procedures: [['09:16', 'QUOTE', 'kessler gi: $1,250 incl. anesthesia'], ['09:03', 'BILL', 'elmridge facility fee doubled case #0998'], ['08:49', 'PLAN', 'cash beat insurance at lakeshore by $1,900'], ['08:31', 'NEGO', 'westbrook matched a $1,400 quote'], ['08:15', 'WAIT', 'northgate has 3 openings next week']],
}
export const tagc: Record<string, string> = { QUOTE: 'text-term-green', BILL: 'text-term-rose', PRICE: 'text-term-amber', WAIT: 'text-[#8FB7D9]', DENIAL: 'text-term-rose', PLAN: 'text-term-green', NEGO: 'text-term-amber' }
