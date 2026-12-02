import "./courses-filter.css"

function CoursesFilter({search, setSearch, specialOnly, setSpecialOnly, typeFilter, setTypeFilter}){
    return(
        <div className="courses-search">
          <label htmlFor="search" className="courses-search-label" >Search</label>
          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)} />

            <select
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>

             <label className="courses-special-filter">
              <input
                type="checkbox"
                checked={specialOnly}
                onChange={(event) => setSpecialOnly(event.target.checked)} />
              Special Courses Only
            </label>
            <button type="button" className="courses-reset" onClick={()=>{
                  setSearch("")
                  setSpecialOnly(false)
                  setTypeFilter("all")
            }} disabled={search == "" && specialOnly == false && typeFilter == "all"}>Reset All</button>
          </div>
        </div>
    )
}

export default CoursesFilter;