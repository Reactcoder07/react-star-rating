 import { useState } from 'react'
 import './StarRating.css';
 
 const StarRating = () => {
    const [rating, setRating] = useState();
    const [hover, setHover] = useState(0)
    console.log(rating);
    
    let arr = new Array(5).fill(0);
    
    
   return (
     <div>
     <div className='head'>
        <h1>Star Rating</h1>
        <p>Rate this product:</p>
     </div>
        <div className='container'>
        {
            arr.map((_, index)=>{
                return(
                    <span
                    key={index}
                    className={hover == 0 && index<rating || index < hover ?"starfilled":"star"}
                    onClick={()=>setRating(index+1)}
                    onMouseEnter={()=>setHover(index+1)}
                    onMouseLeave={()=>setHover(0)}
                    >
                    &#9733;
                    
                    </span>
                )
            })
        }
     </div>
     <p className='result'>Your Rating: {rating} / 5</p>
     </div>
   )
 }
 
 export default StarRating