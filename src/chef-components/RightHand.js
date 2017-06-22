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
        <rect
          className="arm1"
          transform="rotate(-13 1645.0648193359368,605.2102050781245)"
          height="18.588874"
          width="87.227596"
          y="595.915775"
          x="1601.451107"
          stroke="#555"
          strokeWidth="10"
          fill="#cccccc"
        />
        <rect
          className="arm2"
          transform="rotate(-39 1727.8427734375002,568.8202514648439) "
          height="18.588874"
          width="68.578453"
          y="559.525845"
          x="1693.553553"
          stroke="#555"
          strokeWidth="10"
          fill="#cccccc"
        />
        <ellipse
          className="bolt"
          cx="1696.350721"
          cy="593.037714"
          fill="#ccc"
          stroke="#555"
          strokeWidth="10"
          ry="11.956469"
          rx="11.739079"
        />
        <path
          className="claw"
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
