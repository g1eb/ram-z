import React from 'react'
import {TweenMax, Back} from 'gsap'

class Chat extends React.Component {

  componentDidMount() {
    TweenMax.from('.chat', 0.5, {
      alpha: 0,
      x: -500,
      ease: Back.easeOut,
    }, '+=0.25')
  }

  render() {
    return (
      <g className="chat">
        <path
          fill="#fff"
          fillOpacity="0.75"
          stroke="#555"
          strokeWidth="5"
          d="M218.097423 137.316293h907.707642v349.18249l-221.4702-100.165354H218.097423V137.316293z"
        />
        <text
          x="300"
          y="300"
          fill="#555"
          fontSize="100">
          {this.props.text}
        </text>
      </g>
    )
  }
}

Chat.defaultProps = {
  text: '',
}

export default Chat
