 import React from "react";
import "./about.css";

export default function AboutUs() {
  return (
    <div className="containerAb">
      

      <section className="main">
        <div className="textSection">
          <h2 className="title">HELLO!<br/>ABOUT US</h2>
          <p className="desc">
           We Are Khmer Code Collective
            Khmer Code Collective is a team of passionate developers who believe that technology
            should be clear, secure, and culturally relevant. We specialize in building web applications using
            PHP, React, MySQL, JavaScript, and C++, with a strong focus on form validation,
            input cleaning, and user-friendly design
        <li><b>💡 What We Do </b>
          <br />- Build secure and scalable websites and apps
          <br />- Design responsive layouts using Flexbox and Bootstrap
          <br />- Solve real-world coding problems with clean, readable code
          <br />- Support Khmer-speaking learners through bilingual documentation and tutorials.</li>
        <li><b>🌍 Why We Code </b>
          <br /> We code to empower. Our mission is to make programming accessible to everyone especially
               in Cambodia by blending technical excellence with cultural understanding.</li>
        <li><b>🤝 How We Work</b>
          <br />- We learn together, share ideas, and grow as a team
          <br />- We value clarity, collaboration, anod continuous improvement
          <br />- We believe in building tools that serve real people, not just machines
                Together, we’re not just writing code — we’re building a future for Khmer tech.</li>
          </p>
          <button className="learnBtn">LEARN MORE</button>
        </div>

        <div className="circles">
          <div className="circle smallCircle"></div>
          <div className="circle smallCircle"></div>
          <div className="circle smallCircle"></div>
          <div className="circle bigCircle"></div>
        </div>
      </section>
    </div>
  );
}