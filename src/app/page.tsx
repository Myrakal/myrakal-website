import type { Metadata } from 'next'

import { JsonLd } from '@/components/JsonLd'
import { Chapter } from '@/components/site/Chapter'
import { HomeAfterCase } from '@/components/site/home/AfterCase'
import { HomeApproach } from '@/components/site/home/Approach'
import { CallToAction } from '@/components/site/home/CallToAction'
import { HomeHero } from '@/components/site/home/Hero'
import { HomeHowItWorks } from '@/components/site/home/HowItWorks'
import { HomeIndexPreview } from '@/components/site/home/IndexPreview'
import { HomeProblem } from '@/components/site/home/Problem'
import { HomeWhatWeHandle } from '@/components/site/home/WhatWeHandle'
import { SitePage } from '@/components/site/SitePage'
import { DESCRIPTION, pageMetadata } from '@/lib/site'
import { ORGANIZATION, WEBSITE } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Myrakal | Best care at the best price in Chicago',
  description: DESCRIPTION,
  ...pageMetadata('/'),
}

export default function Home() {
  return (
    <SitePage>
      <JsonLd data={[ORGANIZATION, WEBSITE]} />
      <HomeHero />
      <Chapter n="01" id="problem" label="The problem" bridge="Why we built Myrakal"><HomeProblem /></Chapter>
      <Chapter n="02" id="approach" label="Our approach" bridge="So we compared all 14 prices"><HomeApproach /></Chapter>
      <Chapter n="03" id="how" label="How it works" bridge="3 options passed every check"><HomeHowItWorks /></Chapter>
      <Chapter n="04" id="care" label="After your case" bridge="Your scan is booked. Then"><HomeAfterCase /></Chapter>
      <Chapter n="05" id="everything" label="What we handle" bridge="And it is not just scans"><HomeWhatWeHandle /></Chapter>
      <Chapter n="06" id="index" label="The Index" bridge="Every quote makes the next one easier" soon><HomeIndexPreview /></Chapter>
      <CallToAction />
    </SitePage>
  )
}
