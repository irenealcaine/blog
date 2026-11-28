import React from 'react'
import './Input.css'

const Input = ({ type, placeholder, value, onChange, id, label, autoComplete }) => {
  return (
    <div className="input-field">
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        className='text-input'
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
      />
    </div>
  )
}

export default Input