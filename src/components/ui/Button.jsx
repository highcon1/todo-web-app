import React from 'react'

const Button = ({className, children, ariaLabel, id, ...rest}) => {
  return (
    <button id={id} ariaLabel={ariaLabel} className={className} {...rest}>
        {children}
    </button>
  )
}

export default Button