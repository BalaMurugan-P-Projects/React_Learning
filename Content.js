import React, { use } from 'react';
import { useState} from 'react';
const Content = () => {
    function handelNameChange(){
        const name = ["Asta","yuno","Yami"];
        const int  = Math.floor(Math.random()*3);
        return name[int]
    }
    const handelclick = (name) =>{

        alert(`Vanakam da ${name}`)
    }
    
    const [count,setcount] = useState(99);
    function increementFuction(){
        setcount(count +1);
    }
    function decreementFunction(){
        setcount(count-1);
    }
    return (
        <main>
            <p> Lets </p>
            <button >Recive Mesaaage</button>
            <button onClick={decreementFunction}>-</button>
        <span>{count}</span>
            <button onClick={increementFuction}>+</button>
        </main>
    )
}


export default Content;