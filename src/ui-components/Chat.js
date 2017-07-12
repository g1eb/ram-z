import React from 'react'
import {TweenMax, Back} from 'gsap'

import Output from './Output'
import Input from './Input'
import Indicator from './Indicator'

import '../styles/chat.css'

class Chat extends React.Component {

  componentDidMount() {
    TweenMax.from('.chat', 1, {
      alpha: 0,
      x: -500,
      ease: Back.easeOut,
    })
  }

  renderIndicator() {
    if ( this.props.processing ) {
      return <Indicator />
    }
  }

  render() {
    return (
      <div className="chat">
        <Output messages={this.props.messages} />
        <Input onSubmit={this.props.onNewMessage} />
        { this.renderIndicator() }
      </div>
    )
  }
}

Chat.defaultProps = {
  onNewMessage: undefined,
  processing: false,
  messages: [],
}

export default Chat
