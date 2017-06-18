import React from 'react'
import {TimelineMax} from 'gsap'

import Body from './Body'

class Chef extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
  }

  render() {
    return (
      <g className="chef">
        <Body timeline={this.timeline} />
      </g>
    )
  }
}

export default Chef
