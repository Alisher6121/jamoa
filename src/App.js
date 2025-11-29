import { useState } from "react";
import "./App.css";
import "./App.jsx"
import { Card } from "./App.jsx";
import { Button } from "./App.jsx";
import { UserInfo } from "./App.jsx";
import { Salom } from "./App.jsx";
import { Counter } from "./App.jsx";
function App() {

  const [salom, setSalom] = useState([
    { id: 1, title: "Salom" },
    { id: 2, title: "sr" },
    { id: 3, title: "salar" },
    { id: 4, title: "sommakm" },
  ]);

  const [ism, setIsm] = useState([
    { id: 1, title: "Alisher Xushnudov 15 yosh" },
    { id: 2, title: "Babur Abdusharipov 15 yosh" },
    { id: 3, title: "Dilshod Vafoev 15 yosh" },
    { id: 4, title: "Artur Zariifboev 15 yosh" },
  ]);

  const deletee = (id) => {
    setSalom(salom.filter((sat) => sat.id !== id));
    setIsm(ism.filter((sat) => sat.id !== id));
  };

  return (
    <div className="App">

      <div className="list">   
        {salom.map((sat) => (
          <div className="card" key={sat.id}>
            <h1>{sat.title}</h1>
            <button onClick={() => deletee(sat.id)}>O‘chir</button>
          </div>
        ))}
      </div>
      <Card/>
      <Button/>
      <UserInfo/>
      <Salom name="Ali" />
      <Salom name="Vali" />
      <Counter/>
      <div className="list">  
        {ism.map((sat) => (
          <div className="card" key={sat.id}>
            <h1>{sat.title}</h1>
            <button onClick={() => deletee(sat.id)}>O‘chir</button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
