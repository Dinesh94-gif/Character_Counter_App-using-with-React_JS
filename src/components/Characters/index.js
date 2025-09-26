import './index.css'

const Characters = props => {
  const {Details} = props
  const {name, count} = Details

  return (
    <li className="list-item">
      <p className="count-characters">
        {name} : {count}
      </p>
    </li>
  )
}

export default Characters
