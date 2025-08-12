import {Component} from 'react'
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

class ProjectTimelineCard extends Component {
  render() {
    const {details} = this.props
    return (
      <div className="project">
        <img className="project-image" alt="project" src={details.imageUrl} />
        <div className="title-duration-container">
          <h1 className="project-title">{details.projectTitle}</h1>
          <div className="duration-container">
            <AiFillCalendar className="icon" />
            <p className="duration">{details.duration}</p>
          </div>
        </div>
        <p className="decription">{details.description}</p>

        <a href={details.projectUrl} target="_blank" rel="noopener noreferrer">
          Visit
        </a>
      </div>
    )
  }
}
export default ProjectTimelineCard
