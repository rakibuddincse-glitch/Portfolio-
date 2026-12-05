import ProjectSection from './ProjectSection';
import { researchProjects } from '../data/projects';

const ResearchProjects = () => (
  <ProjectSection
    id="research-projects"
    eyebrow="Researcher · experiments"
    title="Models, datasets, and what the runs showed"
    description="Each experiment opens as a short research note: the question, the setup, the method, what the results table still leaves blank, and what it cannot claim yet."
    projects={researchProjects}
    footnote="Blank cells in a results table were not recorded during the run and are left empty rather than estimated. No peer-reviewed publications or preprints are listed."
    cta={{ label: 'Open the full archive', href: '/projects' }}
  />
);

export default ResearchProjects;
