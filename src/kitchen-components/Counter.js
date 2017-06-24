import React from 'react'

class Counter extends React.Component {

  componentDidMount() {
    this.props.timeline.staggerFromTo([
      '#counter-1',
      '#counter-2',
      '#counter-3',
      '#counter-4',
      '#counter-5',
    ], 0.25, {
      alpha: 0,
    }, {
      alpha: 1,
    }, 0.15, 'enter-kitchen-=0.15')
  }

  render() {
    return (
      <g className="counter" transform="translate(0 300)" stroke="#979797" fill="#F6A623">
        <polygon points="500 0 1920 0 1920 200 650 200"></polygon>
        <polygon points="0 300 500 0 650 200 0 650"></polygon>
        <rect x="650" y="200" width="1270" height="200"></rect>
        <polygon points="0 650 650 200 650 400 150 780 0 780"></polygon>
        <polygon points="850 580 1920 580 1920 780 650 780"></polygon>
      </g>
    )
  }
}

Counter.defaultProps = {
  timeline: undefined,
}

export default Counter
