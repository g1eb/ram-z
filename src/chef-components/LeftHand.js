import React from 'react'
import {TweenMax, Back} from 'gsap'

class LeftHand extends React.Component {

  componentDidMount() {
    TweenMax.set('.left-hand', {
      rotation: -50,
      transformOrigin: '100% 0%',
    })
    TweenMax.set('.left-hand .left-arm-2', {
      y: 10,
      rotation: -60,
      transformOrigin: '100% 50%',
    })
    TweenMax.set('.left-hand .left-claw', {
      x: 50,
      y: 95,
    })
    this.props.timeline
      .from('.left-hand', 0.5, {
        alpha: 0,
        x: 1750,
        ease: Back.easeOut,
      }, 'enter-chef+=0.65')
      .to('.left-hand', 0.5, {
        rotation: 0,
        transformOrigin: '100% 0%',
        ease: Back.easeOut,
      }, 'enter-chef+=0.85')
  }

  render() {
    return (
      <g className="left-hand" transform="translate(1035 621)">
        <g className="left-arm-1" transform="translate(121.000000, 8.000000)">
          <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
          <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
        </g>
        <g className="left-arm-2" transform="translate(21.000000, 8.000000)">
          <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
          <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
        </g>
        <g className="left-arm-bolt" transform="translate(103.000000, 0.000000)">
          <circle fill="#BBBBBB" cx="18" cy="18" r="18"></circle>
          <circle fill="#AAAAAA" cx="18.72" cy="18.72" r="17.28"></circle>
          <circle fill="#CCCCCC" cx="18" cy="18" r="10.8"></circle>
          <rect fill="#AAAAAA" transform="translate(18.000000, 18.000000) rotate(45.000000) translate(-18.000000, -18.000000) " x="15.84" y="7.2" width="4.32" height="21.6"></rect>
        </g>
        <g className="left-claw" transform="translate(0.000000, 8.000000)">
          <path d="M21,35 C35,34.3041526 42,29.9291526 42,21.875 C42,9.7937711 32.5979797,0 21,0 C9.40202025,0 0,9.7937711 0,21.875 C0,29.9291526 7,34.3041526 21,35 Z" fill="#BBBBBB"></path>
          <path d="M21.84,34.8043055 C35.28,34.1457494 42,30.0052112 42,22.3826909 C42,10.9489104 32.9740606,1.68 21.84,1.68 C10.7059394,1.68 1.68,10.9489104 1.68,22.3826909 C1.68,30.0052112 8.4,34.1457494 21.84,34.8043055 Z" fill="#AAAAAA" opacity="0.5"></path>
          <ellipse fill="#888888" cx="21.84" cy="26.25" rx="18.48" ry="7"></ellipse>
          <path d="M9.24,26.25 C11.5595959,26.25 13.44,28.1304041 13.44,30.45 L13.44,37.8 C13.44,40.1195959 11.5595959,42 9.24,42 C6.92040405,42 5.04,40.1195959 5.04,37.8 L5.04,30.45 C5.04,28.1304041 6.92040405,26.25 9.24,26.25 Z" fill="#999999"></path>
          <path d="M32.76,26.25 C35.0795959,26.25 36.96,28.1304041 36.96,30.45 L36.96,37.8 C36.96,40.1195959 35.0795959,42 32.76,42 C30.4404041,42 28.56,40.1195959 28.56,37.8 L28.56,30.45 C28.56,28.1304041 30.4404041,26.25 32.76,26.25 Z" fill="#999999"></path>
          <path d="M21,21 C23.3195959,21 25.2,22.8804041 25.2,25.2 L25.2,32.55 C25.2,34.8695959 23.3195959,36.75 21,36.75 C18.6804041,36.75 16.8,34.8695959 16.8,32.55 L16.8,25.2 C16.8,22.8804041 18.6804041,21 21,21 Z" fill="#999999"></path>
        </g>
      </g>
    )
  }
}

LeftHand.defaultProps = {
  timeline: undefined,
}

export default LeftHand
