import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Sheraz fiaz </span>
            from <span className="purple"> Bhawalpure, Pakistan.</span>
            <br />
           “I specialize in front-end development and design, turning ideas into interactive web experiences..
            <br />
            “I have completed my Integrated MSc (IMSc) in Mathematics and Computing from BIT Mesra.”
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Sheraz fiaz</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
