import React from 'react'

class Wall extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.wall', 0.5, {
      alpha: 0,
    }, 'enter-kitchen-=0.15')
  }

  render() {
    return (
      <g className="wall" stroke="#979797" fill="#F8E81C">
        <rect x="500" y="0" width="1420" height="300"></rect>
        <polygon points="0 0 500 0 500 300 0 600"></polygon>
      </g>
    )
  }
}

Wall.defaultProps = {
  timeline: undefined,
}

export default Wall
