import React from 'react'
import {TimelineMax} from 'gsap'

import Plate from './Plate'
import Knife from './Knife'
import Fork from './Fork'

class Tools extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-tools')
  }

  render() {
    return (
      <g className="tools">
        <Plate timeline={this.timeline} />
        <Knife timeline={this.timeline} />
        <Fork timeline={this.timeline} />
      </g>
    )
  }
}

export default Tools
