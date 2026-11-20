import { About, AIMLProjects, Contact, Experience, Footer, Hero, Navbar, Projects, Skills } from './components/Portfolio'

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main" tabIndex={-1}><Hero /><About /><Projects /><AIMLProjects /><Experience /><Skills /><Contact /></main><Footer /></>
}
