import AppleCatcher from "../components/AppleCatcher";

export default function Fun() {
  return (
    <div style={{ padding: "24px" }}>
      <h1>AppleVerse Arcade</h1>
      <p style={{ opacity: .8 }}>Catch the apples. Miss 3 and it's game over!</p>
      <AppleCatcher />
    </div>
  );
}

