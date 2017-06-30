import React from 'react'
import {TweenMax, Back} from 'gsap'

class LeftHand extends React.Component {

  componentDidMount() {
    TweenMax.set('.left-hand .arm', {
      rotation: -50,
      transformOrigin: '100% 0%',
    })
    this.props.timeline
      .from('.left-hand', 0.5, {
        alpha: 0,
        x: 1750,
        ease: Back.easeOut,
      }, 'enter-chef+=0.65')
      .to('.left-hand .arm', 0.5, {
        rotation: 0,
        transformOrigin: '100% 0%',
        ease: Back.easeOut,
      }, 'enter-chef+=0.85')
  }

  render() {
    return (
      <g className="left-hand" transform="translate(1095.000000, 617.000000)">
        <g className="left-armpit" transform="translate(164.251680, 26.911973) rotate(25.000000) translate(-164.251680, -26.911973) translate(147.751680, 4.911973)">
          <ellipse fill="#BBBBBB" cx="22.5" cy="22" rx="10.5" ry="22"></ellipse>
          <rect fill="#BBBBBB" x="11" y="0" width="12" height="44"></rect>
          <ellipse fill="#BBBBBB" cx="10.5" cy="22" rx="10.5" ry="22"></ellipse>
          <ellipse fill="#AAAAAA" cx="11" cy="21.5" rx="10" ry="20.5"></ellipse>
        </g>
        <g className="arm">
          <g className="left-arm-1" transform="translate(61.000000, 12.000000)">
            <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
            <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
          </g>
          <g className="left-arm-2" transform="translate(52.193991, 61.541572) rotate(25.000000) translate(-52.193991, -61.541572) translate(42.193991, 11.541572)">
            <rect fill="#BBBBBB" x="0" y="0" width="20" height="100"></rect>
            <rect fill="#AAAAAA" x="2" y="0" width="18" height="100"></rect>
          </g>
          <g className="left-arm-bolt" transform="translate(52.000000, 7.000000)">
            <circle fill="#BBBBBB" cx="17.5" cy="17.5" r="17.5"></circle>
            <circle fill="#AAAAAA" cx="18.2" cy="18.2" r="16.8"></circle>
            <circle fill="#CCCCCC" cx="17.5" cy="17.5" r="10.5"></circle>
            <rect fill="#AAAAAA" transform="translate(17.500000, 17.500000) rotate(45.000000) translate(-17.500000, -17.500000) " x="15.4" y="7" width="4.2" height="21"></rect>
          </g>
          <g className="left-claw" transform="translate(26.915968, 117.915968) rotate(20.000000) translate(-26.915968, -117.915968) translate(5.915968, 96.915968)">
            <path d="M21,35 C35,34.3041526 42,29.9291526 42,21.875 C42,9.7937711 32.5979797,0 21,0 C9.40202025,0 0,9.7937711 0,21.875 C0,29.9291526 7,34.3041526 21,35 Z" fill="#BBBBBB"></path>
            <path d="M21.84,34.8043055 C35.28,34.1457494 42,30.0052112 42,22.3826909 C42,10.9489104 32.9740606,1.68 21.84,1.68 C10.7059394,1.68 1.68,10.9489104 1.68,22.3826909 C1.68,30.0052112 8.4,34.1457494 21.84,34.8043055 Z" fill="#AAAAAA" opacity="0.5"></path>
            <ellipse fill="#888888" cx="21.84" cy="26.25" rx="18.48" ry="7"></ellipse>
            <path d="M9.24,26.25 C11.5595959,26.25 13.44,28.1304041 13.44,30.45 L13.44,37.8 C13.44,40.1195959 11.5595959,42 9.24,42 C6.92040405,42 5.04,40.1195959 5.04,37.8 L5.04,30.45 C5.04,28.1304041 6.92040405,26.25 9.24,26.25 Z" fill="#999999"></path>
            <path d="M32.76,26.25 C35.0795959,26.25 36.96,28.1304041 36.96,30.45 L36.96,37.8 C36.96,40.1195959 35.0795959,42 32.76,42 C30.4404041,42 28.56,40.1195959 28.56,37.8 L28.56,30.45 C28.56,28.1304041 30.4404041,26.25 32.76,26.25 Z" fill="#999999"></path>
            <path d="M21,21 C23.3195959,21 25.2,22.8804041 25.2,25.2 L25.2,32.55 C25.2,34.8695959 23.3195959,36.75 21,36.75 C18.6804041,36.75 16.8,34.8695959 16.8,32.55 L16.8,25.2 C16.8,22.8804041 18.6804041,21 21,21 Z" fill="#999999"></path>
          </g>
        </g>
      </g>
    )
  }
}

LeftHand.defaultProps = {
  timeline: undefined,
}

export default LeftHand
