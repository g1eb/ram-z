import React from 'react'
import {Back} from 'gsap'

class RightHand extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.chef .right-hand', 0.5, {
        alpha: 0,
        x: '+=250',
        ease: Back.easeOut,
      }, 'enter-chef+=5.7')
      .to('.chef .right-hand .arm-1', 0.5, {
        rotation: 35,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.25')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.5')
      .to('.chef .right-hand .arm-2', 0.5, {
        x: 80,
        y: 60,
        rotation: 115,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.25')
      .to('.chef .right-hand .arm-2 .claw', 0.5, {
        rotation: -30,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'enter-chef+=6.5')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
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
      <g className="right-hand" transform="translate(1509 618)">
        <g className="arm-2" transform="translate(100.000000, 0.000000)">
          <g className="right-arm-2" transform="translate(0.000000, 11.000000)">
            <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
            <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
          </g>
          <g className="claw" transform="translate(79.000000, 0.000000)">
            <path d="M21,42 C29.9734644,42 35.1734914,33.9322468 35,21 C34.8265086,8.06775323 30.2106681,0 21,0 C9.58081055,1.39844738e-15 0,9.40202025 0,21 C0,32.5979797 10.4233567,42 21,42 Z" fill="#BBBBBB"></path>
            <path d="M21.8080938,42 C30.3129434,42 35.2414131,34.3164255 35.0769818,22 C34.9125505,9.68357451 30.5377598,2 21.8080938,2 C10.9852406,2 1.9047619,10.954305 1.9047619,22 C1.9047619,33.045695 11.783787,42 21.8080938,42 Z" fill="#AAAAAA"></path>
            <ellipse fill="#999999" cx="25.5" cy="22" rx="7.5" ry="18"></ellipse>
            <path className="finger" d="M28,7 L35,7 C37.209139,7 39,8.790861 39,11 C39,13.209139 37.209139,15 35,15 L28,15 C25.790861,15 24,13.209139 24,11 C24,8.790861 25.790861,7 28,7 Z" fill="#777777"></path>
            <path className="finger" d="M25,18 L32,18 C34.209139,18 36,19.790861 36,22 C36,24.209139 34.209139,26 32,26 L25,26 C22.790861,26 21,24.209139 21,22 C21,19.790861 22.790861,18 25,18 Z" fill="#777777"></path>
            <path className="finger" d="M29,29 L36,29 C38.209139,29 40,30.790861 40,33 C40,35.209139 38.209139,37 36,37 L29,37 C26.790861,37 25,35.209139 25,33 C25,30.790861 26.790861,29 29,29 Z" fill="#777777"></path>
          </g>
        </g>
        <g className="arm-1" transform="translate(0.000000, 3.000000)">
          <g className="right-arm-1" transform="translate(0.000000, 8.000000)">
            <polygon fill="#BBBBBB" points="0 0 100 0 100 20 0 20"></polygon>
            <polygon fill="#AAAAAA" points="0 2 100 2 100 20 0 20"></polygon>
          </g>
          <g className="bolt" transform="translate(82.000000, 0.000000)">
            <circle fill="#BBBBBB" cx="18" cy="18" r="18"></circle>
            <circle fill="#AAAAAA" cx="17.28" cy="18.72" r="17.28"></circle>
            <circle fill="#CCCCCC" cx="16.56" cy="18" r="10.8"></circle>
            <rect fill="#AAAAAA" transform="translate(16.560000, 18.000000) rotate(-45.000000) translate(-16.560000, -18.000000) " x="14.4" y="7.2" width="4.32" height="21.6"></rect>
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
