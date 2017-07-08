import React from 'react'
import {TweenMax, Back} from 'gsap'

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
      </div>
    )
  }
}

Chat.defaultProps = {
  onSubmit: undefined,
  messages: [],
}

export default Chat
