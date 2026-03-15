import React, { useState } from "react";
import "./App.css";

function App() {

  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [history, setHistory] = useState([]);

  const predictNews = async () => {

    if(text.trim() === ""){
      alert("Please enter news text");
      return;
    }

    const response = await fetch("http://127.0.0.1:5000/predict",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({text:text})
    });

    const data = await response.json();

    setResult(data.prediction);
    setConfidence(data.confidence);

    // Add to prediction history
    const newHistory = {
      news: text.substring(0,80) + "...",
      prediction: data.prediction,
      confidence: data.confidence
    };

    setHistory([newHistory, ...history]);

    setText("");
  };

  return (

    <div className="dashboard">

      <h1>📰 Fake News Detection System</h1>

      <div className="card">

        <textarea
          placeholder="Paste news article here..."
          value={text}
          onChange={(e)=>setText(e.target.value)}
        />

        <button onClick={predictNews}>Analyze News</button>

      </div>

      {result && (

        <div className="result-card">

          <h2 className={result === "REAL NEWS" ? "real" : "fake"}>
            {result}
          </h2>

          <p>Confidence: {confidence}%</p>

          <div className="progress-bar">
            <div
              className="progress"
              style={{width: confidence + "%"}}
            ></div>
          </div>

        </div>

      )}

      <div className="history">

        <h3>Prediction History</h3>

        {history.map((item,index)=>(
          <div key={index} className="history-item">

            <p>{item.news}</p>

            <span className={item.prediction === "REAL NEWS" ? "real" : "fake"}>
              {item.prediction}
            </span>

            <span>{item.confidence}%</span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;