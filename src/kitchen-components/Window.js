import React from 'react'
import {Back, Power2} from 'gsap'

class Window extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.window', 0.25, {
        alpha: 0,
        y: -50,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.25')
      .from('.window .glass', 3, {
        fill: '#070063',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=0.5')
  }

  render() {
    return (
      <g className="window">
        <rect
          className="frame"
          height="350"
          width="495.808846"
          y="0"
          x="1158.923277"
          stroke="#555"
          strokeWidth="10"
          fill="#482816"
        />
        <rect
          className="glass"
          height="315"
          width="187.927547"
          y="0"
          x="1194.909403"
          stroke="#555"
          strokeWidth="10"
          fill="#84D3DB"
        />
        <rect
          className="glass"
          height="315"
          width="187.927547"
          y="0"
          x="1432.817682"
          stroke="#555"
          strokeWidth="10"
          fill="#84D3DB"
        />
      </g>
    )
  }
}

Window.defaultProps = {
  timeline: undefined,
}

export default Window
