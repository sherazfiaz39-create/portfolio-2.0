 import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import editor from "../../Assets/Projects/codeEditor.png";
import leaf from "../../Assets/Projects/leaf.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              title="Calculater-App"
              description="A simple calculator built with JavaScript that can perform basic arithmetic operations like addition, subtraction, multiplication, and division"
             demoLink="https://cal-gvxyu5ceb-sharaz-fiazs-project"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              title="Exchange currency-App"
              description="A basic currency converter using JavaScript. It allows users to convert between different currencies based on static conversion rates."
            demoLink=" https://exc-hhjq371u9-sharaz-fiazs-projects.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              title="Somologs-Page"
              description="Personal chat room built with React.js, Material-UI, and Firebase. Includes realtime messaging, image sharing, and reactions."
             demoLink="https://portfolio910-git-main-sharaz-fiazs-projects.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              title="Heroku-App"
              description="AI model trained with PyTorch to detect plant diseases using leaf dataset. Achieved 98% accuracy with ResNet34."
              demoLink="https://plant49-ai.herokuapp.com/"
            />
          </Col>
 
 
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
