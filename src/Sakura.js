import React from "react";
function Sakura() {
  const petals = new Array(20).fill(0);
  return (
    <div className="sakura-container">
      {petals.map((_, i) => (
        <div key={i} className="petal"></div>
      ))}
    </div>
  );
}

export default Sakura;