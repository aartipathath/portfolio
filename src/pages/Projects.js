function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="card">
        <h3>Employee Attrition ML</h3>
        <p>
          Built a machine learning pipeline to predict employee attrition and
          estimate salaries using HR data.
        </p>
        <a
          href="https://github.com/your-username/employee-attrition-ml"
          target="_blank"
          rel="noreferrer"
          className="button"
        >
          View on GitHub
        </a>
      </div>

      <div className="card">
        <h3>Social Media API</h3>
        <p>
          Developed a REST API supporting posts, likes, comments, and user
          interactions.
        </p>
        <a
          href="https://github.com/your-username/social-media-api"
          target="_blank"
          rel="noreferrer"
          className="button"
        >
          View on GitHub
        </a>
      </div>

      <div className="card">
        <h3>Point-Based Lending System</h3>
        <p>
          Built a lending platform with authentication and transaction handling
          using React and APIs.
        </p>
        <a
          href="https://github.com/your-username/lending-system"
          target="_blank"
          rel="noreferrer"
          className="button"
        >
          View on GitHub
        </a>
      </div>

    </div>
  );
}

export default Projects;