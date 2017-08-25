import React from 'react'
import {TimelineMax, Back, Power2} from 'gsap'

import '../styles/slide.css'
import logo from '../images/logo.png'
import chatbot from '../images/chatbot.png'
import hal from '../images/hal.jpg'
import jarvis from '../images/jarvis.png'
import her from '../images/her.jpg'
import xiaoice from '../images/xiaoice.jpg'
import xiaoice2 from '../images/xiaoice2.jpg'
import rinna from '../images/rinna.png'
import ga from '../images/google_assistant.gif'
import officebot from '../images/officebot.png'
import meekan from '../images/meekan.gif'
import rayban from '../images/rayban.gif'
import tay from '../images/tay.jpg'
import ga2 from '../images/google_assistant.png'
import showmenu from '../images/showthemenu.png'
import poncho from '../images/poncho.jpeg'
import klm from '../images/klm.mp4'
import eliza from '../images/eliza.png'
import rubber_ducking from '../images/rubber_ducking.jpg'
import rubberduckstore from '../images/rubberduckstore.jpg'
import pbj from '../images/pbj.jpg'
import grilledcheese from '../images/grilledcheese.jpg'
import chef from '../images/chef.png'
import codepen from '../images/codepen.gif'
import screenshot_v1 from '../images/screenshot_v1.png'
import screenshot_final from '../images/screenshot_final.png'
import flyer from '../images/flyer.png'
import unboxing from '../images/unboxing.gif'
import flyers1 from '../images/flyers1.jpg'
import flyers2 from '../images/flyers2.jpg'
import participants from '../images/participants.png'
import hist_raw from '../images/hist_raw.png'
import hist_norm from '../images/hist_norm.png'
import sample_variance from '../images/sample_variance.png'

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

  renderImage(title, image, style) {
    return (
      <div className="content">
        <p>{title}</p>
        <img src={image} style={style} alt="" />
      </div>
    )
  }

  renderChatbot() {
    return (
      <div className="content">
        <p>Conversational user interfaces</p>
        <img src={chatbot} alt="" />
      </div>
    )
  }

  renderResults() {
    return (
      <div className="content">
        <p>Participants</p>
        <br/>
        <p>Total of 434 registered participants</p>
        <p>423 unique trials (103 dropped out)</p>
        <p>186 finished trials (134 unfinied)</p>
        <br/>
        <img src={participants} alt="" />
      </div>
    )
  }

  renderSlide() {
    switch ( this.props.slide ) {
      case 1:
        return this.renderImage('HAL 9000', hal)
      case 2:
        return this.renderImage('Jarvis', jarvis)
      case 3:
        return this.renderImage('Her', her, {width: '70%'})
      case 4:
        return this.renderChatbot()
      case 5:
        return this.renderImage('Xiaoice', xiaoice)
      case 6:
        return this.renderImage('Xiaoice', xiaoice2)
      case 7:
        return this.renderImage('Rinna', rinna)
      case 8:
        return this.renderImage('Google Assistant', ga, {width: '65%'})
      case 9:
        return this.renderImage('Office Bot', officebot)
      case 10:
        return this.renderImage('Meekan', meekan, {width: '60%'})
      case 11:
        return this.renderImage('Rayban', rayban, {width: '60%'})
      case 12:
        return this.renderImage('Tay', tay, {width: '70%'})
      case 13:
        return this.renderImage('Google Assistant', ga2, {width: '50%'})
      case 14:
        return this.renderImage('Menu', showmenu)
      case 15:
        return this.renderImage('Poncho', poncho, {width: '35%'})
      case 16:
        return this.renderImage('KLM emoji bot', klm, {width: '35%'})
      case 17:
        return this.renderChatbot()
      case 18:
        return this.renderImage('Eliza', eliza)
      case 19:
        return this.renderImage('Rubber duck debugging', rubber_ducking, {width: '45%'})
      case 20:
        return this.renderImage('Rubber duck store', rubberduckstore)
      case 21:
        return this.renderImage('Peanut butter & jelly', pbj)
      case 22:
        return this.renderImage('Grilled ham and cheese', grilledcheese)
      case 23:
        return this.renderImage('RAM-z', chef, {width: '45%'})
      case 24:
        return this.renderImage('Development', screenshot_v1)
      case 25:
        return this.renderImage('Development', codepen, {width: '70%'})
      case 26:
        return this.renderImage('Development', screenshot_final)
      case 27:
        return this.renderImage('Recruitment', flyer)
      case 28:
        return this.renderImage('Recruitment', unboxing, {width: '70%'})
      case 29:
        return this.renderImage('Recruitment', flyers1)
      case 30:
        return this.renderImage('Recruitment', flyers2)
      case 31:
        return this.renderChatbot()
      case 32:
        return this.renderResults()
      case 33:
        return this.renderImage('Frequency distributions (number of messages)', hist_raw)
      case 34:
        return this.renderImage('Frequency distributions (normalized data)', hist_norm)
      case 35:
        return this.renderImage('Sample variance', sample_variance, {width: '70%'})
      case 36:
        return this.renderChatbot()
      default:
        return this.renderTitle()
    }
  }

  render() {
    return (
      <div className="slide">
        { this.renderSlide() }
        <img src={logo} className="logo" alt="" />
      </div>
    )
  }
}

Slide.defaultProps = {
  slide: 0,
}

export default Slide
