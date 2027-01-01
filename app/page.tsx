import Nav from '@/components/nav'
import Hero from '@/components/hero'
import Proof from '@/components/proof'
import CaseFiles from '@/components/case-files'
import Uptime from '@/components/uptime'
import Stack from '@/components/stack'
import Work from '@/components/work'
import Lab from '@/components/lab'
import OffTheClock from '@/components/off-the-clock'
import Contact from '@/components/contact'
import Effects from '@/components/effects'

const Page = () => (
  <>
    <Effects />
    <Nav />
    <main>
      <Hero />
      <Proof />
      <CaseFiles />
      <Uptime />
      <Stack />
      <Work />
      <Lab />
      <OffTheClock />
      <Contact />
    </main>
  </>
)

export default Page
