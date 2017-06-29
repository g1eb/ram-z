import React from 'react'
import {TweenMax, Bounce} from 'gsap'

class Plate extends React.Component {

  componentDidMount() {
    TweenMax.from('.plate', 1, {
      alpha: 0,
      y: 800,
      delay: 1,
      ease: Bounce.easeOut,
    })
  }

  render() {
    return (
      <g className="plate" transform="translate(1263 930)">
        <ellipse fill="#CCCCCC" cx="125" cy="52" rx="125" ry="50"></ellipse>
        <ellipse fill="#FFFFFF" cx="125" cy="50" rx="125" ry="50"></ellipse>
        <ellipse fill="#F5F5F5" cx="124.75" cy="50" rx="112.75" ry="40"></ellipse>
      </g>
    )
  }
}

export default Plate
