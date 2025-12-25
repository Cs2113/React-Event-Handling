
import './App.css'

function App() {
 
function handleClick(){
  alert("I am getting clicked")
}
function handleMouseOver(){
  alert("mouse over para")
}

function handleInputChange(e){
  console.log("Value till now: ", e.target.value );
  // console.log("the value in the input has been changed")

}
function handleSubmit(e){
e.preventDefault();
alert("form submit?");
}

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleInputChange} />
        <button type="submit">Submit</button>
      </form>

      {/* <p onMouseOver={handleMouseOver} style={{border:"2px solid black"}}>
        I am a para
      </p>

      <button onClick={(handleClick)}>
          Click me 
      </button> */}
    </div>
  )
}

export default App

