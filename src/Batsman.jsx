import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [six, setSix] = useState(0);

    const singleAdd = () =>{
        const updatedRun = runs + 1;
        setRuns(updatedRun);
    }
    const sixAdded = () =>{
        const updatedRun = runs + 6;
        const TotalSix = six + 1;
        setSix(TotalSix);
        setRuns(updatedRun);
    }

    return (
        <div>
            {
                runs > 50 &&  <p>You get 50 run . Congratulations.</p>
            }
            <h2>Total Ran Team A.</h2>
            <h5>Total Six : {six}</h5>
            <p>Total Run {runs}</p>

            <button onClick={singleAdd}>Single </button>
            <button>Four </button>
            <button onClick={sixAdded}>Six </button>
        </div>
    )
}