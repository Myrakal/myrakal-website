import type { ReactNode } from 'react'

const STAGES = [
  { name: 'Extractions', left: '0%', width: '10%', color: '#8a1c2b' },
  { name: 'Bone graft', left: '8%', width: '10%', color: '#8a1c2b' },
  { name: 'Healing', left: '18%', width: '46%', color: '#e6e2dc' },
  { name: 'Implants', left: '64%', width: '22%', color: '#8a1c2b' },
  { name: 'Final teeth', left: '86%', width: '14%', color: '#8a1c2b' },
]
const font = 'Inter Tight, sans-serif'

function Card({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="min-w-0 flex-[1_1_520px] rounded-[18px] border border-line bg-white p-7">
      {children}
      <h3 className="mt-6 mb-0 text-[21px] font-bold">{caption}</h3>
    </div>
  )
}

function PlanBar({ top, label, muted }: { top: string; label: string; muted?: boolean }) {
  return (
    <div className="flex h-full flex-1 flex-col justify-end gap-2">
      <span className={`text-[15px] font-bold ${muted ? 'text-stone' : 'text-claret'}`}>{top}</span>
      {muted ? <div className="relative h-20 rounded-lg bg-line"><div className="absolute inset-x-0 bottom-0 h-1/2 rounded-lg bg-[#b9b2aa]" /></div> : <div className="h-20 rounded-lg bg-claret" />}
      <span className="text-sm text-[#57514b]">{label}</span>
    </div>
  )
}

export function SavingsCharts() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-[104px]">
      <h2 className="m-0 text-[40px] leading-[1.02] md:text-[52px] font-bold tracking-[-1.5px]">Where the savings hide.</h2>
      <div className="mt-12 flex flex-wrap gap-5">
        <Card caption="Split across plan years, covered twice.">
          <div className="flex h-[150px] items-end gap-4">
            <PlanBar top="+$1,500" label="2026 plan year" />
            <PlanBar top="+$1,500" label="2027 plan year" />
            <PlanBar top="One year only" label="All in one year" muted />
          </div>
        </Card>
        <Card caption="Cash sometimes beats your plan. We price both.">
          <div className="flex h-[150px] flex-col justify-center gap-[18px]">
            <div><div className="mb-1.5 flex justify-between text-sm text-[#57514b]"><span>Billed through insurance</span><span>$2,400</span></div><div className="h-[18px] w-full rounded-[5px] bg-[#b9b2aa]" /></div>
            <div><div className="mb-1.5 flex justify-between text-sm font-bold text-claret"><span>Cash price, same scan</span><span>$1,650</span></div><div className="h-[18px] w-[69%] rounded-[5px] bg-claret" /></div>
          </div>
        </Card>
        <Card caption="Not every 0% is 0%. We flag the traps.">
          <svg viewBox="0 0 440 150" className="h-[150px] w-full" role="img" aria-label="A 0% card balance falls for 12 months, then jumps when back interest is charged">
            <line x1="0" y1="130" x2="440" y2="130" stroke="#e6e2dc" strokeWidth="2" />
            <polyline points="10,40 50,48 90,56 130,64 170,72 210,80 250,88 290,96 330,104 350,108" fill="none" stroke="#15120f" strokeWidth="3" />
            <polyline points="350,108 352,30 430,30" fill="none" stroke="#8a1c2b" strokeWidth="3" />
            <circle cx="352" cy="30" r="6" fill="#8a1c2b" />
            <text x="240" y="20" fontSize="14" fill="#8a1c2b" fontFamily={font} fontWeight="700">Back interest, all at once</text>
            <text x="10" y="148" fontSize="13" fill="#6e6862" fontFamily={font}>Month 1</text>
            <text x="320" y="148" fontSize="13" fill="#6e6862" fontFamily={font}>Month 13</text>
          </svg>
        </Card>
        <Card caption="Every stage booked before the last one ends.">
          <div className="flex h-[150px] flex-col justify-center gap-2.5">
            {STAGES.map((g) => (
              <div key={g.name} className="flex items-center gap-3">
                <span className="w-24 flex-none text-sm text-[#57514b]">{g.name}</span>
                <div className="relative h-4 flex-1"><div className="absolute inset-y-0 rounded-[5px]" style={{ left: g.left, width: g.width, background: g.color }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
