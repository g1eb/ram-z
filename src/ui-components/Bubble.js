import React from 'react'
import {TimelineMax, Elastic, SteppedEase} from 'gsap'

import '../styles/bubble.css'

class Bubble extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax()
    tl.add('enter-bubble')
    tl.staggerFromTo('.bubble-sm, .bubble-md, .bubble-lg', 0.6, {
      alpha: 0,
      y: 100,
      scale: 0,
      transformOrigin: '50% 50%',
      ease: Elastic.easeOut.config(1.5, 1),
    }, {
      alpha: 1,
      y: 0,
      scale: 1,
      transformOrigin: '50% 50%',
      ease: Elastic.easeOut.config(2.5, 1),
    }, 0.2, 'enter-bubble')
    tl.staggerFrom('.bubble .text span', 0.5, {
      autoAlpha: 0,
      ease: SteppedEase.config(0.015),
    }, 0.015, 'enter-bubble-=0.5')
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
