import React from 'react'
import {TweenMax, Back, SteppedEase} from 'gsap'

class Chat extends React.Component {

  componentDidMount() {
    TweenMax.from('.chat', 0.5, {
      alpha: 0,
      x: -500,
      ease: Back.easeOut,
    }, '+=0.25')

    TweenMax.staggerFrom('.chat text', 0.25, {
      autoAlpha: 0,
      ease: SteppedEase.config(0.1),
    }, 0.1)
  }

  componentWillReceiveProps(nextProps) {
    this.update = nextProps.text !== this.props.text
  }

  componentDidUpdate() {
    if ( this.update ) {
      TweenMax.staggerFrom('.chat text', 0.25, {
        autoAlpha: 0,
        ease: SteppedEase.config(0.1),
      }, 0.1)
      this.update = false
    }
  }

  renderText() {
    return this.props.text.split('').map((s, i) => {
      return <text
        key={i}
        x={275 + 55*i}
        y="300"
        fill="#555"
        fontSize="100"
        fontFamily="monospace">
        {s}
      </text>
    })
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
        {this.renderText()}
      </g>
    )
  }
}

Chat.defaultProps = {
  text: '',
}

export default Chat
