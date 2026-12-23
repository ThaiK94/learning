import { useState } from "react";

const containerStyle = {
        display:"flex",
        alignItems: 'center',
        gap: '16px'
};

const starContainer = {
    display: 'flex',
    gap:'4px'
};

const textStyle= {
    lineHeight: '0',
    margin: '0'
};

type StarRatingProp = {
    maxRating: number
}

export function StarRating({maxRating= 5}: StarRatingProp){
    const [rating, setRating] = useState(0);
    const [tempRating, setTempRating] = useState(0);

    function handleRating(rating: number){
        setRating(rating+1);
    }


    return(
        <div style={containerStyle}>
            <div style = {starContainer}>
                {Array.from({length: maxRating}, (_, i)=> <Star 
                full={tempRating? tempRating>=1+i: rating>= i+1} 
                onClick={()=>handleRating(i)}
                onHoverIn= {()=>setTempRating(i+1)}
                onHoverOut={()=>setTempRating(0)}
                key={i}></Star>)}
            </div>
            <p style={textStyle}>{tempRating || rating || ""}</p>
        </div>
    );

}


type StarProp={
    onClick: ()=> void,
    full: boolean,
    onHoverIn : ()=> void,
    onHoverOut: ()=>void
}
function Star({onClick, full, onHoverIn, onHoverOut}: StarProp){
    return (
        <span className={`font-bold ${full ? `text-amber-300`: `text-black`} hover:cursor-pointer`} onClick={onClick} onMouseEnter={onHoverIn} onMouseLeave={onHoverOut}>*</span>
    );
}