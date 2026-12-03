
import { useState } from 'react'
import SearchSection from './components/SearchSection'
import HotelDetails from './components/HotelDetails'
import './App.css'

function App() {
  const [searchData, setSearchData] = useState(null)

  const handleSearch = (data) => {
    setSearchData(data)
    console.log('Search Details:', data)
  }

  return (
    <main className="my-sections">
      <SearchSection onSearch={handleSearch} />

      {searchData && (
        <p className="search-feedback">
          Searching hotels in {searchData.destination}
        </p>
      )}

      <HotelDetails />
    </main>
  )
}

export default App
