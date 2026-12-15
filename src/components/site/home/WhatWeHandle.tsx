import { IntakeButton } from '@/components/site/IntakeButton'

const GROUPS: [string, string[]][] = [
  ['Everyday', ['Doctor visits', 'Physicals', 'Urgent care', 'Lab work', 'Vaccines']],
  ['Specialists', ['Dermatology', 'Cardiology', 'Orthopedics', 'OB-GYN', 'Allergy', 'ENT']],
  ['Scans and tests', ['MRI', 'CT', 'Ultrasound', 'Mammogram', 'Sleep study', 'X-ray']],
  ['Procedures', ['Colonoscopy', 'Knee and hip', 'Cataract', 'LASIK', 'Hernia repair']],
  ['Dental', ['Cleanings', 'Crowns', 'Implants', 'Invisalign', 'Wisdom teeth']],
  ['Mind', ['Therapy', 'Psychiatry', 'Couples counseling', 'ADHD evaluation']],
  ['Body and recovery', ['Physical therapy', 'Chiropractic', 'Massage', 'Sports medicine']],
  ['Wellness and aesthetics', ['Botox and filler', 'Laser hair removal', 'Peels', 'Microneedling']],
  ['Functional and longevity', ['Functional medicine', 'Longevity checkups', 'Full-body MRI', 'Heart scan', 'DEXA', 'Biomarker panels']],
  ['Everything around it', ['Prescriptions', 'Glasses and contacts', 'Hearing aids', 'Fertility', 'Bills and denials']],
]

const slug = (s: string) => `handle-${s.toLowerCase().replace(/\W+/g, '-')}`

export function HomeWhatWeHandle() {
  return (
    <>
      <h2 className="m-0 text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-[36px]">
        If it is care, just ask.
        <br />
        <span className="text-sand">Same rule every time: best care at the best price.</span>
      </h2>
      <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-px overflow-hidden rounded-[10px] border border-[#dedad4] bg-[#dedad4]">
        {GROUPS.map(([group, items], i) => (
          <div key={group} className={`bg-white px-[22px] pt-[22px] pb-6${i === GROUPS.length - 1 && GROUPS.length % 3 === 1 ? ' md:col-span-3' : ''}`}>
            <h3 id={slug(group)} className="m-0 font-plex text-[11px] font-normal tracking-[.06em] text-claret uppercase">{group}</h3>
            <ul aria-labelledby={slug(group)} className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
              {items.map((item) => (
                <li key={item} className="rounded-full border border-line bg-[#fbfaf8] px-2.5 py-1.5 text-sm">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-dashed border-[#cfc9c1] px-[22px] py-[18px]">
        <p className="m-0 text-base">
          <b>Not on the list?</b> <span className="text-stone">Ask anyway. If it has a price, we can shop it.</span>
        </p>
        <IntakeButton location="what-we-handle" className="font-semibold text-claret" />
      </div>
    </>
  )
}
