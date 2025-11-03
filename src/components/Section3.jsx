import { useState } from "react";

export default function Section3() {
  const [text, setText] = useState(
    "Some quick example text to build on the card title and make up the bulk of the card’s content."
  );

  const handleConvert = () => {
    if (text === text.toUpperCase()) {
      setText(text.toLowerCase());
    } else {
      setText(text.toUpperCase());
    }
  };

  return (
    <>
      <center>
        <div className="card5" style={{ width: "18rem" }}>
          <div className="card-body">
            <p
              className="card-text"
              style={{
                color: "white",
                border: "1px solid white",
                borderRadius: "5px",
                padding: "10px",
              }}
            >
              {text}
            </p>
            <button onClick={handleConvert} className="btn btn-primary">
              Convert Case
            </button>
          </div>
        </div>
      </center>
    </>
  );
}
