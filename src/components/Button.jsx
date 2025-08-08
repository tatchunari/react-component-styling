/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button(props) {
  const { color, primary, secondary, Error, Success } = props;
  const buttonColor = primary ? '#074EE8' : secondary ? '#07A4E8' : Error ? '#DE5753' : Success ? '#26B795' : color;

  return ( 
    <button 
      css={css`
        padding: 16px;
        width: 171.19px;
        height: 50px;
        background-color: ${buttonColor};
        font-size: 16px;
        border-radius: 4px;
        color: white;
        font-weight: bold;
        gap: 8px; 
        font-family: sarabun;
      `}
    >
      Large
    </button>
  );
}

export default Button;