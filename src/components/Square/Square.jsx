import { useState, useEffect } from 'react'
import './Square.css'
import Image from '../Image/Image.jsx'


function Square(props) {
    const {items} = props
    const [isOpen, setIsOpen] = useState(false)

    // useEffect(() => {
    //     console.log(items)
    // }, [items])
  return (
    <div className='root'>
      <div className='input-set'>
      <text className="title">Item Name: </text>
        <text>{items.sellName}</text>
        <text className="title">Item Cost:  </text>
        <text>{items.sellPrice}</text>
        <text className="specialTitle" onClick={() => setIsOpen(true)}>Image </text>

        {isOpen && (
        <div className="modalOverlay" >
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <div className='closeModalButtonSize' >
                <i class="bi bi-x-circle fs-3" onClick={() => setIsOpen(false)} ></i>
            </div>
                <Image image={items.image} displayOnly/>
             
           </div>
        </div>
      )}
   
      </div>

    </div>
  )
}

export default Square