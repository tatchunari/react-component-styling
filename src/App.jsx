import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import Frown from "/frown.png";
import alertTriangle from "/alert-triangle.png";
import alertCircle from "/alert-circle.png";
import checkCircle from "/check-circle.png";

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
        bgColor="#F9C8C8" 
        icon={Frown}
        message="This is error alert box"/>

        <Alert 
        bgColor="#F9D9C8"
        icon={alertTriangle}
        message="This is warning alert box"
        />

        <Alert 
        bgColor="#F9EBC8"
        icon={alertCircle}
        message="This is info alert box"
        />

        <Alert 
        bgColor="#CEF7CD"
        icon={checkCircle}
        message="This is success alert box"
        />

      </div>
    </div>
  );
}

export default App;
