import "./App.css";
import Button from "./components/Button";

function App() {
  const primary = "#074EE8";
  const secondary = "#07A4E8";
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button color={primary}/>
        <Button color={secondary}/>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
      </div>
    </div>
  );
}

export default App;
