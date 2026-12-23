
import { useState } from "react";
import { Link } from "react-router";

function CourseCard({id, title, lessons, price = 0, challenges, isSpecial = false, description ,children }) {

  const [isVisible , setVisible] = useState(false);

  return (
    <div className="course-card">
      <h3># {id} - {title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : `Lesssons Count: ${lessons}`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}

      <Link to={`/courses/${id}`} className="description-toggle">Details</Link>
      {/* {isVisible && 
        <p className="course-description">{description}</p>
      } */}

      {/* { description && 
        <button className="description-toggle" type="button" onClick={()=> setVisible(!isVisible)}>{isVisible ? "Hide description" : "Show description"}</button>
      } */}
      {children}


    </div>

  );
}

export default CourseCard;