import React from 'react'
import {TweenMax, Back} from 'gsap'

class RightHand extends React.Component {

  componentDidMount() {
    TweenMax.set('.right-hand', {
      rotation: 50,
      transformOrigin: '0% 0%',
    })
    this.props.timeline
      .from('.right-hand', 0.5, {
        alpha: 0,
        x: 1920,
        ease: Back.easeOut,
      }, 'enter-chef+=0.7')
      .to('.right-hand', 0.5, {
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
      <g className="right-claw" transform="translate(174.850399, 115.429973) rotate(-20.000000) translate(-174.850399, -115.429973) translate(157.350399, 97.929973)">
        <path d="M17.5,29.1666667 C29.1666667,28.5867938 35,24.9409605 35,18.2291667 C35,8.16147592 27.1649831,0 17.5,0 C7.83501688,0 0,8.16147592 0,18.2291667 C0,24.9409605 5.83333333,28.5867938 17.5,29.1666667 Z" fill="#BBBBBB"></path>
        <path d="M16.8,29.1220546 C28,28.5709027 33.6,25.1056458 33.6,18.7262842 C33.6,9.15724164 26.0783838,1.4 16.8,1.4 C7.5216162,1.4 0,9.15724164 0,18.7262842 C0,25.1056458 5.6,28.5709027 16.8,29.1220546 Z" fill="#AAAAAA" opacity="0.5"></path>
        <ellipse fill="#888888" cx="16.8" cy="21.875" rx="15.4" ry="5.83333333"></ellipse>
        <rect fill="#999999" x="2.8" y="21.875" width="7" height="13.125"></rect>
        <rect fill="#999999" x="22.4" y="21.875" width="7" height="13.125"></rect>
        <rect fill="#999999" x="12.6" y="17.5" width="7" height="13.125"></rect>
      </g>
      </g>
    )
  }
}

RightHand.defaultProps = {
  timeline: undefined,
}

export default RightHand
