import './About.css';

export function About() {
  return (
    <div className="page about-page">
      <h1>About Us</h1>
      <p>
        Learn more about this project and the technologies we use to build
        amazing applications.
      </p>
      <div className="about-content">
        <section className="about-section">
          <h2>Project Overview</h2>
          <p>
            This is a demonstration of a modern React application built with
            Vite and TypeScript. It showcases routing, state management with
            Context API, form handling with react-hook-form, and responsive
            design.
          </p>
        </section>
        <section className="about-section">
          <h2>Technologies Used</h2>
          <ul>
            <li>React 19</li>
            <li>Vite</li>
            <li>TypeScript</li>
            <li>React Router DOM</li>
            <li>React Hook Form</li>
            <li>CSS Modules</li>
          </ul>
        </section>
        <section className="about-section">
          <h2>Features</h2>
          <p>
            This application includes multi-page routing, centralized theme
            management using Context API, and advanced form handling with
            validation.
          </p>
        </section>
      </div>
    </div>
  );
}
