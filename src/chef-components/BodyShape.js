import React from 'react'

class BodyShape extends React.Component {

  componentDidMount() {
    this.props.timeline.fromTo('.body-shape', 0.25, {
      alpha: 0,
    }, {
      alpha: 1,
    })
  }

  render() {
    return (
      <g className="body-shape">
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          d="M1465.196716 532.917847c95.846099-.287535 142.162654 43.80428 142.430847 142.430847v142.430847h-284.861694V675.348694c-.498955-97.812324 46.584748-142.143312 142.430847-142.430847z"
        />
      </g>
    )
  }
}

BodyShape.defaultProps = {
  timeline: undefined,
}

export default BodyShape
