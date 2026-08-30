import { useState, useEffect } from 'react'
import "./Image.css"

function Image(props){
    const {image, setImage, displayOnly} = props;
    const [base64, setBase64] = useState('');

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
    
        const reader = new FileReader();
    
        reader.onloadend = () => {
          setBase64(reader.result); 
          setImage(reader.result)
        };
    
        reader.readAsDataURL(file);
    }

    useEffect(() => {   
        setBase64(image)
    }, [image])

    // useEffect(() => {
    //     console.log("base64: ", base64)
    // }, [base64])

    return <div>
       {base64 ? <img src={base64} alt="preview" style={{ width: "200px" }} />
       :  displayOnly ? null :  <div> 
       <text className='title'>Image: </text>
       <input 
           type="file" 
           accept="image/*" 
           onChange={handleImageUpload}
       />
      </div>
       
       }

    </div>
}

export default Image