import React from 'react'
import {TimelineMax} from 'gsap'

import Head from './Head'
import Body from './Body'
import LeftHand from './LeftHand'
import RightHand from './RightHand'

class Chef extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax({
      delay: 2,
      onComplete: this.props.onEnter,
    })
    this.timeline.add('enter-chef')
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

Chef.defaultProps = {
  onEnter: undefined,
}

export default Chef
