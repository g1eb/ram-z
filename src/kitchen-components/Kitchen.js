import React from 'react'
import {TimelineMax} from 'gsap'

import Wall from './Wall'
import Window from './Window'
import Clock from './Clock'
import Counter from './Counter'
import Plate from './Plate'
import Knife from './Knife'
import Spoon from './Spoon'
import Apple from './Apple'

class Kitchen extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-kitchen')
  }

  render() {
    return (
      <g className="kitchen">
        <Wall timeline={this.timeline} />
        <Window timeline={this.timeline} />
        <Clock timeline={this.timeline} />
        <Counter timeline={this.timeline} />
        <Plate timeline={this.timeline} />
        <Knife timeline={this.timeline} />
        <Spoon timeline={this.timeline} />
        <Apple timeline={this.timeline} />
      </g>
    )
  }
}

export default Kitchen
