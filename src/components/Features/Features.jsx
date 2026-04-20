import React from "react";
import "./Features.css";

export default function Features() {
  return (
    <section className="features">
      <div className="feature">
        <h3>Fast</h3>
        <p>Optimized for performance.</p>
      </div>
      <div className="feature">
        <h3>Reusable</h3>
        <p>Component-based architecture.</p>
      </div>
      <div className="feature">
        <h3>Scalable</h3>
        <p>Grow your app easily.</p>
      </div>
    </section>
  );
}