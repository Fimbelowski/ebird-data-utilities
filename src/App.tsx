import { useState } from "react";

import type Barchart from "./types/barchart";
import parseBarchart from "./parseBarchart/parseBarchart";

function App() {
  const [fileValue, setFileValue] = useState<Barchart>();
  console.log(fileValue);

  return (
    <input
      accept=".txt"
      onChange={(event) => {
        const files = event.target.files;

        if (files === null) {
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          const { result } = reader;

          if (typeof result === "string") {
            setFileValue(parseBarchart(result));
          }
        };

        reader.readAsText(files[0]);
      }}
      type="file"
    />
  );
}

export default App;
