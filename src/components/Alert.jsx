// Start coding here
import frown from "../assets/frown.png";
import alertTriangle from "../assets/alert-triangle.png";
import alertCircle from "../assets/alert-circle.png";
import checkCircle from "../assets/check-circle.png";

export default function Alert(props) {
  let bgColor = "";
  let AlertIcon;

  if (props.status === 'error') {
    bgColor = "#F9C8C8";
    AlertIcon = frown;
  } else if (props.status === 'warning') {
    bgColor = "#F9D9C8";
    AlertIcon = alertTriangle;
  } else if (props.status === 'success') {
    bgColor = "#CEF7CD";
    AlertIcon = checkCircle;
  } else if (props.status === 'info') {
    bgColor = "#F9EBC8";
    AlertIcon = alertCircle;
  }
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      gap: '20px',
      width: '400px',
      height: '50px',
      backgroundColor: `${bgColor}`,
      borderRadius: '7px',
      alignItems: 'center',
      textAlign: 'center',
      paddingLeft: '25px'
    }}>
      <img src={AlertIcon} alt={AlertIcon}/>      
      <p style={{
        color: '#444444',
        fontWeight: 'bolder'
      }}>
        {props.message}
      </p>
    </div>
  )
}
