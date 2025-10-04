import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [toDos, setToDos] = useState([])
  const [toDo, setToDo] = useState('')
  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Whoop, it's Wednesday 🌝 ☕ </h2>
      </div>
      <div className="input">
        <input value={toDo} onChange={(e) => setToDo(e.target.value)} type="text" placeholder="🖊️ Add item..." />
        <i onClick={() => { setToDos([...toDos, { id: Date.now(), text: toDo, status: false }]); setToDo(""); }} className="fas fa-plus"></i>
      </div>
      <div className="todos">
        {toDos.map((value) => {

          return (
            <div className="todo">
              {/* <div className="left">
            <input onChange={(e)=>{
              console.log(e.target.checked);
              console.log(value);
              setToDos(toDos.map(obj=>{
                if(obj.id===value.id){
                  obj.status=e.target.checked
                }
                return obj
              }))
            }} value={value.status} type="checkbox" name="" id="" />
            <p style={{ textDecoration: value.status ? 'line-through' : 'none' }}>
                  {value.text}
                </p>
          </div> */}
              <div className="left">
                <input
                  type="checkbox"
                  checked={value.status}
                  onChange={(e) => {
                    setToDos(toDos.map(obj => {
                      if (obj.id === value.id) obj.status = e.target.checked;
                      return obj;
                    }))
                  }}
                />
                <div className="todoText">
                  <p style={{ textDecoration: value.status ? 'line-through' : 'none' }}>
                    {value.text}
                  </p>
                  <span className="date">{new Date(value.id).toLocaleString()}</span>
                </div>
              </div>
              <div className="right">
                <i onClick={() => setToDos(toDos.filter(obj => obj.id !== value.id))} className="fas fa-times"></i>
              </div>
            </div>
          )
        })}
        {/* Completed tasks below */}
        
      </div>
    </div>
  );
}

export default App;
