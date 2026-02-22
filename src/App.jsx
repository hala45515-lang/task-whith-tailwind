import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Gallery from "./components/Gallery"
import Home from "./components/Home"
import Menu from "./components/Menu"
import NavBar from "./components/NavBar"
import Testimonials from "./components/Testimonials"


 

const App = () => {
  return (
    <div>
    <NavBar/>
    <Home/>
    <Menu/>
    <Gallery/>
    <Testimonials/>
    <Contact/>
    <Footer/>
  </div>
  )
}

export default App