import { Header } from './components/Header';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-gray-100 font-sans min-h-screen">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
