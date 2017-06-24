import React from 'react'
import {Back, Power2} from 'gsap'

class Window extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.window', 0.5, {
        alpha: 0,
        y: -50,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.25')
      .from('.window .glass', 3, {
        fill: '#070063',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=0.5')
      .from('.window .highlight', 1, {
        opacity: 0,
        ease: Power2.easeIn,
      }, 'enter-kitchen+=2.5')
  }

  render() {
    return (
      <g className="window" transform="translate(1170 0)">
        <rect className="frame" fill="#8B572A" x="0" y="0" width="250" height="250"></rect>
        <rect className="frame" fill="#8B572A" x="250" y="0" width="250" height="250"></rect>
        <rect className="glass" fill="#AFEBFF" x="25" y="0" width="200" height="225"></rect>
        <rect className="glass" fill="#AFEBFF" x="275" y="0" width="200" height="225"></rect>
        <rect className="highlight" fill="#FFFFFF" opacity="0.5" x="180" y="25" width="25" height="100"></rect>
        <rect className="highlight" fill="#FFFFFF" opacity="0.5" x="430" y="25" width="25" height="100"></rect>
      </g>
    )
  }
}

Window.defaultProps = {
  timeline: undefined,
}

export default Window
