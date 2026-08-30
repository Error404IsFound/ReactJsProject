import { useState, useEffect} from 'react';
import SquareAdd from './components/SquareAdd/SquareAdd.jsx';
import Square from './components/Square/Square.jsx';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  const [sale, setSale] = useState([])

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("items") || "[]")
    setSale(items)
  }, [])

  return (
  <div className="background">
    <SquareAdd/>
    {sale.map((item, i) => (
      <Square key={i} items={item}/>
    ))}
  </div>
  )
}

export default App
