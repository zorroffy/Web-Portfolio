import ResourceManager from '../components/ResourceManager.jsx';

const empty = { title: '', firstName: '', lastName: '', email: '', completion: '', description: '' };

export default function Education() {
  return <ResourceManager title="Education" endpoint="/api/education" empty={empty} />;
}
