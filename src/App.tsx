import { V3Header } from './components/v3/V3Header';
import { V3HeroSection } from './components/v3/V3HeroSection';
import { V3Portfolio } from './components/v3/V3Portfolio';
import { V3Testimonials } from './components/v3/V3Testimonials';
import { V3ProcessAndContact } from './components/v3/V3ProcessAndContact';
import './App.css';

function App() {
  return (
    <div className="v3-app">
      <V3Header />
      <main>
        <V3HeroSection />
        <V3Portfolio />
        <V3Testimonials />
        <V3ProcessAndContact />
      </main>
    </div>
  )
}

export default App;
