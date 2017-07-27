import React from 'react'
import {TimelineMax, Back, Linear, Power2} from 'gsap'

import '../styles/outro.css'
import logo from '../images/logo.png'

class Outro extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax({
      delay: 1,
    })
    tl.from('.outro', 2, {
      alpha: 0,
      y: 1080,
      ease: Back.easeOut,
    })
    tl.to('.outro', 1, {
      left: '10vh',
      right: '10vh',
      transformOrigin: '50% 50%',
      ease: Power2.easeOut,
    })
    tl.from('.outro .score', 1, {
      alpha: 0,
      scale: 0,
      transformOrigin: '50% 50%',
      ease: Back.easeOut,
    }, '-=1')
    tl.to(this.score, 1, {
      innerText: `+=${this.props.score}`,
      roundProps: 'innerText',
      ease: Linear.easeNone,
    }, '-=0.5')
  }

  renderScore() {
    return (
      <div className="score">
        <span ref={(s) => {this.score = s}}>0</span>
        <span>pt.</span>
      </div>
    )
  }

  render() {
    return (
      <div className="outro">
        <div className="text">
          <p>Thank you {this.props.player}!</p>
          <p>Your score:</p>
          {this.renderScore()}
          <p>Congratulations! </p>
          <img src={logo} alt="Leiden University"/>
        </div>
      </div>
    )
  }
}

Outro.defaultProps = {
  player: '',
  score: 0,
}

export default Outro
