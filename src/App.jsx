import './App.css'

import Footer from './components/layout/Footer';
import Header from './components/layout/Header';

import { Route, Routes } from 'react-router';
import Courses from './pages/Courses';
import About from './pages/About';
import Register from './pages/Register';
import Home from './pages/Home';

function App() {



  return (
  <>
    <Header/>

      <main>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/courses' element={<Courses/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/register' element={<Register/>}/>
        </Routes>
      </main>

    <Footer/>
  </>
  )
}



export default App;