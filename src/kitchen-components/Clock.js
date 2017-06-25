import React from 'react'
import {Back, Power2} from 'gsap'

class Clock extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.clock', 0.25, {
        alpha: 0,
        y: -50,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.5')
      .from('#clock-hours', 2, {
        rotation: -360,
        transformOrigin: '0% 100%',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=1')
      .from('#clock-minutes', 2, {
        rotation: -720,
        transformOrigin: '0% 100%',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=1')
  }

  render() {
    return (
      <g className="clock">
        <ellipse
          ry="90"
          rx="90"
          cy="135"
          cx="865"
          stroke="#555"
          strokeWidth="5"
          fill="#eaeaea"
        />
        <line
          id="clock-hours"
          y2="85"
          x2="860"
          y1="150"
          x1="860"
          stroke="#555"
          strokeWidth="10"
        />
        <line
          id="clock-minutes"
          y2="85"
          x2="900"
          y1="150"
          x1="860"
          stroke="#555"
          strokeWidth="8"
        />
      </g>
    )
  }
}

Clock.defaultProps = {
  timeline: undefined,
}

export default Clock
