// Write your code here
import './index.css'

const DestinationItem = props => {
  const {destinationDetails} = props
  const {name, imgUrl} = destinationDetails

  return (
    <div>
      <ul className="places-container">
        <li className="place-card">
          <img src={imgUrl} alt={name} className="place-image" />
          <p className="place_name">{name}</p>
        </li>
      </ul>
    </div>
  )
}

export default DestinationItem
