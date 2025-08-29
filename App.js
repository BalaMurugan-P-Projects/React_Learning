function App(){
  function handelNameChange(){
    const names = ["Asta","yuno","Yami"];
    const int  = Math.floor(Math.random()*3);
    return names[int]
  }
  return(
    <div>
      <p>"Let's {handelNameChange()} be friends!</p>
    </div>
  );
}

export default App;
