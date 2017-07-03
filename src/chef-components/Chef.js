import React from 'react'
import {TimelineMax} from 'gsap'

import Head from './Head'
import Body from './Body'
import LeftHand from './LeftHand'
import RightHand from './RightHand'

import Blink from '../animations/Blink'
import Hover from '../animations/Hover'

class Chef extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax({
      delay: 2,
      onComplete: this.startAmbientAnimations,
    })
    this.timeline.add('enter-chef')
  }

  startAmbientAnimations() {
    let tl = new TimelineMax({
      paused: true,
      repeat: -1,
    })
    tl.add(new Hover().timeline.play())
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.play()
  }

  render() {
    return (
      <g className="chef">
        <Body timeline={this.timeline} />
        <Head timeline={this.timeline} />
        {this.props.children}
        <LeftHand timeline={this.timeline} />
        <RightHand timeline={this.timeline} />
      </g>
    )
  }
}

export default Chef
