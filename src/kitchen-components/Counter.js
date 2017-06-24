import React from 'react'

class Counter extends React.Component {

  componentDidMount() {
    this.props.timeline.staggerFrom('.counter polygon, .counter rect', 1, {
      alpha: 0,
    }, 0.15, 'enter-kitchen')
  }

  render() {
    return (
      <g className="counter" transform="translate(0 300)" stroke="#979797" fill="#F6A623">
        <polygon points="470 0 1920 0 1920 200 670 200"></polygon>
        <polygon points="0 300 470 0 670 200 0 675"></polygon>
        <rect x="670" y="200" width="1250" height="200"></rect>
        <polygon points="0 675 670 200 670 400 175 780 0 780"></polygon>
        <polygon points="850 580 1920 580 1920 780 650 780"></polygon>
      </g>
    )
  }
}

Counter.defaultProps = {
  timeline: undefined,
}

export default Counter
