import React from 'react'
import {TimelineMax, TweenMax, Back, SteppedEase} from 'gsap'

class Chat extends React.Component {

  constructor(props) {
    super(props)
    this.timeline = new TimelineMax()
    this.timeline.add('enter-chat')
  }

  componentDidMount() {
    this.timeline
      .from('.chat', 0.5, {
        alpha: 0,
        x: -500,
        ease: Back.easeOut,
      }, 'enter-chat+=5')

    this.animate()
  }

  componentWillReceiveProps(nextProps) {
    this.update = nextProps.text !== this.props.text
  }

  componentDidUpdate() {
    if ( this.update ) {
      this.animate()
      this.update = false
    }
  }

  animate() {
    TweenMax.staggerFrom('.chat text', 0.5, {
      autoAlpha: 0,
      ease: SteppedEase.config(0.05),
    }, 0.05)
  }

  renderText() {
    return this.props.text.split('').map((s, i, arr) => {
      return <text
        key={i}
        x={275 + 30 * (i - (27 * Math.floor(i / 27))) }
        y={200 + (55 * (3 - Math.ceil(arr.length / 27))) + 75 * Math.floor(i / 27)}
        fill="#555"
        fontSize="50"
        fontFamily="monospace">
        {s}
      </text>
    })
  }

  getDimensions() {
    let arr = this.props.text.split('')
    let yPos = 135 + (50 * (3 - Math.ceil(arr.length / 27)))
    let height = 150 + (70 * Math.ceil(arr.length / 27))
    return `M225 ${yPos}h900v${height}l-${height-50}-100H225V${yPos}z`
  }

  render() {
    return (
      <g className="chat">
        <path
          fill="#fff"
          fillOpacity="0.75"
          stroke="#555"
          strokeWidth="2"
          opacity={!!this.props.text ? 1 : 0}
          d={this.getDimensions()}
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
