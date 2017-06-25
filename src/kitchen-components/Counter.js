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
        <polygon fill="#EAEAEA" points="12 300 482 0 682 200 12 675"></polygon>
        <polygon fill="#EAEAEA" points="862 581 1932 580 1932 780 662 780"></polygon>
        <polygon fill="url(#counter-linearGradient-1)" points="682 180 1932 180 1932 200 682 200 676.591883 181.098985"></polygon>
        <polygon fill="url(#counter-linearGradient-1)" transform="translate(343.874681, 428.210007) rotate(-35.400002) translate(-343.874681, -428.210007) " points="-56.1666793 418.215112 753.280526 418.210009 758.124095 420.486039 752.06281 438.210006 -70.3747349 438.207787"></polygon>
      </g>
    )
  }
}

export default Counter
