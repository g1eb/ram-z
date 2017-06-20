import React from 'react'

class Wall extends React.Component {

  componentDidMount() {
    this.props.timeline.staggerFrom([
      '#wall-1',
      '#wall-2',
    ], 0.25, {
      alpha: 0,
    }, 0.15, 'enter-kitchen-=0.15')
  }

  render() {
    return (
      <g className="wall">
        <rect
          id="wall-1"
          height="409.667458"
          width="1470.025918"
          y="0"
          x="446.67414"
          stroke="#555"
          strokeWidth="10"
          fill="#FFFA8D"
        />
        <path
          id="wall-2"
          d="m0,0l441,0l0,409.66745c-211.44936,153.94065 -192.98738,139.94604 -436.42441,315.87821l0,-520.71194l0,-204.83372z"
          stroke="#555"
          strokeWidth="10"
          fill="#FFFA8D"
        />
      </g>
    )
  }
}

Wall.defaultProps = {
  timeline: undefined,
}

export default Wall
