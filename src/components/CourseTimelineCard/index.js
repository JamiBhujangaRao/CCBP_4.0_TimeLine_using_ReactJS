import {Component} from 'react'
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

class CourseTimelineCard extends Component {
  render() {
    const {details} = this.props
    return (
      <div className="course">
        <div className="title-duration-container">
          <h1 className="course-title">{details.courseTitle}</h1>
          <div className="duration-container">
            <AiFillClockCircle className="icon" />
            <p className="duration">{details.duration}</p>
          </div>
        </div>
        <p className="decription">{details.description}</p>

        <div className="tag-container">
          {details.tagsList.map(each => (
            <p className="tag-item">{each.name}</p>
          ))}
        </div>
      </div>
    )
  }
}
export default CourseTimelineCard
