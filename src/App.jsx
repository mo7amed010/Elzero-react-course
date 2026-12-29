import './App.css'
import MasterLayout from './components/layout/MasterLayout';
import SimpleLayout from './components/layout/SimpleLayout';

import { Route, Routes } from 'react-router';
import Courses from './pages/Courses';
import About from './pages/About';
import Register from './pages/Register';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import CourseDetails from './pages/CourseDetails';
import Users from './pages/Users';
import Login from './pages/Login';
import { useState } from 'react';

function App() {

    const [loggedInUser, setLoggedInUser] = useState(() => {
    const storedUser = localStorage.getItem("loggedInUser");
      return storedUser ? JSON.parse(storedUser) : null;
    });

  return (
  <>

        <Routes>
          <Route element={<MasterLayout loggedInUser={loggedInUser}/>}>
            <Route path='/' element={<Home/>}/>
            <Route path='/courses' element={<Courses/>}/>
            <Route path='/courses/:id' element={<CourseDetails/>}/>
            <Route path='/about' element={<About loggedInUser={loggedInUser}/>}/>
            <Route path='/users' element={<Users/>}/>
            <Route path='/login' element={<Login loggedInUser={loggedInUser} setLoggedInUser={setLoggedInUser}/>}/>
          </Route>

          <Route element={<SimpleLayout loggedInUser={loggedInUser}/>}>
            <Route path='/register' element={<Register/>}/>
            <Route path='*' element={<NotFound/>}/>
          </Route>
        </Routes>

  </>
  )
}



export default App;