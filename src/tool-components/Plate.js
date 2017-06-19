import React from 'react'
import {Back} from 'gsap'

class Plate extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.plate', 0.25, {
      alpha: 0,
      y: -150,
      ease: Back.easeOut,
    }, 'enter-tools+=0.1')
  }

  render() {
    return (
      <g className="plate">
        <ellipse
          ry="92.964159"
          rx="92.964159"
          id="svg_19"
          cy="952.840834"
          cx="1393.832713"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
        />
        <ellipse
          ry="78.455261"
          rx="77.078853"
          id="svg_25"
          cy="952.349287"
          cx="1393.675769"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
      />
      </g>
    )
  }
}

Plate.defaultProps = {
  timeline: undefined,
}

export default Plate
