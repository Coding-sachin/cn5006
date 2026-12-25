import EmojiCounter from "./My Mood Weather Widget";

function App() {
  return (
    <div>
      <h1>My Weather Mood Widget</h1>

      <EmojiCounter pic="Cloudy" />
      <EmojiCounter pic="Rainy" />
      <EmojiCounter pic="Sunny" />
    </div>
  );
}

export default App;
