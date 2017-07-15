import React from 'react'
import {TimelineMax, Back, SteppedEase} from 'gsap'

import '../styles/bubble.css'

class Bubble extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax()
    tl
      .from('.bubble', 0.5, {
        alpha: 0,
        y: 100,
        ease: Back.easeOut,
      })
      .staggerFrom('.bubble span', 0.5, {
        autoAlpha: 0,
        ease: SteppedEase.config(0.05),
      }, 0.05)
  }

  renderText() {
    return Array.from(
      {length: Math.floor(Math.random() * 10)+5},
      () => Math.floor(Math.random() * 2)
    ).map((c, i) => {
      return <span key={i}>{c}</span>
    })
  }

  render() {
    return (
      <div className='bubble'>
        {this.renderText()}
      </div>
    )
  }
}

export default Bubble
