import React, { useState } from "react";

const Learning = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Text
      </button>

      {show && <p>Hello 👋, now I am visible!</p>}
    </div>
  );
};

export default Learning;
