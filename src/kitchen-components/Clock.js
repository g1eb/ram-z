import React from 'react'
import {Back, Power2} from 'gsap'

class Clock extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.clock', 0.1, {
        alpha: 0,
        y: -50,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.25')
      .from('#clock-hours', 0.5, {
        rotation: -180,
        transformOrigin: '0% 100%',
        ease: Power2.easeOut,
      }, 'enter-kitchen+=0.25')
      .from('#clock-minutes', 0.3, {
        rotation: -720,
        transformOrigin: '100% 0%',
        ease: Power2.easeOut,
      }, 'enter-kitchen+=0.25')
  }

  render() {
    return (
      <g className="clock">
        <ellipse
          ry="75"
          rx="75"
          cy="123.80149"
          cx="672.110969"
          stroke="#555"
          strokeWidth="10"
          fill="#FFDCEC"
        />
        <line
          id="clock-hours"
          y2="88.174202"
          x2="667.112889"
          y1="144.152611"
          x1="667.112889"
          stroke="#555"
          strokeWidth="10"
        />
        <line
          id="clock-minutes"
          transform="rotate(-131.9232940673828 694.3749389648439,118.32678222656246)"
          y2="84.790083"
          x2="694.374932"
          y1="151.86348"
          x1="694.374932"
          stroke="#555"
          strokeWidth="10"
        />
      </g>
    )
  }
}

Clock.defaultProps = {
  timeline: undefined,
}

export default Clock
