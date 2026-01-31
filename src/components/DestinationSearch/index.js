import {useState} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

const DestinationSearch = props => {
  const {destinationsList} = props
  const [searchInput, setSearchInput] = useState('')

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const filteredDestinations = destinationsList.filter(each =>
    each.name.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="app-container">
      <h1 className="heading">Destination Search</h1>

      <div className="search-input-container">
        <div className="search-box">
          <input
            type="search"
            className="search-input"
            placeholder="Search"
            value={searchInput}
            onChange={onChangeSearchInput}
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            alt="search icon"
            className="search-icon"
          />
        </div>
      </div>

      <ul className="places-list">
        {filteredDestinations.map(each => (
          <DestinationItem key={each.id} destinationDetails={each} />
        ))}
      </ul>
    </div>
  )
}

export default DestinationSearch
