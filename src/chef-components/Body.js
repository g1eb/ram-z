import React from 'react'

import Apron from './Apron'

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
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          d="M1465.196716 532.917847c95.846099-.287535 142.162654 43.80428 142.430847 142.430847v142.430847h-284.861694V675.348694c-.498955-97.812324 46.584748-142.143312 142.430847-142.430847z"
        />

        <Apron timeline={this.props.timeline} />
      </g>
    )
  }
}

Body.defaultProps = {
  timeline: undefined,
}

export default Body
