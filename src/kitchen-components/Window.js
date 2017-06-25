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
      .from('.window .pane', 3, {
        fill: '#312CCF',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=0.5')
      .from('.window .highlight', 1, {
        opacity: 0,
        ease: Power2.easeIn,
      }, 'enter-kitchen+=2.5')
  }

  render() {
    return (
      <g className="window" transform="translate(1125 0)">
        <linearGradient x1="50%" y1="33.5280338%" x2="50%" y2="79.6565666%" id="windowSillGradient">
          <stop stopColor="#EAEAEA" offset="0%"></stop>
          <stop stopColor="#CCCCCC" offset="100%"></stop>
        </linearGradient>
        <rect className="frame" fill="#eaeaea" x="13" y="0" width="250" height="250"></rect>
        <rect className="frame" fill="#eaeaea" x="263" y="0" width="250" height="250"></rect>
        <rect fill="#DDDDDD" x="261" y="0" width="4" height="250"></rect>
        <rect fill="#DDDDDD" x="13" y="0" width="4" height="250"></rect>
        <rect fill="#DDDDDD" x="509" y="0" width="4" height="250"></rect>
        <rect fill="#DDDDDD" x="13" y="246" width="500" height="4"></rect>
        <path className="sill" d="M15.5,250.000819 L510.5,250.000819 L510.5,250.000819 C518.784271,250.000819 525.5,256.716547 525.5,265.000819 L525.5,279.999181 L0.5,279.999181 L0.5,265.000819 L0.5,265.000819 C0.5,256.716547 7.21572875,250.000819 15.5,250.000819 Z" fill="url(#windowSillGradient)"></path>
        <rect className="pane" fill="#AFEBFF" x="38" y="0" width="200" height="225"></rect>
        <rect className="pane" fill="#AFEBFF" x="288" y="0" width="200" height="225"></rect>
        <rect className="highlight" fill="#FFFFFF" opacity="0.5" x="193" y="25" width="25" height="100"></rect>
        <rect className="highlight" fill="#FFFFFF" opacity="0.5" x="443" y="25" width="25" height="100"></rect>
      </g>
    )
  }
}

Window.defaultProps = {
  timeline: undefined,
}

export default Window
