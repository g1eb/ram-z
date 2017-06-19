import React from 'react'
import {Back} from 'gsap'

class Spoon extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.spoon', 0.25, {
      alpha: 0,
      y: -150,
      ease: Back.easeOut,
    }, 'enter-tools+=0.2')
  }

  render() {
    return (
      <g className="spoon">
        <path
          d="m1519.304301,877.397595c13.346972,0 -2.335754,0 11.011218,0c0,23.941159 -0.500512,71.156129 -0.500512,96.84908c1.084443,25.609533 15.68271,-0.333675 15.265617,56.55786l-4.973833,0c-2.909224,-11.511777 -3.315888,-13.764081 -6.225112,-26.276882c-2.241875,12.012289 -2.481701,13.513825 -4.973832,26.276882l-3.722553,0c-1.657944,0 -1.814353,0 -3.472297,0c-2.909224,-12.512801 -2.815376,-13.013313 -5.7246,-25.77637l-5.7246,25.77637l-4.973833,0c-0.834187,-56.224186 14.097756,-30.614653 14.014337,-56.55786c-0.083419,-25.943207 0.333675,-73.491851 0,-96.84908z"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
        />
      </g>
    )
  }
}

Spoon.defaultProps = {
  timeline: undefined,
}

export default Spoon
