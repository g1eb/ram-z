import React from 'react'
import {TimelineMax} from 'gsap'

import Apple from './Apple'

class Food extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-food')
  }

  render() {
    return (
      <g className="food">
        <Apple timeline={this.timeline} />
      </g>
    )
  }
}

export default Food
