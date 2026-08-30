import "./Input.css"
import { useState } from "react";

function Input(props){
    const {name, title, value, setValue, type} = props;


    const setChange = (e) => {
        setValue(e.target.value)
    }
   return (
    <div>
       <text className="title">{title}</text>
        <input name={name} value={value} onChange={setChange} type={type}/>
    </div>
   )
}

export default Input