import React from 'react'
import {Back} from 'gsap'

class LeftEye extends React.Component {

  componentDidMount() {
    this.props.timeline.from('.left-eye', 0.5, {
      alpha: 0,
      scale: 0,
      transformOrigin: '50% 50%',
      ease: Back.easeOut,
    }, 'enter-chef-head+=0.1')
  }

  render() {
    return (
      <g className="left-eye">
        <path
          fill="#ccc"
          stroke="#555"
          strokeWidth="5"
          d="M1404.8740462 442.647851c-.9425157-10.773003 7.457703-20.3008516 18.7708596-21.2906246 11.3131566-.989773 21.2402506 6.9346436 22.1827662 17.7076465.471258 5.3865023-1.393168 10.4617145-4.7895523 14.314024-3.3963854 3.8523097-8.2072613 3.3159582-13.86384 3.8108448-5.656578.4948864-11.084108 1.9269824-15.09784-1.277026-4.0137332-3.2040074-6.7311356-7.8783625-7.2023935-13.264865z"
        />
        <path
          fill="#555"
          stroke="#555"
          strokeWidth="5"
          d="M1417.7289464 447.745836c-.354763-4.054959 2.905158-7.6498222 7.2845136-8.0329662 4.3793556-.383144 8.2139926 2.591026 8.5687555 6.6459847.354763 4.0549597-3.690431 3.1825237-8.0697866 3.5656677-4.3793557.383144-7.4287196 1.8762734-7.7834826-2.1786863z"
        />
      </g>
    )
  }
}


LeftEye.defaultProps = {
  timeline: undefined,
}

export default LeftEye
