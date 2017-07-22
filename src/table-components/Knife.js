import React from 'react'
import {Bounce} from 'gsap'

class Knife extends React.Component {

  componentDidMount() {
    this.props.timeline
      .fromTo('.knife', 1, {
        alpha: 0,
        x: 1235,
        y: 800,
        rotation: 5,
        transformOrigin: '50% 50%',
        ease: Bounce.easeOut,
      }, {
        alpha: 1,
        y: 925,
        transformOrigin: '50% 50%',
        ease: Bounce.easeOut,
      }, 'enter-table+=1.25')
  }

  render() {
    return (
      <g className="knife"
        style={{cursor: 'pointer'}}
        onMouseEnter={() => this.props.showTooltip('knife')}
        onMouseLeave={() => this.props.hideTooltip()}>
        <path d="M3.5,0 L3.5,0 L3.5,0 C4.88071187,-2.53632657e-16 6,1.11928813 6,2.5 L6,50 C11.2873601,52.1823718 13.9310401,57.3053524 13.9310401,65.3689418 C13.9310401,73.0018364 11.562228,83.7529961 6.82460383,97.6224208 L6.82461161,97.6224234 C6.33889062,99.0443747 5.00262115,100 3.5,100 L3.5,100 L3.5,100 C2.11928813,100 1,98.8807119 1,97.5 L1,2.5 L1,2.5 C1,1.11928813 2.11928813,2.53632657e-16 3.5,0 Z" fill="#CCCCCC"></path>
        <path d="M2.5,0 L2.5,0 L2.5,0 C3.88071187,-2.53632657e-16 5,1.11928813 5,2.5 L5,50 C10.2873601,52.1823718 12.9310401,57.3053524 12.9310401,65.3689418 C12.9310401,73.0018364 10.562228,83.7529961 5.82460383,97.6224208 L5.82461161,97.6224234 C5.33889062,99.0443747 4.00262115,100 2.5,100 L2.5,100 L2.5,100 C1.11928813,100 1.69088438e-16,98.8807119 0,97.5 L0,2.5 L0,2.5 C-1.69088438e-16,1.11928813 1.11928813,2.53632657e-16 2.5,0 Z" fill="#FFFFFF"></path>
      </g>
    )
  }
}

Knife.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  timeline: undefined,
}

export default Knife
