import React from 'react'
import {Back} from 'gsap'

class Apron extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.apron', 0.15, {
      alpha: 0,
      y: 50,
      ease: Back.easeOut,
    }, 'enter-chef-body+=0.25')
  }

  render() {
    return (
      <g className="apron">
        <path
          fill="#fff"
          stroke="#555"
          strokeWidth="5"
          d="M1324.938721 681.959595c11.664579 0 38.535352-31.105546 48.25042-77.960736 3.569538-21.007728 2.070345-20.359696-.208655-49.635987 3.281235-4.997641 10.071592-7.632834 14.13263-7.1181 2.478457 20.328935 3.787207 25.695708 10.944492 44.843418 40.511265-19.194878 89.323184-18.973398 133.366414 3.026886 5.959117-19.864444 5.679794-22.79802 7.349983-49.356063 7.681185 1.10227 10.29364 2.598281 14.758129 6.161433-.078119 25.433214 1.550535 29.536734 3.106084 48.928483 6.335915 52.236319 35.676068 80.848172 48.25042 81.110666V800.8694h-279.949916V681.959595z"
        />
        <path
          fill="#fff"
          stroke="#555"
          strokeWidth="5"
          d="M1375.731379 691.015617h176.789751v87.410524h-176.789751z"/>
        <path
          fill="#FFB27C"
          stroke="#555"
          strokeWidth="10"
          d="M1396.599657 681.172091v30.318064"
        />
      </g>
    )
  }
}

Apron.defaultProps = {
  timeline: undefined,
}

export default Apron
