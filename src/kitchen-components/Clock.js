import React from 'react'
import {Back, Power2} from 'gsap'

class Clock extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.clock', 0.25, {
        alpha: 0,
        y: -50,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.5')
      .from('.clock .hours', 2, {
        rotation: -360,
        transformOrigin: '0% 100%',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=1')
      .from('.clock .minutes', 2, {
        rotation: -720,
        transformOrigin: '0% 100%',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=1')
  }

  render() {
    return (
      <g className="clock" transform="translate(821 47)">
        <circle fill="#FFA685" cx="75" cy="75" r="75"></circle>
        <circle fill="#FFF6E1" cx="75" cy="75" r="70"></circle>
        <path d="M75,71 L104.128705,71 L122,71 L122,71 C124.209139,71 126,72.790861 126,75 L126,75 L126,75 C126,77.209139 124.209139,79 122,79 L75,79 L75,79 C72.790861,79 71,77.209139 71,75 L71,75 L71,75 C71,72.790861 72.790861,71 75,71 Z" className="minutes" fill="#777777"></path>
        <path d="M75,39 L75,39 L75,39 C77.209139,39 79,40.790861 79,43 L79,56.437336 L79,75 L79,75 C79,77.209139 77.209139,79 75,79 L75,79 L75,79 C72.790861,79 71,77.209139 71,75 L71,43 L71,43 C71,40.790861 72.790861,39 75,39 Z" className="hours" fill="#777777"></path>
      </g>
    )
  }
}

Clock.defaultProps = {
  timeline: undefined,
}

export default Clock
