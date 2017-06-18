import React from 'react'
import {TimelineMax} from 'gsap'

import Head from './Head'
import Body from './Body'

class Chef extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
  }

  render() {
    return (
      <g className="chef">
        <Head timeline={this.timeline} />
        <Body timeline={this.timeline} />
      </g>
    )
  }
}

export default Chef
