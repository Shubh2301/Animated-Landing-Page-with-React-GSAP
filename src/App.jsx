import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './sections/Hero'
import Parallax from './sections/Parallax'
import Quality from './sections/Quality'
import Teste from './sections/Teste'
import SmoothScroll from './SmoothScroll'

const App = () => {
  return (
    <SmoothScroll>
      <Header/>
      <Hero/>
      <Teste/>
      <Quality/>
      <Parallax/>
      <Footer/>
    </SmoothScroll>
   
  )
}

export default App