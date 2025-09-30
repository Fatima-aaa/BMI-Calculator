import React, {useState} from "react";


function App() {

  const [weight,setWeight]= useState(0);
  const [height,setHeight]= useState(0);
  const [bmi,setBmi]= useState("");
  const [message,setMessage]= useState("");

  let calBmi=(e)=> {
    e.preventDefault();

    if (weight===0 || height===0)
      {alert ("Please enter valid vlues")}
    else{
      let bmi= (weight/(height*height)*703)
      setBmi(bmi.toFixed(1))

      if(bmi<25)
      {setMessage("Underweight")}
      else if(bmi>=25 && bmi<30)
      {setMessage("Perfect BMI")}
      else
      {setMessage("Overweight")}
    }

  }

  let reload=()=>{
    window.location.reload ()
  }

  return (
    <div className="App">
    <div className="container">
      <h2>BMI Calculator</h2>
      <form onSubmit={calBmi}>
        <div>
          <label>Weight (lbs)</label>
          <input type="text" placeholder="Enter your weight" value={weight} onChange={(e)=> setWeight(e.target.value)}/>
        </div>
        <div>
          <label>Height (in)</label>
          <input type="text" placeholder="Enter your height" value={height} onChange={(event)=> setHeight(event.target.value)}/>
        </div>
        <div>
          <button className="btn" type="submit">Submit</button>
          <button className="btn btn-outline" type="submit" onClick={reload}>Reload</button>
        </div>
        <div className="center">
          <h2>Your BMI is: {bmi}</h2>
          <p>{message}</p>
        </div>
      </form>
    </div>
    </div>
  );
}

export default App;
