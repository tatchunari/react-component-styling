import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import frown from './assets/frown.svg';
import alertcircle from './assets/alert-circle.svg';
import alerttriangle from './assets/alert-triangle.svg';
import checkcircle from './assets/check-circle.svg';

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
      <Button primary /> <br />
      <Button secondary /> <br />
      <Button Error /> <br />
      <Button Success /> <br />
      </div>
      <hr />
      <div className="alert-components-section">
      <Alert
        bgcolor="#F9C8C8"  
          icon={<img src={frown} alt="alert-circle" />} 
          text="This is error alert box"
      />
      
      <Alert
        bgcolor="#F9D9C8"  
        icon={<img src={alerttriangle} alt="alert-circle" />}    
        text="This is warning alert box"
      />
      
      <Alert
        bgcolor="#F9EBC8" 
        icon={<img src={alertcircle} alt="alert-circle" />}          
        text="This is info alert box"
      />
      
      <Alert
        bgcolor="#CEF7CD"   
        icon={<img src={checkcircle} alt="alert-circle" />}          
        text="This is success alert box"
      />
      </div>
    </div>
  );
}

export default App;
