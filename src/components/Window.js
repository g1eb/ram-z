import React from 'react'
import {TweenMax} from 'gsap'

class Window extends React.Component {

  componentDidMount() {
    TweenMax.fromTo('.window', 0.5, {
      alpha: 0,
    }, {
      alpha: 1,
      delay: .5,
    })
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

export default Window
