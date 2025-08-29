import React from "react";
import './Die.css';

export default function Die(props){
    const styles={
        backgroundColor: props.isHeld?"#59E391": "white"
    }
    // function handleClick(){
    //     return props.isHeld= !props.isHeld;
    // }
    //console.log(props)
    return(
        <div className="dice-face" style={styles} onClick={props.holdDice}>
            <h2 className="dice-num" >{props.value}</h2>
        </div>
    )
}