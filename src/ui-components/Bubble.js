import React from 'react'
import {TimelineMax, Back, SteppedEase} from 'gsap'

import '../styles/bubble.css'

class Bubble extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax()
    tl.from('.bubble', 0.5, {
      alpha: 0,
      y: 100,
      ease: Back.easeOut,
    })
    tl.staggerFrom('.bubble span', 0.5, {
      autoAlpha: 0,
      ease: SteppedEase.config(0.025),
    }, 0.025, '-=0.75')
  }

  renderText() {
    return this.props.text.split('').map((c) => {
      return c.charCodeAt().toString(2).split('').map((n, i) => {
        return <span key={i}>{n}</span>
      })
    })
  }

  render() {
    return (
      <div className='bubble'>
        <div className='bubble-sm'></div>
        <div className='bubble-md'></div>
        <div className='bubble-lg'>
          <div className='text'>
            {this.renderText()}
          </div>
        </div>
      </div>
    )
  }
}

Bubble.defaultProps = {
  text: '',
}

export default Bubble
