// Start coding here

export default function Alert(props) {
  const { bgColor, message, icon} = props;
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
      <img src={icon} style={{
        width: '17px',
      }}/>
      <p style={{
        color: '#444444',
        fontWeight: 'bolder'
      }}>
        {message}
      </p>
    </div>
  )
}
