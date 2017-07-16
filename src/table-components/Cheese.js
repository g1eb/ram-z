import React from 'react'
import {Back} from 'gsap'

class Cheese extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.table .cheese', 1, {
        alpha: 0,
        y: 1080,
        ease: Back.easeOut,
      }, 'enter-table+=2.25')
  }

  render() {
    return (
      <g className="cheese"
        style={{cursor: 'pointer'}}
        transform="translate(785 848)"
        onMouseEnter={() => this.props.showTooltip('cheese')}
        onMouseLeave={() => this.props.hideTooltip()}>
        <path d="M202,67.3499994 C187.205013,37.3563235 149.036134,16 104.282865,16 C73.9053868,16 39.1444318,34.3705841 0,71.1117524 C0,80.9628627 0,88.9256119 0,95 C0,138.630495 46.6890289,174 104.282865,174 C142.518189,174 175.947383,158.411421 194.100176,135.166069 C196.497925,126.003491 195.441746,119.50738 190.931641,115.677734 C185.662504,112.246075 156.934072,96.1368306 104.746344,67.35 L202.000006,67.35 Z" fill="#CFB01B"></path>
        <path d="M105,63 L208,63 L208,75 L208,75 C208,83.2842712 201.284271,90 193,90 L105,90 L105,63 Z" fill="#FFDE3F"></path>
        <path d="M207.853352,63 C200.350486,27.3477784 156.935277,0 104.5,0 C46.7862436,0 0,33.1309285 0,74 C0,114.869071 46.7862436,148 104.5,148 C140.359912,148 172.001101,135.209328 190.821861,115.719143 L105,63 L207.853352,63 Z" fill="#F8D21C"></path>
        <g transform="translate(128.000000, 67.000000)" fill="#EAC200">
          <ellipse cx="64.5" cy="5" rx="3.5" ry="3"></ellipse>
          <ellipse cx="21.5" cy="15" rx="3.5" ry="3"></ellipse>
          <ellipse cx="31.5" cy="2" rx="2.5" ry="2"></ellipse>
          <ellipse cx="61.5" cy="18" rx="2.5" ry="2"></ellipse>
          <ellipse cx="2.5" cy="3" rx="2.5" ry="2"></ellipse>
          <ellipse cx="46.5" cy="14" rx="2.5" ry="2"></ellipse>
          <circle cx="49.5" cy="1.5" r="1.5"></circle>
          <circle cx="55.5" cy="11.5" r="1.5"></circle>
          <circle cx="71.5" cy="14.5" r="1.5"></circle>
          <circle cx="11.5" cy="8.5" r="1.5"></circle>
          <circle cx="31.5" cy="18.5" r="1.5"></circle>
          <circle cx="18.5" cy="1.5" r="1.5"></circle>
          <ellipse cx="36.5" cy="13" rx="2.5" ry="2"></ellipse>
          <circle cx="38" cy="4" r="1"></circle>
          <circle cx="41" cy="1" r="1"></circle>
          <circle cx="29" cy="8" r="1"></circle>
          <circle cx="42" cy="20" r="1"></circle>
          <circle cx="55" cy="4" r="1"></circle>
          <circle cx="74" cy="9" r="1"></circle>
          <circle cx="22" cy="7" r="1"></circle>
          <circle cx="46.5" cy="8.5" r="1.5"></circle>
        </g>
      </g>
    )
  }
}

Cheese.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  timeline: undefined,
}

export default Cheese
