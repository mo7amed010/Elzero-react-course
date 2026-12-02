import { useState } from 'react';
import './App.css'
import Counter from './components/Counter';
import CourseCard from './components/CourseCard';
import Stats from './components/CourseStats';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import NamePreview from './components/NamePreview';
import courses from './data/courses';
import CoursesFilter from './components/CoursesFilter';

function App() {

  // const bigCourses = courses.filter(course => course.lessons > 10)
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all")
  const [specialOnly, setSpecialOnly] = useState(false)
  
  // const filteredCourses = courses.filter((course) => course.title.toLowerCase().includes(search.toLowerCase()))

  // const typeFilterdCourses = filteredCourses.filter((course) => {
  //   if(typeFilter == "free")
  //     return course.price === 0

  //   if (typeFilter == "paid")
  //     return course.price > 0

  //   return true
  // })

  // const displayedCoursed = typeFilterdCourses.filter (course => {
  //   if (specialOnly)
  //     return course.isSpecial

  //   return true
  // })

  const allFilteredCourses = courses.filter( course => {
    
    if(!course.title.toLowerCase().includes(search.toLocaleLowerCase()))
      return false

    if(typeFilter == "free" && course.price !== 0)
      return false

    if(typeFilter == "paid" && course.price === 0)
      return false

    if (specialOnly && !course.isSpecial)
      return false

    return true
  })


  return (
  <>
    <Header/>

      <main>

        <Stats courses={allFilteredCourses}/>

        <CoursesFilter
          search={search}
          setSearch={setSearch}
          specialOnly={specialOnly}
          setSpecialOnly={setSpecialOnly}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
        />

        {
          allFilteredCourses.length > 0 ?
                  <div className="courses" id="courses">
                    {allFilteredCourses.map(course => <CourseCard key={course.id} {...course}/>)}
                </div>
              :
              <div>No Courses Avaialble</div>
        }
        <Counter/>
        <NamePreview/>
      </main>

    <Footer/>
  </>
  )
}



export default App;