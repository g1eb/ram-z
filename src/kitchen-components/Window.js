import React from 'react'
import {Back} from 'gsap'

class Window extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.window', 0.25, {
      alpha: 0,
      y: -50,
      ease: Back.easeOut,
    }, 'enter-kitchen+=0.25')
  }

  render() {
    return (
      <g className="window">
        <rect
          height="350"
          width="495.808846"
          y="0"
          x="1158.923277"
          stroke="#555"
          strokeWidth="10"
          fill="#482816"
        />
        <rect
          height="315"
          width="187.927547"
          y="0"
          x="1194.909403"
          stroke="#555"
          strokeWidth="10"
          fill="#84D3DB"
        />
        <rect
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
