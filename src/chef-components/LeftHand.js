import React from 'react'
import {TweenMax, Back} from 'gsap'

class LeftHand extends React.Component {

  componentDidMount() {
    TweenMax.set('.left-hand', {
      rotation: -50,
      transformOrigin: '100% 0%',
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
      <g className="left-hand" transform="translate(1100 617)">
        <g className="left-armpit" transform="translate(159.251680, 26.911973) rotate(25.000000) translate(-159.251680, -26.911973) translate(142.751680, 4.911973)">
          <ellipse fill="#BBBBBB" cx="22.5" cy="22" rx="10.5" ry="22"></ellipse>
          <rect fill="#BBBBBB" x="11" y="0" width="12" height="44"></rect>
          <ellipse fill="#BBBBBB" cx="10.5" cy="22" rx="10.5" ry="22"></ellipse>
          <ellipse fill="#AAAAAA" cx="11" cy="21.5" rx="10" ry="20.5"></ellipse>
        </g>
        <g className="left-arm-1" transform="translate(56.000000, 12.000000)">
          <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
          <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
        </g>
        <g className="left-arm-2" transform="translate(47.193991, 61.541572) rotate(25.000000) translate(-47.193991, -61.541572) translate(37.193991, 11.541572)">
          <rect fill="#BBBBBB" x="0" y="0" width="20" height="100"></rect>
          <rect fill="#AAAAAA" x="2" y="0" width="18" height="100"></rect>
        </g>
        <g className="left-arm-bolt" transform="translate(47.000000, 7.000000)">
          <circle fill="#BBBBBB" cx="17.5" cy="17.5" r="17.5"></circle>
          <circle fill="#AAAAAA" cx="18.2" cy="18.2" r="16.8"></circle>
          <circle fill="#CCCCCC" cx="17.5" cy="17.5" r="10.5"></circle>
          <rect fill="#AAAAAA" transform="translate(17.500000, 17.500000) rotate(45.000000) translate(-17.500000, -17.500000) " x="15.4" y="7" width="4.2" height="21"></rect>
        </g>
        <g className="left-claw" transform="translate(22.429973, 115.429973) rotate(20.000000) translate(-22.429973, -115.429973) translate(4.929973, 97.929973)">
          <path d="M17.5,29.1666667 C29.1666667,28.5867938 35,24.9409605 35,18.2291667 C35,8.16147592 27.1649831,0 17.5,0 C7.83501688,0 0,8.16147592 0,18.2291667 C0,24.9409605 5.83333333,28.5867938 17.5,29.1666667 Z" fill="#BBBBBB"></path>
          <path d="M18.2,29.0035879 C29.4,28.4547912 35,25.0043427 35,18.6522424 C35,9.12409204 27.4783838,1.4 18.2,1.4 C8.9216162,1.4 1.4,9.12409204 1.4,18.6522424 C1.4,25.0043427 7,28.4547912 18.2,29.0035879 Z" fill="#AAAAAA" opacity="0.5"></path>
          <ellipse fill="#888888" cx="18.2" cy="21.875" rx="15.4" ry="5.83333333"></ellipse>
          <rect fill="#999999" x="4.2" y="21.875" width="7" height="13.125"></rect>
          <rect fill="#999999" x="23.8" y="21.875" width="7" height="13.125"></rect>
          <rect fill="#999999" x="14" y="17.5" width="7" height="13.125"></rect>
        </g>
      </g>
    )
  }
}

LeftHand.defaultProps = {
  timeline: undefined,
}

export default LeftHand
