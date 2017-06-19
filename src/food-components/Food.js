import React from 'react'
import {TimelineMax} from 'gsap'

class Food extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-food')
  }

  render() {
    return (
      <g className="food">
      </g>
    )
  }
}

export default Food
