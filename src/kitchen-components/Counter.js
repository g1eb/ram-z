import React from 'react'
import {TweenMax, Power2} from 'gsap'

class Counter extends React.Component {

  componentDidMount() {
    TweenMax.from('.counter', 1, {
      alpha: 0,
      ease: Power2.easeOut,
    })
  }

  render() {
    return (
      <g className="counter" transform="translate(-12 300)">
        <linearGradient id="counter-linearGradient-1" x1="50%" y1="17.8688362%" x2="50%" y2="88.0647071%">
          <stop stopColor="#EAEAEA" offset="0%"></stop>
          <stop stopColor="#CCCCCC" offset="56.0985332%"></stop>
          <stop stopColor="#979797" offset="100%"></stop>
        </linearGradient>
        <polygon fill="#EAEAEA" points="482 0 1932 0 1932 200 682 200"></polygon>
        <polygon fill="#EAEAEA" points="12 300 482 0 682 200 12 700"></polygon>
        <polygon fill="#CCCCCC" points="862 580 1932 580 1932 780 684.06439 780"></polygon>
        <polygon fill="#EAEAEA" points="865 585 1932 585 1932 780 691.06439 780"></polygon>
        <polygon fill="url(#counter-linearGradient-1)" points="682 180 1932 180 1932 200 682 200 676.591883 181.098985"></polygon>
        <polygon fill="url(#counter-linearGradient-1)" transform="translate(343.814112, 440.503968) rotate(-36.720000) translate(-343.814112, -440.503968) " points="-62.6859725 430.503968 759.685639 430.503968 765.22938 432.8164 759.685639 450.503968 -77.6011569 450.503968"></polygon>
      </g>
    )
  }
}

export default Counter
