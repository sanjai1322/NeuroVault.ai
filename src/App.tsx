import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import Works from './components/Works/Works';
import Services from './components/Services/Services';
import About from './components/About/About';
import Contact from './components/Contact/Contact';

function App() {
  return (
    <Layout>
      <Hero />
      <Works />
      <Services />
      <About />
      <Contact />
    </Layout>
  );
}

export default App;

