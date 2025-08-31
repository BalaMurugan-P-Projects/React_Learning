import Content from "./Content";
import Header from "./Header1"
import Footer from "./Footer"; 

import styled from 'styled-components'
import Leaning from "./Learning";
import Namechange from "./Namechange";
function App(){
  
  return(

    <div className="App">
      <Header />
      
      <Content />
      <Footer />
      <Leaning />
      <Namechange />
    </div>
  );
}

export default App;