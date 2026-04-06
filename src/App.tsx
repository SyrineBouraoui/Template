import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from './sections/Home';


import "./styles/globals.css"; // make sure this is imported

function App() {
  return (
    <div>
      <Navbar />
      
      <Home />
   
      <Footer />
    </div>
  );
}

export default App;