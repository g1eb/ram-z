import React from 'react'
import {TimelineMax} from 'gsap'

class Chef extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
  }

  render() {
    return (
      <g className="chef">
      </g>
    )
  }
}

export default Chef
