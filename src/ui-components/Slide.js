import React from 'react'
import {ShareButtons} from 'react-share'
import {TimelineMax, Back, Linear, Power2} from 'gsap'

import '../styles/slide.css'
import logo from '../images/logo.png'

class Slide extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax()
    tl.from('.slide', 1, {
      alpha: 0,
      y: 1080,
      ease: Back.easeOut,
    })
    tl.to('.slide', 1, {
      left: '0',
      right: '0',
      transformOrigin: '50% 50%',
      ease: Power2.easeOut,
    })
    tl.staggerFrom('.slide .content p', 1, {
      alpha: 0,
      ease: Power2.easeOut,
    }, 0.15)
  }

  renderTitle() {
    return (
      <div className="content">
        <p>Effects of asking questions in conversational user interfaces</p>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <p>August 2017</p>
        <p>Gleb Satyukov</p>
        <p>Media Technology</p>
        <p>Leiden University</p>
        <br/>
        <br/>
        <p>Thesis advisors: Bas Haring and Fenna Poletiek</p>
      </div>
    )
  }

  renderIntro() {
    return (
      <div className="content">
        <p>Introduction</p>
      </div>
    )
  }

  renderSlide() {
    switch ( this.props.slide ) {
      case 1:
        return this.renderIntro()
      default:
        return this.renderTitle()
    }
  }

  render() {
    return (
      <div className="slide">
        { this.renderSlide() }
        <img src={logo} className="logo" />
      </div>
    )
  }
}

Slide.defaultProps = {
  slide: 0,
}

export default Slide
