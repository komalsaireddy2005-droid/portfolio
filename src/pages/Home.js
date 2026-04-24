import React from "react";
import profile from "../profile.jpg"; // ✅ correct path

function Home() {
  return (
    <div className="container">
      <img
        src={profile}
        alt="profile"
        className="profile-img"
      />

      <h1>komalsaireddy</h1>

      <h2>About Me</h2>
      <p>
        I am a Computer Science student at Mahindra University with interest in
        Machine Learning, Data Structures and Software Development.
      </p>

      <h2>Research Interests</h2>
      <p>Machine Learning, Big Data, Time Series Analysis</p>

      <h2>Personal Details</h2>
      <ul>
        <li>Phone: 8099045415</li>
        <li>Email: komalsaireddy2005@gmail.com</li>
        <li>College Email: student@mahindrauniversity.edu</li>
      </ul>

      <h2>Skills</h2>
      <p>C, Python, Java, SQL, HTML, CSS</p>
    </div>
  );
}

export default Home;