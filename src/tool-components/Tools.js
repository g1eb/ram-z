import React from 'react'
import {TimelineMax} from 'gsap'

class Tools extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
  }

  render() {
    return (
      <g className="tools">
      </g>
    )
  }
}

export default Tools
