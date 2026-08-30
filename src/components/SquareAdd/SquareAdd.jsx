import { useState, useCallback } from 'react'
import './SquareAdd.css'
import Input from '../Input/Input.jsx'
import Image from '../Image/Image.jsx'

function SquareAdd() {
  const [isOpen, setIsOpen] = useState(false)
  const [sellName, setSellName] = useState("");
  const [sellPrice, setSellPrice] = useState(0);
  const [image, setImage] = useState('')
  const [uploading, setUploading] = useState(false)

//   useEffect(() => {
//     console.log("sellName: ", sellName)
//   }, [sellName])

    const onSubmit = useCallback(() => {
       if (!uploading){
        setUploading(true)
        const item = {
            image,
            sellPrice,
            sellName
        }
        const existing = JSON.parse(localStorage.getItem("items") || "[]")
        existing.push(item)
        localStorage.setItem("items", JSON.stringify(existing))
        setIsOpen(false)
        setUploading(false)
        window.location.reload()
       }
    }, [sellName, sellPrice, image])

  return (
    <div className='root' onClick={() => setIsOpen(true)}>
      <div className='plusIcon' >
        <i className="bi bi-plus-circle fs-3" ></i>
      </div>

      {isOpen && (
        <div className="modalOverlay" >
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <div className='closeModalButtonSize' >
                <i class="bi bi-x-circle fs-3" onClick={() => setIsOpen(false)} ></i>
            </div>

            <div className='input-set'>
                <Input name="selling-name" title="Name of Item:" value={sellName} setValue={setSellName}/>
                <Input name="selling-price" title="Price:" value={sellPrice} setValue={setSellPrice} type={"number"}/>
                <Image setImage={setImage}/>
                <button className="submitButton" onClick={onSubmit}>Submit</button>
            </div>

           
           </div>
        </div>
      )}
    </div>
  )
}

export default SquareAdd