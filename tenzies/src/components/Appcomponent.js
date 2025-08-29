import React from "react";
import './Appcomponent.css';
import Die from "./Die";
import {nanoid} from "nanoid";
import { useWindowSize } from 'react-use';
import Confetti from 'react-confetti';

function Appcomponent(){
    const [allDice, setallDice]= React.useState(allNewDice())
    const [tenzies, setTenzies]= React.useState(false)
    const { width, height } = useWindowSize()
    React.useEffect(()=> { 
        const allHeld=allDice.every(die => die.isHeld===true)
        const firstValue=allDice[0].value
        const allValue=allDice.every(die=> die.value===firstValue)
        if(allHeld && allValue){
            setTenzies(true)
            console.log("You Won")
        }
    },[allDice])

    function allNewDice() {
        const newDice=[]
        for(let i=0;i<10;i++)
        {
            newDice.push({ 
            value: Math.ceil(Math.random()*6),
            isHeld:false,
            id: nanoid()
            });
        }
    return newDice
    }   

    function rollDice(){
        if(!tenzies){
        setallDice((prevDices) => {
            return prevDices.map((dice)=> {
                return dice.isHeld===false?{...dice,value:Math.ceil(Math.random()*6)}:dice
                })
            })
        }
        else{
            setTenzies(false)
            setallDice(allNewDice())
            
        }

    }

    function holdDice(id){
        //console.log(id)
        setallDice((prevDices) => {
            return prevDices.map((dice)=> {
                return dice.id===id?{...dice,isHeld:!dice.isHeld}:dice
            })
        })
    }
//console.log(allDice)
const diceElements=allDice.map(die => 
<Die key={die.id} 
value={die.value} 
isHeld={die.isHeld} 
holdDice={()=>holdDice(die.id)}
/>)

    return(
    <div className="app-component">
        {tenzies &&<Confetti width={width} height={height} />}
        <div className="main">
            <h1>Tenzies</h1>
            <p className="para">Roll until dice are the same. Click each dice to freeze 
                it a its current value between rolls.
            </p>
            <div className="dice-container">
                {diceElements}
            </div>
            <button className="roll-button" onClick={rollDice}>{tenzies?"New Game" :"Roll"}</button>
            
            
        </div>
    </div>
    )
}

export default Appcomponent;