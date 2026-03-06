import './App.css'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import About from './components/About'
import Footer from './components/Footer'
import Contact from './components/Contact'

function App() {

  return (
    <div>
      <NavBar/>
    <div style={{paddingTop: "70px "}}></div> 
    <Hero/>
    <Gallery/>
    <About/>
    <Contact/>
    <Footer/>
    </div>
  )
}

export default App
