import { useState } from "react";
function Counter (){


const [count, setCount] = useState(0);

const handleIncrement = ()=>{
    setCount((count)=>{
        return count+1;
    })
}

const handleDecrement = ()=>{
    setCount(()=>{
        return count-1;
    })
}

const handleResetCount = ()=>{
    setCount(()=>{
        return 0;
    })
}

    return <>
            <div class="flex flex-col bg-red-600 align-middle items-center p-4 rounded-2xl ">
                <div>
                    <h1 class="text-5xl">{count}</h1>
                </div>
                <div class="p-4 gap-1.5">
                    <button class="bg-red-400 p-2 m-2" onClick={()=>{handleDecrement()}}>Decrement</button>
                    <button class="bg-green-400 p-2 m-2 " onClick={()=>{handleIncrement()}}>Increment</button>
                    <button class="bg-yellow-400 p-2 m-2" onClick={()=>{handleResetCount()}}>Reset</button>
                </div>
            </div>
    </>
}

export default Counter;