

import React from 'react';
import './styles.css'; 


export function Button({ children, ...rest }) {
  return (
    <button className="custom-button" {...rest}>
      {children}
    </button>
  );
}

