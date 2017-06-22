import React from 'react'
import {Back} from 'gsap'

class LeftHand extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.left-hand', 0.25, {
      alpha: 0,
      x: 50,
      rotation: -50,
      transformOrigin: '100% 0%',
      ease: Back.easeOut,
    }, 'enter-chef+=0.25')
  }

  render() {
    return (
      <g className="left-hand">
        <rect
          className="arm1"
          transform="rotate(13 1280.5625000000002,608.2513427734375)"
          height="18.588874"
          width="87.227596"
          y="598.956916"
          x="1236.948677"
          stroke="#555"
          strokeWidth="10"
          fill="#cccccc"
        />
        <rect
          className="arm2"
          transform="rotate(39 1193.905395507813,567.9513549804688)"
          height="18.588874"
          width="68.578453"
          y="558.656947"
          x="1159.61618"
          stroke="#555"
          strokeWidth="10"
          fill="#cccccc"
        />
        <ellipse
          className="bolt"
          cx="1228.015082"
          cy="595.64441"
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
          d="M1131.921002 532.052831c0-6.3956 18.556998 3.033706 22.903454-1.155412 4.346456-4.189118-5.517631-21.99666 1.11818-21.99666 6.63581 0 12.641219 2.590218 16.987675 6.779336s7.033959 9.977136 7.033959 16.372736c0 12.791199-10.750013 23.152071-24.021634 23.152071-6.63581 0-12.641219-2.590218-16.987674-6.779336-4.346456-4.189118-7.03396-9.977135-7.03396-16.372735z"
        />
      </g>
    )
  }
}

LeftHand.defaultProps = {
  timeline: undefined,
}

export default LeftHand
