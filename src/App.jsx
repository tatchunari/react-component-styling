import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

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
        <Alert 
        message="This is error alert box"
        status="error"/>


        <Alert 
        message="This is warning alert box"
        status="warning"
        />

        <Alert 
        message="This is info alert box"
        status="info"
        />

        <Alert 
        message="This is success alert box"
        status="success"
        />

      </div>
    </div>
  );
}

export default App;
