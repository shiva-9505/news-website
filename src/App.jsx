import { useState } from 'react';
import NavBar from './components/NavBar'
import NewsArea from './components/NewsArea'

const App = () => {
  const [category, setCategory] = useState('general');
  return (
    <div>
      <NavBar setCategory={setCategory}/>
      <NewsArea category={category}/>
    </div>
  )
}

export default App
