import 'react'

const Button = ({style , text,action}) => {
  return (
    <div>
      <button onClick={action} className={`${style}`}>{text}</button>
    </div>
  )
}

export default Button
