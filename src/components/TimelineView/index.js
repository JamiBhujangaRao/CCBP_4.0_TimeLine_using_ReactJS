import {Component} from 'react'
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

class TimelineView extends Component {
  render() {
    const {timelineItemsList} = this.props
    return (
      <div className="app-container">
        <h1 className="title">
          MY JOURNEY OF
          <br />
          <span>CCBP 4.0</span>
        </h1>

        <div className="chrono-container">
          <Chrono
            items={timelineItemsList}
            mode="VERTICAL_ALTERNATING"
            theme={{
              primary: '#0967d2',
              secondary: 'white',
              cardBgColor: 'white',
              titleColorActive: '#0967d2',
            }}
          >
            {timelineItemsList.map(each =>
              each.categoryId === 'COURSE' ? (
                <CourseTimelineCard details={each} key={each.id} />
              ) : (
                <ProjectTimelineCard details={each} key={each.id} />
              ),
            )}
          </Chrono>
        </div>
      </div>
    )
  }
}

export default TimelineView
