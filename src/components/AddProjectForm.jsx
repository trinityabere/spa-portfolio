import { useState } from "react";

function AddProjectForm({ addProject }) {
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    
    if (!formData.name || !formData.description) return;

    addProject(formData);

    
    setFormData({
      name: "",
      description: ""
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Title</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <label>Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddProjectForm;