import profile from "../profile.jpg";

function Home() {
  return (
    <div className="container">
      
      {/* Hero Section */}
      <div className="card" style={{ textAlign: "center" }}>
        <h1>Aarti Diya Pathath</h1>

        <img
          src={profile}
          alt="Aarti Diya Pathath"
          className="profile-img"
        />

        <p style={{ marginTop: "10px", opacity: 0.8 }}>
          Computer Science Student | AI • Machine Learning • Finance
        </p>
      </div>

      {/* About */}
      <div className="card">
        <h2>About Me</h2>
        <p>
          I am a Computer Science student at Mahindra University with a strong
          interest in Artificial Intelligence, Machine Learning, and Finance.
          I enjoy building real-world projects that combine data-driven insights
          with impactful solutions.
        </p>
      </div>

      {/* Research Interests */}
      <div className="card">
        <h2>Research Interests</h2>
        <ul>
          <li>Machine Learning</li>
          <li>Data Science</li>
          <li>AI in Finance</li>
        </ul>
      </div>

      {/* Personal Details */}
      <div className="card">
        <h2>Personal Details</h2>
        <p>Email: aartipathath@gmail.com</p>
        <p>College Email: se23ucse008@mahindrauniversity.edu.in</p>
        <p>Skills: Python, Java, React, SQL, Machine Learning</p>
      </div>

    </div>
  );
}

export default Home;