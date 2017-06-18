import React from 'react'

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
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          d="M1343.050868 451.424163c.787482-41.993248 51.63338-74.220196 116.350494-74.220196 64.717113 0 114.775528 28.289537 114.775528 71.464009 0 43.174472-30.036081 78.266646-32.331364 77.168903-2.295283-1.097743-40.635822-13.973458-82.050423-13.579717-41.414601.393741-74.242766 14.056938-78.113012 14.76094-3.870246.704002-39.418705-33.600691-38.631223-75.593939z"
        />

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
