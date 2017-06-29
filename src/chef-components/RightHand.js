import React from 'react'
import {Back} from 'gsap'

class RightHand extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.right-hand', 0.5, {
      alpha: 0,
      x: 850,
      rotation: 50,
      transformOrigin: '0% 100%',
      ease: Back.easeOut,
    }, 'enter-chef+=1.15')
  }

  render() {
    return (
      <g className="right-hand" transform="translate(1489 636)">
        <g className="right-armpit" transform="translate(16.500000, 15.500000) scale(-1, 1) translate(-16.500000, -15.500000) ">
          <ellipse fill="#B5B5B5" cx="22.5" cy="15.5" rx="10.5" ry="15.5"></ellipse>
          <rect fill="#B5B5B5" x="11" y="0" width="12" height="31"></rect>
          <ellipse fill="#B5B5B5" cx="10.5" cy="15.5" rx="10.5" ry="15.5"></ellipse>
          <ellipse fill="#999999" cx="11" cy="15.5" rx="10" ry="14.5"></ellipse>
        </g>
        <g className="right-arm-1" transform="translate(20.000000, 9.000000)">
          <polygon fill="#BBBBBB" points="0 0 100 0 100 10 0 10"></polygon>
          <polygon fill="#AAAAAA" points="0 1 100 1 100 10 0 10"></polygon>
        </g>
        <g className="right-arm-2" transform="translate(140.330127, 54.801270) rotate(150.000000) translate(-140.330127, -54.801270) translate(135.330127, 4.801270)">
          <rect fill="#BBBBBB" x="0" y="0" width="10" height="100"></rect>
          <rect fill="#AAAAAA" x="1" y="0" width="9" height="100"></rect>
        </g>
        <g className="right-arm-bolt" transform="translate(106.000000, 3.000000)">
          <circle fill="#BBBBBB" cx="12.5" cy="12.5" r="12.5"></circle>
          <circle fill="#AAAAAA" cx="12" cy="13" r="12"></circle>
          <circle fill="#CCCCCC" cx="11.5" cy="12.5" r="7.5"></circle>
          <rect fill="#AAAAAA" transform="translate(11.500000, 12.500000) rotate(-45.000000) translate(-11.500000, -12.500000) " x="10" y="5" width="3" height="15"></rect>
        </g>
        <g className="right-claw" transform="translate(169.328990, 105.030154) rotate(-20.000000) translate(-169.328990, -105.030154) translate(156.828990, 93.030154)">
          <path d="M12.5,20 C20.8333333,19.6023729 25,17.1023729 25,12.5 C25,5.59644063 19.4035594,0 12.5,0 C5.59644063,0 0,5.59644063 0,12.5 C0,17.1023729 4.16666667,19.6023729 12.5,20 Z" fill="#BBBBBB"></path>
          <path d="M12,19.9694089 C20,19.5914761 24,17.2153 24,12.8408806 C24,6.27925141 18.627417,0.96 12,0.96 C5.372583,0.96 0,6.27925141 0,12.8408806 C0,17.2153 4,19.5914761 12,19.9694089 Z" fill="#AAAAAA" opacity="0.5"></path>
          <ellipse fill="#888888" cx="12" cy="15" rx="11" ry="4"></ellipse>
          <rect fill="#999999" x="2" y="15" width="5" height="9"></rect>
          <rect fill="#999999" x="16" y="15" width="5" height="9"></rect>
          <rect fill="#999999" x="9" y="12" width="5" height="9"></rect>
        </g>
      </g>
    )
  }
}

RightHand.defaultProps = {
  timeline: undefined,
}

export default RightHand
