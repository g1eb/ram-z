import React from 'react'
import {Back} from 'gsap'

class LeftHand extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.left-hand', 0.5, {
      alpha: 0,
      x: 1750,
      rotation: -50,
      transformOrigin: '100% 0%',
      ease: Back.easeOut,
    }, 'enter-chef+=0.75')
  }

  render() {
    return (
      <g className="left-hand" transform="translate(1100 636)">
        <g className="left-armpit" transform="translate(142.000000, 0.000000)">
          <ellipse fill="#BBBBBB" cx="22.5" cy="15.5" rx="10.5" ry="15.5"></ellipse>
          <rect fill="#BBBBBB" x="11" y="0" width="12" height="31"></rect>
          <ellipse fill="#BBBBBB" cx="10.5" cy="15.5" rx="10.5" ry="15.5"></ellipse>
          <ellipse fill="#AAAAAA" cx="11" cy="15.5" rx="10" ry="14.5"></ellipse>
        </g>
        <g className="left-arm-1" transform="translate(55.000000, 9.000000)">
          <polygon fill="#BBBBBB" points="0 0 100 0 100 10 0 10"></polygon>
          <polygon fill="#AAAAAA" points="0 1 100 1 100 10 0 10"></polygon>
        </g>
        <g className="left-arm-2" transform="translate(39.115606, 56.639790) rotate(25.000000) translate(-39.115606, -56.639790) translate(33.615606, 6.639790)">
          <rect fill="#BBBBBB" x="0" y="0" width="10" height="100"></rect>
          <rect fill="#AAAAAA" x="1" y="0" width="10" height="100"></rect>
        </g>
        <g className="left-arm-bolt" transform="translate(46.000000, 3.000000)">
          <circle fill="#BBBBBB" cx="12.5" cy="12.5" r="12.5"></circle>
          <circle fill="#AAAAAA" cx="13" cy="13" r="12"></circle>
          <circle fill="#CCCCCC" cx="12.5" cy="12.5" r="7.5"></circle>
          <rect fill="#AAAAAA" transform="translate(12.500000, 12.500000) rotate(45.000000) translate(-12.500000, -12.500000) " x="11" y="5" width="3" height="15"></rect>
        </g>
        <g className="left-claw" transform="translate(16.500000, 104.500000) rotate(20.000000) translate(-16.500000, -104.500000) translate(4.000000, 92.000000)">
           <path d="M12.5,20 C20.8333333,19.6023729 25,17.1023729 25,12.5 C25,5.59644063 19.4035594,0 12.5,0 C5.59644063,0 0,5.59644063 0,12.5 C0,17.1023729 4.16666667,19.6023729 12.5,20 Z" fill="#BBBBBB"></path>
           <path d="M13,19.8881746 C21,19.5118568 25,17.145835 25,12.7901091 C25,6.25652026 19.627417,0.96 13,0.96 C6.372583,0.96 1,6.25652026 1,12.7901091 C1,17.145835 5,19.5118568 13,19.8881746 Z" fill="#AAAAAA" opacity="0.5"></path>
          <ellipse fill="#888888" cx="13" cy="15" rx="11" ry="4"></ellipse>
          <rect fill="#999999" x="3" y="15" width="5" height="9"></rect>
          <rect fill="#999999" x="17" y="15" width="5" height="9"></rect>
          <rect fill="#999999" x="10" y="12" width="5" height="9"></rect>
        </g>
      </g>
    )
  }
}

LeftHand.defaultProps = {
  timeline: undefined,
}

export default LeftHand
