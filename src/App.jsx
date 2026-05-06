import { useState } from "react";
import SearchBar from "./components/SearchBar";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, name: "Project 1", description: "Description of the project" },
    { id: 2, name: "Project 2", description: "Description of the project" },
    { id: 3, name: "Project 3", description: "Description of the project" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  function addProject(newProject) {
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  }

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="app-content">
        <h2 className="app-title">Personal Project Showcase App</h2>

        {/* Add Project Section */}
        <div className="card">
          <h3>Add Project</h3>
          <AddProjectForm addProject={addProject} />
        </div>

        {/* Search + Project List Section */}
        <div className="card">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

          <ProjectList projects={filteredProjects} />
        </div>
      </div>
    </div>
  );
}

export default App;