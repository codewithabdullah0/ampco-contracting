import Home from './Components/Home'
import NavBar from './Components/NavBar.js'
import Projects from './Components/Projects.js';
import OrangeBuilding from './Components/OrangeBuilding.js';
import Footer from './Components/Footer'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Safety from './Components/Safety.js';
import Contact from './Components/Contact.js';
import About from './Components/About.js';
import ScrollToTop from './Components/ScrollToTop.js'
import BoeingBeach from './Components/BoeingBeach.js';
import GoogleSpruce from './Components/GoogleSpruce.js';
import OneWestside from './Components/OneWestside.js';
import KnoxLogistics from './Components/KnoxLogistics.js';
import GreatPark from './Components/GreatPark.js';
import KincaidPit from './Components/KincaidPit.js';
import Porsche from './Components/Porsche.js';
import Culver from './Components/Culver.js';



function App() {
  return (
    <div>

      <BrowserRouter>
        <ScrollToTop></ScrollToTop>

        <NavBar></NavBar>
        <Routes>

          <Route path="/" element={<Home></Home>} />
          <Route path="/projects" element={<Projects></Projects>} />
          <Route path="/orange-building" element={<OrangeBuilding></OrangeBuilding>} />
          <Route path="/boeingbeach" element={<BoeingBeach></BoeingBeach>} />
          <Route path="/googlespruce" element={<GoogleSpruce></GoogleSpruce>} />
          <Route path="/onewestside" element={<OneWestside></OneWestside>} />
          <Route path="/knoxlogistics" element={<KnoxLogistics></KnoxLogistics>} />
          <Route path="/greatpark" element={<GreatPark></GreatPark>} />
          <Route path="/kincaidPit" element={<KincaidPit></KincaidPit>} />
          <Route path="/porsche" element={<Porsche></Porsche>} />
          <Route path="/culver" element={<Culver></Culver>} />




          <Route path="/safety" element={<Safety></Safety>} />
          <Route path="/about" element={<About></About>} />
          <Route path="/contact" element={<Contact></Contact>} />

        </Routes>
        <Footer></Footer>
      </BrowserRouter>

    </div>

  );
}

export default App;
