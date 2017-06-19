import React from 'react'
import {Back} from 'gsap'

class RightHand extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.right-hand', 0.25, {
      alpha: 0,
      x: -50,
      rotation: 50,
      transformOrigin: '0% 100%',
      ease: Back.easeOut,
    }, 'enter-chef+=0.25')
  }

  render() {
    return (
      <g className="right-hand">
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          d="M1600.4781318 605.9649412l84.9919583-19.6219397 4.181587 18.1124424-84.9919584 19.6219396zM1695.3458847 583.1760466l53.2954678-43.1578188 11.6983575 14.4462683-53.2954678 43.157819z"/>
        <ellipse
          cx="1696.350721"
          cy="593.037714"
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          ry="11.956469"
          rx="11.739079"
        />
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          d="M1768.5154083 508.0311036c6.3956 0-3.033706 18.556998 1.155412 22.903454 4.189118 4.346456 21.99666-5.517631 21.99666 1.11818 0 6.63581-2.590218 12.641219-6.779336 16.987675s-9.977136 7.033959-16.372736 7.033959c-12.791199 0-23.152071-10.750013-23.152071-24.021634 0-6.63581 2.590218-12.641219 6.779336-16.987674 4.189118-4.346456 9.977135-7.03396 16.372735-7.03396z"
        />
      </g>
    )
  }
}

RightHand.defaultProps = {
  timeline: undefined,
}

export default RightHand
