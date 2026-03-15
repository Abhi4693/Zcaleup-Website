import { Hero } from '@/components/sections/Hero'
import { StatsSection } from '@/components/sections/StatsSection'
import { SolutionsSection } from '@/components/sections/SolutionsSection'
import { IndustrySolutions } from '@/components/sections/IndustrySolutions'
import { Support } from '@/components/sections/Support'
import { ClosingVision } from '@/components/sections/ClosingVision'

export function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <SolutionsSection />
      <IndustrySolutions />
      <Support />
      <ClosingVision />
    </>
  )
}
