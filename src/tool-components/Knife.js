import React from 'react'
import {Back} from 'gsap'

class Knife extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.knife', 0.25, {
      alpha: 0,
      y: -150,
      ease: Back.easeOut,
    }, 'enter-tools')
  }

  render() {
    return (
      <g className="knife">
        <path
          d="m1245.126323,879.87743l10.73563,0l0,74.971092c22.105949,0.965786 23.690903,29.209478 0.250256,74.971092l-10.985886,0l0,-149.942184z"
          strokeWidth="5"
          stroke="#555"
          fill="#ffffff"
        />
      </g>
    )
  }
}

Knife.defaultProps = {
  timeline: undefined,
}

export default Knife
