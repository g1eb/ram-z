import React from 'react'
import {TimelineMax, Back} from 'gsap'

class Input extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-input')
  }

  componentDidMount() {
    this.timeline.from('#input-body', 0.5, {
      alpha: 0,
      x: -500,
      ease: Back.easeOut,
    }, 'enter-input+=0.25')
    .from('#input-btn', 0.5, {
      alpha: 0,
      x: -250,
      ease: Back.easeOut,
    }, 'enter-input+=0.5')
  }

  render() {
    return (
      <g className="input">
        <rect
          id="input-body"
          x="75"
          y="425"
          width="800"
          height="500"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
          fillOpacity="0.75"
        />
        <rect
          id="input-btn"
          x="525"
          y="950"
          width="350"
          height="100"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
          fillOpacity="0.75"
        />
      </g>
    )
  }
}

export default Input
