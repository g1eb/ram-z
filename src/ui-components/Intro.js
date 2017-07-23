import React from 'react'
import {TimelineMax, TweenMax, Back} from 'gsap'

import '../styles/intro.css'

class Intro extends React.Component {

  componentDidMount() {
    TweenMax.from('.intro', 1, {
      alpha: 0,
      y: -500,
      delay: 2,
      ease: Back.easeOut,
    })

    let tl = new TimelineMax({
      delay: 3,
      repeat: -1,
      repeatDelay: 30,
    })
    tl
      .to('.intro .button', 0.25, {
        scale: 1.15,
        ease: Back.easeOut,
      })
      .to('.intro .button', 0.25, {
        scale: 1,
        ease: Back.easeOut,
      })
  }

  handleOnClick() {
    TweenMax.to('.intro', 1, {
      alpha: 0,
      x: 500,
      ease: Back.easeOut,
      onComplete: this.props.onSubmit
    })
  }

  render() {
    return (
      <div className="intro">
        <div className="text">
          <p>hello world!</p>
          <p>RAM-z needs your help!</p>
          <p>Teach a robot chef how to make a grilled ham and cheese sandwich and maybe his boss will let him keep his job, ha-ha.</p>
          <p>Keep in mind that he's still a rookie, you might need to go slow and repeat things from time to time - be nice.</p>
          <p>Don't forget to ask RAM-z to share the sandwich with you when you're all done.</p>
          <p>Have fun! :)</p>
        </div>
        <div className="button" onClick={this.handleOnClick.bind(this)}>
          start
        </div>
      </div>
    )
  }
}

Intro.defaultProps = {
  onSubmit: undefined,
}

export default Intro
