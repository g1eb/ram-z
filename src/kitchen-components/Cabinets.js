import React from 'react'
import {SteppedEase} from 'gsap'

class Cabinets extends React.Component {

  componentDidMount() {
    this.props.timeline
      .staggerFrom('.cabinet .highlight, .cabinet .handle', 1, {
        alpha: 0,
        ease: SteppedEase.config(3),
      }, 0.15, 'enter-kitchen+=0.5')
  }

  render() {
    return (
      <g className="cabinets" transform="translate(0 500)">
        <linearGradient id="cabinets-linearGradient-1" x1="50%" y1="17.8688362%" x2="50%" y2="88.0647071%">
          <stop stopColor="#EAEAEA" offset="0%"></stop>
          <stop stopColor="#CCCCCC" offset="100%"></stop>
        </linearGradient>
        <g className="cabinet" transform="translate(1670.000000, 0.000000)">
          <rect stroke="#CCCCCC" strokeWidth="1" fill="#FFDAB9" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FFE2C7" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" strokeWidth="1" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(1420.000000, 0.000000)">
          <rect stroke="#CCCCCC" strokeWidth="1" fill="#FFDAB9" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FFE2C7" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" strokeWidth="1" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(1170.000000, 0.000000)">
          <rect stroke="#CCCCCC" strokeWidth="1" fill="#FFDAB9" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FFE2C7" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" strokeWidth="1" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(920.000000, 0.000000)">
          <rect stroke="#CCCCCC" strokeWidth="1" fill="#FFDAB9" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FFE2C7" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" strokeWidth="1" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(670.000000, 0.000000)">
          <rect stroke="#CCCCCC" strokeWidth="1" fill="#FFDAB9" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FFE2C7" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" strokeWidth="1" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(520.000000, 0.000000)">
          <polygon stroke="#CCCCCC" fill="#FFDAB9" points="0 112 150 0 150 250 0 383"></polygon>
          <polygon className="highlight" fill="#FFE2C7" points="23.2910166 138.695437 130.125166 54.4556456 130.125166 236.486465 23.2910166 325.79377"></polygon>
          <polygon className="highlight" fill="#FDEADA" points="39.2865727 150.361225 115.439949 88.722056 115.439949 232.276215 39.2865727 294.168142"></polygon>
          <g className="handle" transform="translate(68.000000, 67.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="11" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(0.000000, 350.000000)">
          <polygon stroke="#CCCCCC" fill="#FFDAB9" points="200 0 200.940002 230 0 230 0 150"></polygon>
          <polygon className="highlight" fill="#FFE2C7" points="176.064742 69.3212674 176.064742 230 30 230 30 183"></polygon>
          <polygon className="highlight" fill="#FDEADA" points="158.439949 109.919622 158.439949 230 50 230 50 197"></polygon>
          <g className="handle" transform="translate(82.000000, 100.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="11" cy="8" r="5"></circle>
          </g>
        </g>
      </g>
    )
  }
}

Cabinets.defaultProps = {
  timeline: undefined,
}

export default Cabinets
