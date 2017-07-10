import React from 'react'
import {TweenMax, Power2} from 'gsap'

import '../styles/message.css'

class Message extends React.Component {

  componentDidMount() {
    TweenMax.from('.message', 1, {
      y: 250,
      ease: Power2.easeOut,
    })
  }

  render() {
    return (
      <div className='message' ref={(div) => { this.message = div }}>
        <div className={this.props.message.author}>
          <p>{this.props.message.text}</p>
        </div>
      </div>
    )
  }
}

Message.defaultProps = {
  message: undefined,
}

export default Message
