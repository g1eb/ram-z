import React from 'react'
import {TimelineMax, Back} from 'gsap'

import BodyShape from './BodyShape'
import Apron from './Apron'

class Body extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-chef-body')
  }

  componentDidMount() {
    this.props.timeline.from('.body', 0.25, {
      alpha: 0,
      x: 250,
      ease: Back.easeOut,
    }, 'enter-chef')
  }

  render() {
    return (
      <g className="body">
        <BodyShape timeline={this.timeline} />
        <Apron timeline={this.timeline} />
      </g>
    )
  }
}

Body.defaultProps = {
  timeline: undefined,
}

export default Body
