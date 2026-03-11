
import Counter from './Counter';
import Batsman from './Batsman';
import Bowler from './Bowler';
import Users from './Users'
import './App.css';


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
      <Users></Users>
      <Bowler></Bowler>


      {/* <Batsman></Batsman>

      <Counter></Counter> */}
      

     
      
    </>
  )
}

export default App
