import React from 'react'
import {TweenMax, Back} from 'gsap'

import Output from './Output'
import Input from './Input'

import '../styles/chat.css'

class Chat extends React.Component {

  componentDidMount() {
    TweenMax.from('.chat', 1, {
      alpha: 0,
      x: -500,
      ease: Back.easeOut,
    })
  }


  render() {
    return (
      <div className="chat">
        <Output
          messages={this.props.messages}
          processing={this.props.processing} />
        <Input onSubmit={this.props.onNewMessage} />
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
