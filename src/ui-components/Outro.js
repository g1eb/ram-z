import React from 'react'
import {ShareButtons} from 'react-share'
import {TimelineMax, Back, Linear, Power2} from 'gsap'

import '../styles/outro.css'
import logo from '../images/logo.png'
import FacebookIcon from './FacebookIcon'
import TwitterIcon from './TwitterIcon'
import GooglePlusIcon from './GooglePlusIcon'
import LinkedinIcon from './LinkedinIcon'
import RedditIcon from './RedditIcon'
import WhatsappIcon from './WhatsappIcon'
import CopyIcon from './CopyIcon'

const {
  FacebookShareButton,
  GooglePlusShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  RedditShareButton,
} = ShareButtons

class Outro extends React.Component {

  constructor(props) {
    super(props)

    this.url = 'https://ram-z.co'
    this.title = 'RAM-z - chef of the robot cuisine'
    this.description = 'Teach a robot chef how to make a grilled ham and cheese sandwich'

    this.state = {
      stars: 0,
    }
  }

  componentDidMount() {
    let tl = new TimelineMax()
    tl.from('.outro', 1, {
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
    tl.staggerFrom('.outro .share svg', 1.75, {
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
        <p>Please consider sharing this game with others</p>
        <FacebookShareButton
          url={this.url}
          title={this.title}
          description={this.description}
          picture={'https://ram-z.co/banner.png'}>
          <FacebookIcon />
        </FacebookShareButton>
        <TwitterShareButton url={this.url} title={this.title}>
          <TwitterIcon />
        </TwitterShareButton>
        <GooglePlusShareButton url={this.url}>
          <GooglePlusIcon />
        </GooglePlusShareButton>
        <LinkedinShareButton
          url={this.url}
          title={this.title}
          windowWidth={750}
          windowHeight={600}>
          <LinkedinIcon />
        </LinkedinShareButton>
        <RedditShareButton
          url={this.url}
          title={this.title}
          windowWidth={660}
          windowHeight={460}>
          <RedditIcon />
        </RedditShareButton>
        <WhatsappShareButton
          url={this.url}
          title={this.title}
          separator=' '>
          <WhatsappIcon />
        </WhatsappShareButton>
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
