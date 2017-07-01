import React from 'react'
import {Back} from 'gsap'

class LeftHand extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.chef .left-hand', 0.5, {
        alpha: 0,
        x: '-=250',
        ease: Back.easeOut,
      }, 'enter-chef+=5.7')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: -35,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.25')
      .to('.chef .left-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.5')
      .to('.chef .left-hand .arm-2', 0.5, {
        x: 20,
        y: 60,
        rotation: -115,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.25')
      .to('.chef .left-hand .arm-2 .claw', 0.5, {
        rotation: 30,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.5')
      .staggerFromTo('.chef .left-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'enter-chef+=6.75')
  }

  render() {
    return (
      <g className="left-hand" transform="translate(1037 618)">
        <g className="arm-2">
          <g className="left-arm-2" transform="translate(19.000000, 11.000000)">
            <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
            <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
          </g>
          <g className="claw">
            <path d="M18,42 C29.5979797,42 39,32.5979797 39,21 C39,9.40202025 29.5979797,0 18,0 C6.40202025,0 4.85473633,10.6843262 4,21 C4.85473633,32.7050781 6.40202025,42 18,42 Z" fill="#BBBBBB"></path>
            <path d="M18.4117835,42 C28.677772,42 37,33.045695 37,22 C37,10.954305 28.677772,2 18.4117835,2 C8.14579505,2 6.69299551,12.0046387 6.35908404,22.1308594 C6.69299551,33.1588135 8.14579505,42 18.4117835,42 Z" fill="#AAAAAA"></path>
            <ellipse fill="#999999" cx="13.5" cy="22" rx="7.5" ry="18"></ellipse>
            <path d="M4,7 L11,7 C13.209139,7 15,8.790861 15,11 C15,13.209139 13.209139,15 11,15 L4,15 C1.790861,15 2.705415e-16,13.209139 0,11 C-2.705415e-16,8.790861 1.790861,7 4,7 Z" className="finger" fill="#777777"></path>
            <path d="M7,18 L14,18 C16.209139,18 18,19.790861 18,22 C18,24.209139 16.209139,26 14,26 L7,26 C4.790861,26 3,24.209139 3,22 C3,19.790861 4.790861,18 7,18 Z" className="finger" fill="#777777"></path>
            <path d="M4,29 L11,29 C13.209139,29 15,30.790861 15,33 C15,35.209139 13.209139,37 11,37 L4,37 C1.790861,37 2.705415e-16,35.209139 0,33 C-2.705415e-16,30.790861 1.790861,29 4,29 Z" className="finger" fill="#777777"></path>
          </g>
        </g>
        <g className="arm-1" transform="translate(101.000000, 3.000000)">
          <g className="left-arm-1" transform="translate(18.000000, 8.000000)">
            <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
            <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
          </g>
          <g className="bolt">
            <circle fill="#BBBBBB" cx="18" cy="18" r="18"></circle>
            <circle fill="#AAAAAA" cx="18.72" cy="18.72" r="17.28"></circle>
            <circle fill="#CCCCCC" cx="18" cy="18" r="10.8"></circle>
            <rect fill="#AAAAAA" transform="translate(18.000000, 18.000000) rotate(45.000000) translate(-18.000000, -18.000000) " x="15.84" y="7.2" width="4.32" height="21.6"></rect>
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
