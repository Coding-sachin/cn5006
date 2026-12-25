import { useState } from "react";

import Cloudy from "./assets/cloudy.jpeg";
import Rainy from "./assets/rainy.jpeg";
import Sunny from "./assets/sunny.jpeg";

function EmojiCounter({ pic }) {
  const [count, setCount] = useState(0);

  const weatherImages = {
    Cloudy: Cloudy,
    Rainy: Rainy,
    Sunny: Sunny,
  };

  const image = weatherImages[pic] || Cloudy;

  return (
    <div className="App">
      <h2>{pic}</h2>

      <img
        src={image}
        alt={pic}
        width="200"
      />

      <button onClick={() => setCount(count + 1)}>
        Clicked {count} times
      </button>
    </div>
  );
}

export default EmojiCounter;
