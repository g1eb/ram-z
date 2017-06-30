import React from 'react'
import {TweenMax, Back} from 'gsap'

class RightHand extends React.Component {

  componentDidMount() {
    TweenMax.set('.right-hand .arm', {
      rotation: 50,
      transformOrigin: '0% 0%',
    })
    this.props.timeline
      .from('.right-hand', 0.5, {
        alpha: 0,
        x: 1920,
        ease: Back.easeOut,
      }, 'enter-chef+=0.7')
      .to('.right-hand .arm', 0.5, {
        rotation: 0,
        transformOrigin: '0% 0%',
        ease: Back.easeOut,
      }, 'enter-chef+=1.25')
  }

  render() {
    return (
      <g className="right-hand" transform="translate(1480 617)">
        <g className="right-armpit" transform="translate(24.751680, 26.911973) scale(-1, 1) rotate(25.000000) translate(-24.751680, -26.911973) translate(8.251680, 4.911973)">
          <ellipse fill="#B5B5B5" cx="22.5" cy="22" rx="10.5" ry="22"></ellipse>
          <rect fill="#B5B5B5" x="11" y="0" width="12" height="44"></rect>
          <ellipse fill="#B5B5B5" cx="10.5" cy="22" rx="10.5" ry="22"></ellipse>
          <ellipse fill="#AAAAAA" cx="11" cy="22" rx="10" ry="20.5806452"></ellipse>
        </g>
        <g className="arm">
          <g className="right-arm-1" transform="translate(29.000000, 12.000000)">
            <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
            <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
          </g>
          <g className="right-arm-2" transform="translate(150.193991, 61.541572) scale(-1, 1) rotate(25.000000) translate(-150.193991, -61.541572) translate(140.193991, 11.541572)">
            <rect fill="#BBBBBB" x="0" y="0" width="20" height="100"></rect>
            <rect fill="#AAAAAA" x="2" y="0" width="18" height="100"></rect>
          </g>
          <g className="right-arm-bolt" transform="translate(115.000000, 7.000000)">
            <circle fill="#BBBBBB" cx="17.5" cy="17.5" r="17.5"></circle>
            <circle fill="#AAAAAA" cx="16.8" cy="18.2" r="16.8"></circle>
            <circle fill="#CCCCCC" cx="16.1" cy="17.5" r="10.5"></circle>
            <rect fill="#AAAAAA" transform="translate(16.100000, 17.500000) rotate(-45.000000) translate(-16.100000, -17.500000) " x="14" y="7" width="4.2" height="21"></rect>
          </g>
          <g className="right-claw" transform="translate(176.915968, 118.915968) rotate(-20.000000) translate(-176.915968, -118.915968) translate(155.915968, 97.915968)">
            <path d="M21,35 C35,34.3041526 42,29.9291526 42,21.875 C42,9.7937711 32.5979797,0 21,0 C9.40202025,0 0,9.7937711 0,21.875 C0,29.9291526 7,34.3041526 21,35 Z" fill="#BBBBBB"></path>
            <path d="M20.16,34.9464656 C33.6,34.2850832 40.32,30.126775 40.32,22.471541 C40.32,10.98869 31.2940606,1.68 20.16,1.68 C9.02593944,1.68 0,10.98869 0,22.471541 C0,30.126775 6.72,34.2850832 20.16,34.9464656 Z" fill="#AAAAAA" opacity="0.5"></path>
            <ellipse fill="#888888" cx="20.16" cy="26.25" rx="18.48" ry="7"></ellipse>
            <path d="M7.56,26.25 C9.87959595,26.25 11.76,28.1304041 11.76,30.45 L11.76,37.8 C11.76,40.1195959 9.87959595,42 7.56,42 C5.24040405,42 3.36,40.1195959 3.36,37.8 L3.36,30.45 C3.36,28.1304041 5.24040405,26.25 7.56,26.25 Z" fill="#999999"></path>
            <path d="M31.08,26.25 C33.3995959,26.25 35.28,28.1304041 35.28,30.45 L35.28,37.8 C35.28,40.1195959 33.3995959,42 31.08,42 C28.7604041,42 26.88,40.1195959 26.88,37.8 L26.88,30.45 C26.88,28.1304041 28.7604041,26.25 31.08,26.25 Z" fill="#999999"></path>
            <path d="M19.32,21 C21.6395959,21 23.52,22.8804041 23.52,25.2 L23.52,32.55 C23.52,34.8695959 21.6395959,36.75 19.32,36.75 C17.0004041,36.75 15.12,34.8695959 15.12,32.55 L15.12,25.2 C15.12,22.8804041 17.0004041,21 19.32,21 Z" fill="#999999"></path>
          </g>
        </g>
      </g>
    )
  }
}

RightHand.defaultProps = {
  timeline: undefined,
}

export default RightHand
