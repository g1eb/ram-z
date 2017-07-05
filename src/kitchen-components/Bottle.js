import React from 'react'
import {Back} from 'gsap'

class Bottle extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.bottle', 1, {
        alpha: 0,
        x: 250,
        ease: Back.easeOut,
      }, 'enter-kitchen+=6.5')
  }

  render() {
    return (
      <g className="bottle" transform="translate(323 296)">
        <path d="M0,46 L35,46 L35,126 C29.1666667,128.666667 23.3333333,130 17.5,130 C11.6666667,130 5.83333333,128.666667 0,126 L0,46 Z" fill="#233A08"></path>
        <path d="M10,2 L25,2 C25,11.6628847 25,19.8050072 25,26.4263674 C25,33.0477276 28.3333333,39.5722718 35,46 L0,46 C6.66666667,39.5236998 10,32.9991556 10,26.4263674 C10,19.8535792 10,11.7114567 10,2 Z" fill="#233A08"></path>
        <rect fill="#222222" x="10" y="4" width="15" height="26"></rect>
        <rect fill="#FFE287" opacity="0.75" x="4" y="58" width="27" height="50"></rect>
        <rect fill="#233B08" x="9" y="0" width="17" height="3"></rect>
      </g>
    )
  }
}

Bottle.defaultProps = {
  timeline: undefined,
}

export default Bottle
