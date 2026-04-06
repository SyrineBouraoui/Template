import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from './sections/Home';
import Speakers from "./sections/Speakers";
import Team from "./sections/Team";
import Agenda from "./sections/Agenda";
import Opportunities from "./sections/Opportunities";
import Aboutus from "./sections/Aboutus";
import Eventdetails from "./sections/Eventdetails";

import "./styles/globals.css"; // make sure this is imported

function App() {
  return (
    <div>
      <Navbar />
      
      <Home />
      <Aboutus/>
      <Eventdetails/>
      <Speakers />
      <Team />
      <Agenda />
      <Opportunities />
      <Footer />
    </div>
  );
}

export default App;