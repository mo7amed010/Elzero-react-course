import "./courses.css"

import { useState, useEffect } from 'react';
import CourseCard from '../components/CourseCard';
import Stats from '../components/CourseStats';
import courses from '../data/courses';
import CoursesFilter from '../components/CoursesFilter';

function Courses() {

  // const bigCourses = courses.filter(course => course.lessons > 10)
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all")
  const [specialOnly, setSpecialOnly] = useState(false)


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

  useEffect(() => {
    document.title = search === "" ? "Courses" : `Search For ${search}`
  }, [search])

  return (
  <>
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
            <div>No Courses Available</div>
    }
  </>
  )
}
export default Courses;