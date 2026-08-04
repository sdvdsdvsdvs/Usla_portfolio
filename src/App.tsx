import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCanvas from './components/ProjectCanvas';
import Footer from './components/Footer';
import { projects } from './data/projects';

export default function App() {
  return (
    <div className="bg-ivory min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProjectCanvas projects={projects} />
      </main>
      <Footer />
    </div>
  );
}
