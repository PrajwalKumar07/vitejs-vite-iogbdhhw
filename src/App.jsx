import React, {useState} from 'react'

export default function App(){
  const[size, setSize] = useState(3)

  const generateGrid = () => {
    let count = 1

    return Array.from({length:size}, () =>
    Array.from ({length:size}, ()=> count++)
    );
  }

  const grid = generateGrid();

  return(
    <div>
      <input 
      type = "number"
      value = {size}
      onChange = {(e)=> setSize(Number(e.target.value))}
      />

      <div 
      style = {{
        display: "grid",
        gridTemplateColumns: `repeat(${size}, 50px)`
      }}
        >
          
          {grid.flat().map((num) =>(
            <div key = {num}
            style = {{
              border: "1px solid black",
              padding: "10px"
            }}
            >

              {num}
              </div>
            
  ))}
        
     
      

      </div>

      </div>

  );


}