import { ActionsSection } from "./component/ActionsSection/ActionsSection"
import { CatigoriesSection } from "./component/CatigoriesSection/CatigoriesSection"
import { Footer } from "./component/Footer/Footer"
import { FreelancersSection } from "./component/FreelancersSection/FreelancersSection"
import { Header } from "./component/Header/Header"
import { NewsLetterSection } from "./component/NewsLetterSection/NewsLetterSection"
import { PortfolioSection } from "./component/PortfolioSection/PortfolioSection"
import { RecentlyWorksSection } from "./component/RecentlyWorksSection/RecentlyWorksSection"

function App() {

  return (
    <>
     <Header />
     <main className="main">
      <ActionsSection />
      <FreelancersSection />
      <RecentlyWorksSection />
      <CatigoriesSection />
      <PortfolioSection />
      <NewsLetterSection />
      <Footer />
     </main>
    </>
  )
}

export default App
