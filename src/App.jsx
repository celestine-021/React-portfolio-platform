import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SearchBar from './components/SearchBar'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import Footer from './components/Footer'
import './styles/App.css'

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'Modern shopping platform built with React.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      category: 'Web Development'
    },
    {
      id: 2,
      title: 'Portfolio Website',
      description: 'Creative personal portfolio website.',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      category: 'UI/UX'
    },
    {
      id: 3,
      title: 'Task Management App',
      description: 'Organize tasks and improve productivity.',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      category: 'Productivity'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')

  function addProject(newProject) {
    setProjects([...projects, newProject])
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <Navbar />

      <HeroSection />

      <div className="container">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <ProjectForm addProject={addProject} />

        <ProjectList projects={filteredProjects} />
      </div>

      <Footer />
    </div>
  )
}

export default App