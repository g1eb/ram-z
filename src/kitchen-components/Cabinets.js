import React from 'react'
import {TweenMax, Power2, SteppedEase} from 'gsap'

class Cabinets extends React.Component {

  componentDidMount() {
    let cabinets = document.querySelectorAll('.cabinets .cabinet')
    cabinets.forEach((cabinet) => {
      TweenMax.fromTo(cabinet, 1, {
        alpha: 0,
      }, {
        alpha: 1,
        delay: Math.random() * 0.5,
        ease: Power2.easeOut,
      })
    })
    TweenMax.staggerFrom('.cabinet .highlight', 1, {
      alpha: 0,
      ease: SteppedEase.config(3),
    }, 0.15)
  }

  render() {
    return (
      <g className="cabinets" transform="translate(0 500)">
        <linearGradient id="cabinets-linearGradient-1" x1="50%" y1="17.8688362%" x2="50%" y2="88.0647071%">
          <stop stopColor="#EAEAEA" offset="0%"></stop>
          <stop stopColor="#CCCCCC" offset="100%"></stop>
        </linearGradient>
        <g className="cabinet" transform="translate(1670.000000, 0.000000)">
          <rect stroke="#CCCCCC" fill="#FEF4EC" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FDEFE3" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(1420.000000, 0.000000)">
          <rect stroke="#CCCCCC" fill="#FEF4EC" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FDEFE3" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(1170.000000, 0.000000)">
          <rect stroke="#CCCCCC" fill="#FEF4EC" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FDEFE3" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(920.000000, 0.000000)">
          <rect stroke="#CCCCCC" fill="#FEF4EC" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FDEFE3" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(670.000000, 0.000000)">
          <rect stroke="#CCCCCC" fill="#FEF4EC" x="0" y="0" width="250" height="250"></rect>
          <rect className="highlight" fill="#FDEFE3" x="50" y="40" width="150" height="175"></rect>
          <rect className="highlight" fill="#FDEADA" x="65" y="55" width="120" height="145"></rect>
          <g className="handle" transform="translate(115.000000, 9.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="10" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(501.000000, 0.000000)">
          <polygon stroke="#CCCCCC" fill="#FEF4EC" points="0.940002441 126.060756 169 0 169 250 0.940002441 399.141253"></polygon>
          <polygon className="highlight" fill="#FDEFE3" points="36.2910166 147.695437 143.125166 63.4556456 143.125166 245.486465 36.2910166 334.79377"></polygon>
          <polygon className="highlight" fill="#FDEADA" points="52.2865727 159.361225 128.439949 97.722056 128.439949 241.276215 52.2865727 303.168142"></polygon>
          <g className="handle" transform="translate(75.000000, 82.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="11" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(332.000000, 126.000000)">
          <polygon stroke="#CCCCCC" fill="#FEF4EC" points="0.936171409 126.150024 169.940002 0.0599975586 169.940002 273.140015 0.936171409 423.800049"></polygon>
          <polygon className="highlight" fill="#FDEFE3" points="36.2910166 152.848905 146.064742 67.3212674 146.064742 258.773229 36.2910166 350.079207"></polygon>
          <polygon className="highlight" fill="#FDEADA" points="55.1605135 166.399712 128.439949 107.919622 128.439949 253.319503 55.1605135 312.850948"></polygon>
          <g className="handle" transform="translate(72.000000, 88.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="11" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(163.000000, 252.000000)">
          <polygon stroke="#CCCCCC" fill="#FEF4EC" points="0.936171409 126.294661 169.940002 0.150024414 169.940002 297.800049 135.97943 328 0.936171409 328"></polygon>
          <polygon className="highlight" fill="#FDEFE3" points="36.2910166 158.446968 146.064742 72.6905222 146.064742 274.070023 81.8596707 328 36.2910166 328"></polygon>
          <polygon className="highlight" fill="#FDEADA" points="55.1605135 176.016868 128.439949 116.852287 128.439949 264.649336 55.1605135 324.495512"></polygon>
          <g className="handle" transform="translate(75.000000, 88.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="11" cy="8" r="5"></circle>
          </g>
        </g>
        <g className="cabinet" transform="translate(0.000000, 378.000000)">
          <polygon stroke="#CCCCCC" fill="#FEF4EC" points="0 122.424167 163.940002 0.150024414 163.940002 202.00233 0 202"></polygon>
          <polygon className="highlight" fill="#FDEFE3" points="30.2910166 164.618491 140.064742 79.1015329 140.064742 202 30.2910166 202"></polygon>
          <polygon className="highlight" fill="#FDEADA" points="49.1605135 176.016868 122.439949 116.852287 122.439949 202 49.1605135 202"></polygon>
          <g className="handle" transform="translate(72.000000, 91.000000)">
            <circle fill="url(#cabinets-linearGradient-1)" cx="10" cy="10" r="10"></circle>
            <circle fill="#FFFFFF" opacity="0.25" cx="11" cy="8" r="5"></circle>
          </g>
        </g>
      </g>
    )
  }
}

export default Cabinets
