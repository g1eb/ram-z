import React from 'react'
import {TweenMax, Back, Power2} from 'gsap'

class Clock extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.clock', 0.5, {
        alpha: 0,
        y: -50,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.5')
      .from('.clock .hours', 5, {
        rotation: -360,
        transformOrigin: '50% 91.1%',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=1')
      .from('.clock .minutes', 5, {
        rotation: -720,
        transformOrigin: '7.3% 50%',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=1')

    window.setInterval(() => {
      TweenMax.to('.clock .minutes', 0.25, {
        rotation: '+=1',
        transformOrigin: '7.3% 50%',
        ease: Power2.easeIn,
      })
    }, 60*1000)
  }

  render() {
    return (
      <g className="clock" transform="translate(821 47)">
        <circle fill="#FFA685" cx="75" cy="75" r="75"></circle>
        <circle fill="#FFF6E1" cx="75" cy="75" r="70"></circle>
        <rect className="minutes" fill="#777777" x="71" y="71" width="55" height="8" rx="4"></rect>
        <rect className="hours" fill="#777777" x="71" y="34" width="8" height="45" rx="4"></rect>
      </g>
    )
  }
}

Clock.defaultProps = {
  timeline: undefined,
}

export default Clock
