import './Home.css';

export function Home() {
  return (
    <div className="page home-page">
      <h1>Welcome Home</h1>
      <p>
        This is the home page of our application built with React, Vite, and
        TypeScript.
      </p>
      <div className="features">
        <div className="feature-card">
          <h3>⚡ Fast</h3>
          <p>Lightning-fast performance with Vite</p>
        </div>
        <div className="feature-card">
          <h3>🎨 Responsive</h3>
          <p>Beautiful and responsive design</p>
        </div>
        <div className="feature-card">
          <h3>🛡️ Type Safe</h3>
          <p>Full TypeScript support for safety</p>
        </div>
      </div>
    </div>
  );
}
