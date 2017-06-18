import React from 'react'

import BodyShape from './BodyShape'
import Apron from './Apron'
import LeftHand from './LeftHand'
import RightHand from './RightHand'

class Body extends React.Component {

  componentDidMount() {
    this.props.timeline.fromTo('.body', 0.25, {
      alpha: 0,
    }, {
      alpha: 1,
    })
  }

  render() {
    return (
      <g className="body">
        <BodyShape timeline={this.props.timeline} />
        <Apron timeline={this.props.timeline} />
        <LeftHand timeline={this.props.timeline} />
        <RightHand timeline={this.props.timeline} />
      </g>
    )
  }
}

Body.defaultProps = {
  timeline: undefined,
}

export default Body
