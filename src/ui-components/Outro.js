import React from 'react'
import {TimelineMax, Back, Linear, Power2} from 'gsap'

import '../styles/outro.css'
import logo from '../images/logo.png'
import FacebookIcon from './FacebookIcon'
import TwitterIcon from './TwitterIcon'
import GooglePlusIcon from './GooglePlusIcon'
import LinkedinIcon from './LinkedinIcon'
import CopyIcon from './CopyIcon'

class Outro extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      stars: 0,
    }
  }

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
    }, '-=1')
    tl.from('.outro .stars', 1, {
      alpha: 0,
      scale: 0,
      transformOrigin: '50% 50%',
      ease: Back.easeOut,
    })
    tl.add(() => {
      this.setState({
        stars: this.props.score/10,
      })
    }, '-=1')
    tl.from('.outro .text', 1, {
      alpha: 0,
      ease: Power2.easeOut,
    })
    tl.from('.outro .share', 1, {
      alpha: 0,
      ease: Power2.easeOut,
    }, '-=0.5')
    tl.staggerFrom('.outro .share svg', 1.5, {
      alpha: 0,
      scale: 0,
      transformOrigin: '50% 50%',
      ease: Back.easeOut,
    }, 0.25, '-=0.5')
  }

  renderScore() {
    return (
      <div className="score">
        <span ref={(s) => {this.score = s}}>0</span>
        <span>pts</span>
      </div>
    )
  }

  renderStars() {
    return (
      <div className="stars">
        <div className="wrapper">
          <div className="complete" style={{width: `${this.state.stars}%`}}>★★★★★</div>
          <div className="incomplete">★★★★★</div>
        </div>
      </div>
    )
  }

  renderText() {
    return (
      <div className="text">
        <p>Thank you {this.props.player}! I could not have done it without you :)</p>
      </div>
    )
  }

  renderSharing() {
    return (
      <div className="share">
        <p>Please share this game with others (for science)</p>
        <FacebookIcon />
        <TwitterIcon />
        <GooglePlusIcon />
        <LinkedinIcon />
        <CopyIcon />
      </div>
    )
  }

  render() {
    return (
      <div className="outro">
        <p>Congratulations!</p>
        <p>Your score:</p>
        {this.renderScore()}
        {this.renderStars()}
        {this.renderText()}
        {this.renderSharing()}
        <img src={logo} alt="Leiden University"/>
      </div>
    )
  }
}

Outro.defaultProps = {
  player: '',
  score: 0,
}

export default Outro
