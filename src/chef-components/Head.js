import React from 'react'
import {TimelineMax, Elastic} from 'gsap'

import HeadShape from './HeadShape'
import LeftEye from './LeftEye'
import RightEye from './RightEye'
import Mouth from './Mouth'
import Hat from './Hat'

class Head extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-chef-head')
  }

  componentDidMount() {
    this.props.timeline.from('.head', 0.5, {
      alpha: 0,
      x: 250,
      rotation: 15,
      transformOrigin: '50% 50%',
      ease: Elastic.easeOut.config(1.5, 1),
    }, 'enter-chef+=0.15')
  }

  render() {
    return (
      <g className="head">
        <HeadShape timeline={this.timeline} />
        <LeftEye timeline={this.timeline} />
        <RightEye timeline={this.timeline} />
        <Mouth timeline={this.timeline} />
        <Hat timeline={this.timeline} />
      </g>
    )
  }
}

Head.defaultProps = {
  timeline: undefined,
}

export default Head
