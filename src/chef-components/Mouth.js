import React from 'react'
import {Elastic} from 'gsap'

class Mouth extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.mouth', 0.5, {
      alpha: 0,
      scaleY: 0,
      transformOrigin: '0% 50%',
      ease: Elastic.easeOut.config(1.5, 0.5),
    }, 'enter-chef-head+=0.25')
  }

  render() {
    return (
      <g className="mouth">
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="5"
          d="M1405.127137 476.3269353c.2206968-7.0968522 27.6493256-9.323822 54.1015755-9.131721 26.452251.1921012 52.2192732 2.194009 52.1949035 9.9425715-.0243707 7.7485635-2.895421 19.9175868-2.435664 19.716543.459757-.201044-24.0873248-3.2314317-50.6651656-3.3330363-26.5778408-.1016046-49.9829698 3.000803-50.9010106 3.3861522-.918041.3853493-2.5153365-13.4836573-2.2946388-20.5805094z"
        />
        <path
          stroke="#555"
          strokeWidth="5"
          d="M1421.263881 469.327021l1.475871 24.878971M1438.528851 469.3097938l.6801273 24.9134265M1456.997151 468.8834727l.007786 24.9227062M1475.0199898 468.904903l-1.4603452 24.8798863M1493.970852 469.0083385l-3.5194826 24.6729525"
        />
      </g>
    )
  }
}

Mouth.defaultProps = {
  timeline: undefined,
}

export default Mouth
