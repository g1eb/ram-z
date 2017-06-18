import React from 'react'

import HeadShape from './HeadShape'
import LeftEye from './LeftEye'
import RightEye from './RightEye'
import Mouth from './Mouth'
import Hat from './Hat'

class Head extends React.Component {

  componentDidMount() {
    this.props.timeline.fromTo('.head', 0.25, {
      alpha: 0,
    }, {
      alpha: 1,
    })
  }

  render() {
    return (
      <g className="head">
        <HeadShape timeline={this.props.timeline} />
        <LeftEye timeline={this.props.timeline} />
        <RightEye timeline={this.props.timeline} />
        <Mouth timeline={this.props.timeline} />
        <Hat timeline={this.props.timeline} />
      </g>
    )
  }
}

Head.defaultProps = {
  timeline: undefined,
}

export default Head
