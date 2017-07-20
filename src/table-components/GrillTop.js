import React from 'react'
import {Power2} from 'gsap'

class GrillTop extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.grill-top', 1, {
        alpha: 0,
        x: 1920,
        ease: Power2.easeOut,
      }, 'enter-table+=2.5')
      .to('.grill-top', 1, {
        alpha: 0,
        x: '+=50',
        y: '-=100',
        ease: Power2.easeOut,
      }, 'enter-table+=4')
  }

  render() {
    return (
      <g className="grill-top"
        style={{cursor: 'pointer'}}
        transform="translate(1721 829)"
        onMouseEnter={() => this.props.showTooltip('grill')}
        onMouseLeave={() => this.props.hideTooltip()}>
        <path d="M199,251 L178.049316,251 L8.39382035,140.522645 C4.4663513,137.962639 1.96166291,133.713603 1.623741,129.037659 L0.62581609,115.229022 C0.195829528,109.279147 3.33235526,103.639988 8.61405068,100.866977 L199,0.909973145 L199,251 Z" fill="#888888"></path>
        <path d="M199,211 L199,233.078857 L7.17046084,110.070326 C4.84400675,108.582687 4.16401349,105.490752 5.6516534,103.164298 C6.11974262,102.432274 6.77051302,101.834867 7.53981707,101.430964 L199,0.909700288 L199,211 Z" fill="#AAAAAA"></path>
        <path d="M199,220 L26.865971,110.068975 C24.5395169,108.581335 23.8595236,105.489401 25.3471635,103.162947 C25.8150215,102.431284 26.4653844,101.834099 27.2342062,101.4302 L199,11.1156987 L199,220 Z" fill="#BBBBBB"></path>
        <path d="M199,156.170096 L126.865971,110.068975 C124.539517,108.581335 123.859524,105.489401 125.347164,103.162947 C125.815022,102.431284 126.465384,101.834099 127.234206,101.4302 L199,63.6400146 L199,156.170096 Z" fill="#DDDDDD"></path>
        <g className="button-red" transform="translate(43.000000, 91.000000)">
          <polygon className="outer" fill="#941515" points="0 12.7058824 23.625 0 43 11.2941176 19.375 24"></polygon>
          <polygon className="inner" fill="#DF1616" points="3.8813668 12.7058822 23.772878 2.0000013 38.9061053 11.1302083 19.5944734 21.6409144"></polygon>
        </g>
        <g className="button-green" transform="translate(80.000000, 71.000000)">
          <polygon className="outer" fill="#309119" points="0 12.7058824 23.625 0 43 11.2941176 19.375 24"></polygon>
          <polygon className="inner" fill="#3EBE20" points="3.85542088 12.7232073 23.5928853 2.10232553 38.5376157 11.2821181 19.3940972 21.4712095"></polygon>
        </g>
      </g>
    )
  }
}

GrillTop.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  timeline: undefined,
}

export default GrillTop
