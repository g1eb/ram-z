import React from 'react'
import {Back} from 'gsap'

class RightEye extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.right-eye', 0.5, {
      alpha: 0,
      scale: 0,
      transformOrigin: '50% 50%',
      ease: Back.easeOut,
    }, 'enter-chef-head+=0.1')
  }

  render() {
    return (
      <g className="right-eye">
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="5"
          d="M1473.3737042 439.0648694c.9425156-10.773003 10.8696096-18.6974194 22.1827662-17.7076465 11.3131566.989773 19.7133752 10.5176215 18.7708596 21.2906244-.471258 5.3865024-3.1886603 10.0608565-7.2023925 13.264865-4.013733 3.2040083-8.6583846 1.8404053-14.3149634 1.3455188-5.6565777-.4948865-11.2503322-.027028-14.6467165-3.8793375-3.3963855-3.8523087-5.2608112-8.927522-4.7895533-14.3140243z"
        />
        <path
          fill="#555"
          stroke="#555"
          strokeWidth="5"
          d="M1486.1135407 446.3588506c.354763-4.0549587 4.1894-7.0291287 8.5687554-6.6459847 4.3793557.383144 7.6392767 3.9780072 7.2845138 8.032966-.354763 4.0549597-4.1870045 2.4933374-8.56636 2.1101934-4.3793557-.383144-7.641672.557785-7.286909-3.4971748z"
        />
      </g>
    )
  }
}


RightEye.defaultProps = {
  timeline: undefined,
}

export default RightEye
