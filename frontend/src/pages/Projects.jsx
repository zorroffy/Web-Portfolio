import ResourceManager from '../components/ResourceManager.jsx';

const empty = { title: '', firstName: '', lastName: '', email: '', completion: '', description: '' };


export default function Projects() {
  return <ResourceManager title="Projects" endpoint="/api/projects" empty={empty} />;
}
