import { MailProvider } from './components/Mail';
import { ZoomProvider } from './components/Zoom';
import Hero from './sections/hero/Hero';
import FeaturedProjects from './sections/featured/FeaturedProjects';
import ProjectCatalog from './sections/catalog/ProjectCatalog';

export default function App() {
  return (
    <ZoomProvider>
      <MailProvider>
        <Hero />
      </MailProvider>
      <main>
        <FeaturedProjects />
        <ProjectCatalog />
      </main>
    </ZoomProvider>
  );
}
