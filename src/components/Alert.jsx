/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Alert({ bgcolor, icon, text }) {
  return (
    <div
      css={css`
        display: flex;
        align-items: center;
        padding: 16px;
        width: 400px;
        background-color: ${bgcolor};
        border-radius: 8px;
        color: black;
        font-weight: bold;
        gap: 10px;
        font-family: 'Sarabun', sans-serif;
        margin-bottom: 10px;
      `}
    >
      <span>{icon}</span>
      <span>{text}</span>
    </div>
  );
}

export default Alert;
