import React from 'react'
import {TimelineMax, Back, Power2} from 'gsap'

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
  }

  render() {
    return (
      <div className="outro">
        <div className="text">
          <p>Thank you {this.props.player}!</p>
          <img src={logo} alt="Leiden University"/>
        </div>
      </div>
    )
  }
}

Outro.defaultProps = {
  player: '',
}

export default Outro
