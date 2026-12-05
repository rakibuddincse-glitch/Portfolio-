import ProjectSection from './ProjectSection';
import { engineeringProjects } from '../data/projects';

const stack = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'FastAPI',
  'React',
  'TypeScript',
  'Docker',
  'MLflow',
  'Git',
];

const EngineeringWork = () => (
  <ProjectSection
    id="engineering-work"
    eyebrow="Engineer · shipped systems"
    title="Systems built to run outside a notebook"
    description="The other half of the work: interfaces, APIs, deployment, and the operational plumbing that keeps a model answering requests."
    projects={engineeringProjects}
    footnote={
      <>
        Shared stack:{' '}
        {stack.map((tool, index) => (
          <span key={tool}>
            {tool}
            {index < stack.length - 1 ? ' · ' : ''}
          </span>
        ))}
      </>
    }
  />
);

export default EngineeringWork;
