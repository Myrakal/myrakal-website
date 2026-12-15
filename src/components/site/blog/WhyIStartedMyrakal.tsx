const P = 'my-4 text-[17px] leading-[1.75] text-[#3e3934] md:text-lg'
const H2 = 'mt-12 mb-2 text-2xl font-medium tracking-[-0.02em] md:text-[26px]'

export function WhyIStartedMyrakal() {
  return (
    <>
      <section aria-label="Myrakal in brief" className="mt-2 rounded-lg border border-l-[3px] border-line border-l-claret bg-white px-6 py-[22px]">
        <div className="font-plex text-[11px] tracking-[.06em] text-claret">MYRAKAL IN BRIEF</div>
        <p className="mt-2.5 text-[17px] leading-[1.6]">Myrakal is a health finance and logistics company based in Chicago. Send us the quote or treatment plan for a big procedure, and we handle the money and the logistics: coverage, real prices, payment plans, booking, and every bill from intake to your last follow-up.</p>
        <ul className="mt-3 list-disc pl-5 text-base leading-[1.7] text-[#3e3934]">
          <li>Prices shown up front, before you book.</li>
          <li>Quality first: options must pass our checks, and a licensed physician reviews every plan.</li>
          <li>Comparing is free. Myrakal never takes money from providers for sending you to them.</li>
        </ul>
      </section>
      <p aria-hidden="true" className="my-10 border-l-[3px] border-claret pl-6 text-2xl leading-[1.3] tracking-[-0.02em] text-coal md:text-[28px]">Everything sits inside an opaque bubble. Myrakal exists to pop it.</p>
      <p className={P}>A while ago, a friend of mine had a seizure.</p>
      <p className={P}>What I remember most is that he was more scared of the bill than of what was happening to him.</p>
      <p className={P}>That stuck with me. He had put off getting tested before, and not because he did not care. He could not find out what it would cost, or even how to set it up. The price was a mystery and the process was a maze, so he waited. Then his body made the decision for him.</p>
      <p className={P}>Nobody should have to choose between their health and a number they are not even allowed to see.</p>
      <h2 className={H2}>The problem in one word: transparency</h2>
      <p className={P}>You do not know what anything costs until after. You do not know which doctor is good, which one is overpriced, or which bill is wrong. You do not know who to call, or in what order.</p>
      <p className={P}>Everything sits inside an opaque bubble, and you are expected to make some of the biggest decisions of your life from the outside.</p>
      <p className={P}>Myrakal exists to pop that bubble.</p>
      <h2 className={H2}>Healthcare should be as easy as buying candy</h2>
      <p className={P}>When you buy candy at the store, you see the price, you pick what you want, you pay and you leave. Nobody mails you a second bill a month later. Nobody makes you call three offices to find out what a candy bar costs.</p>
      <p className={P}>Healthcare will never be that simple underneath. But it should feel that simple to you, and that is our job. You ask Myra what you need. We find the options, check the prices, book it and handle the paperwork. You say yes and show up.</p>
      <h2 className={H2}>Cheap is not the goal. Good and fair is.</h2>
      <p className={P}>There is one thing we will never trade: quality.</p>
      <p className={P}>If a doctor slashes prices to look good on Myrakal but is not good at what they do, we will not recommend them. A bad price can be fixed later. The damage from bad care is often permanent. Every option has to pass our checks first, and a licensed physician reviews the plan before it reaches you.</p>
      <p className={P}>The point is not the cheapest care. It is the best care at the best price, and you should not have to pick one.</p>
      <h2 className={H2}>Why we are starting in Chicagoland</h2>
      <p className={P}>Chicagoland is where I am from. I know the neighborhoods, the hospitals and how far people will actually drive for a better option. Starting somewhere we know well means we can get this right before we take it further.</p>
      <h2 className={H2}>What we want you to feel</h2>
      <p className={P}>Not confused. Not scared of a bill. Just taken care of.</p>
      <p className={P}>If you have been putting something off because you do not know what it will cost or where to start, we built Myrakal for you. Ask Myra. We will take it from there.</p>
      <p className="mt-6 text-[17px] leading-[1.75] md:text-lg">Eshaan<br /><span className="text-stone">Founder, Myrakal</span></p>
    </>
  )
}
