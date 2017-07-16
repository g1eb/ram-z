import React from 'react'
import {Bounce} from 'gsap'

class CheeseWedge extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.cheese-wedge', 1, {
        alpha: 0,
        y: 600,
        ease: Bounce.easeOut,
      }, 'enter-table+=2')
  }

  render() {
    return (
      <g className="cheese-wedge"
        style={{cursor: 'pointer'}}
        transform="translate(1023 887)"
        onMouseEnter={() => this.props.showTooltip('cheese-wedge')}
        onMouseLeave={() => this.props.hideTooltip()}>
        <polygon fill="#F1CD1F" transform="translate(43.819336, 37.687256) rotate(-9.000000) translate(-43.819336, -37.687256) " points="77.6467981 17.0375488 81.3193359 56.3525391 68.2607302 76.2988492 66.20557 25.3500875"></polygon>
        <path d="M24.1421672,8.56324776 L77.6467981,17.0375488 L66.20557,25.3500875 L11.8827113,16.746192 L22.6537277,8.92059045 L22.6537277,8.92059045 C23.082857,8.60880977 23.6182647,8.48026976 24.1421672,8.56324776 Z" fill="#FFDE40" transform="translate(43.819336, 37.687256) rotate(-9.000000) translate(-43.819336, -37.687256) "></path>
        <path d="M9,22 L64,22 L74,72 C61.5680212,80.4462891 50.0510159,81.6694336 37.5,81.6694336 C24.9489841,81.6694336 12.4319788,77.4462891 0,69 L9,22 Z" fill="#E7C520"></path>
        <g transform="translate(13 29)" fill="#DDBC1C">
          <ellipse cx="8" cy="4.5" rx="4" ry="3.5"></ellipse>
          <ellipse cx="35" cy="28" rx="4" ry="3"></ellipse>
          <ellipse cx="44" cy="16.5" rx="2" ry="1.5"></ellipse>
          <ellipse cx="22" cy="31.5" rx="2" ry="1.5"></ellipse>
          <ellipse cx="2" cy="16.5" rx="2" ry="1.5"></ellipse>
          <ellipse cx="23" cy="2.5" rx="2" ry="1.5"></ellipse>
          <ellipse cx="47" cy="37.5" rx="2" ry="1.5"></ellipse>
          <ellipse cx="14" cy="43.5" rx="2" ry="1.5"></ellipse>
          <ellipse cx="24" cy="12" rx="4" ry="3"></ellipse>
          <ellipse cx="33" cy="43" rx="4" ry="3"></ellipse>
          <ellipse cx="14" cy="21.5" rx="3" ry="2.5"></ellipse>
          <ellipse cx="41" cy="2.5" rx="3" ry="2.5"></ellipse>
          <ellipse cx="7" cy="34" rx="4" ry="3"></ellipse>
        </g>
      </g>
    )
  }
}

CheeseWedge.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  timeline: undefined,
}

export default CheeseWedge
