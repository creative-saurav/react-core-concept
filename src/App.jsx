
import './App.css';
import Counter from './Counter';
import Batsman from './Batsman';
import Bowler from './Bowler';

function App() {
 function handleClick(){
  alert('Normal Click');
 }

 const handleClick2 = () =>{
  alert('Arrow handle Click');
 }


  return (
    <>
      
      <h4>Vite + React</h4>
      <Bowler></Bowler>


      {/* <Batsman></Batsman>

      <Counter></Counter> */}
      

     
      
    </>
  )
}

export default App
