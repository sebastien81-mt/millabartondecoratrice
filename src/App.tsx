import { V2Header } from './components/v2/V2Header';
import { V2HeroSection } from './components/v2/V2HeroSection';
import { V2IntroSection } from './components/v2/V2IntroSection';
import { V2Portfolio } from './components/v2/V2Portfolio';
import { V2Testimonials } from './components/v2/V2Testimonials';
import { V2ProcessAndContact } from './components/v2/V2ProcessAndContact';
import './App.css';

function App() {
  return (
    <div className="v2-app">
      <V2Header />
      <main>
        <V2HeroSection />
        <V2IntroSection />
        <V2Portfolio />
        <V2Testimonials />
        <V2ProcessAndContact />
      </main>
    </div>
  )
}

export default App;
