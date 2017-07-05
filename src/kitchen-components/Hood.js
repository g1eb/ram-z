import React from 'react'
import {Power2} from 'gsap'

class Hood extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.hood', 2, {
        alpha: 0,
        y: -500,
        ease: Power2.easeOut,
      }, 'enter-kitchen+=3')
      .staggerFrom('.hood .buttons circle', 0.5, {
        alpha: 0,
        ease: Power2.easeOut,
      }, 0.25, 'enter-kitchen+=4')
  }

  render() {
    return (
      <g className="hood" transform="translate(0 124)">
        <linearGradient x1="23.2568452%" y1="-366.095518%" x2="50%" y2="100%" id="hood-linearGradient-1">
          <stop stopColor="#AAAAAA" offset="0%"></stop>
          <stop stopColor="#DDDDDD" offset="100%"></stop>
        </linearGradient>
        <polygon fill="url(#hood-linearGradient-1)" points="0 -124 302.759554 -124 449.142676 -19.5834768 0 225.427845"></polygon>
        <polygon fill="#CCCCCC" points="0 224.427845 449.142676 -20.5834768 449.142676 20.4165232 0 265.427845"></polygon>
        <g className="buttons">
          <circle fill="#BBBBBB" cx="425" cy="13" r="5"></circle>
          <circle fill="#BBBBBB" cx="405" cy="24" r="5"></circle>
          <circle fill="#BBBBBB" cx="385" cy="35" r="5"></circle>
          <circle fill="#BBBBBB" cx="365" cy="46" r="5"></circle>
          <circle fill="#BBBBBB" cx="345" cy="57" r="5"></circle>
        </g>
      </g>
    )
  }
}

Hood.defaultProps = {
  timeline: undefined,
}

export default Hood
