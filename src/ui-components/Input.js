import React from 'react'
import {TweenMax, Back, Power2} from 'gsap'

class Input extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      value: '',
    }
  }

  componentDidMount() {
    TweenMax.set('.input-body', {
      autoAlpha: 0,
      x: -500,
    })
    TweenMax.set('.input-btn', {
      autoAlpha: 0,
      x: -250,
    })
  }

  componentWillReceiveProps(nextProps) {
    if ( nextProps.active ) {
      this.showInput()
      this.showInputBtn()
    } else {
      this.hideInput()
      this.hideInputBtn()
    }
  }

  componentDidUpdate() {
    let inputLength = this.state.value.split(/\n/).length
    if ( inputLength === 1 ) {
      this.hideInputBtn()
    } else if ( this.dirty && this.props.active && inputLength === 2 ) {
      this.showInputBtn()
    }
  }

  showInput() {
    TweenMax.to('.input-body', 0.5, {
      autoAlpha: 1,
      x: 0,
      ease: Back.easeOut,
      onComplete: () => {
        this.textInput.focus()
      },
    })
  }

  hideInput() {
    TweenMax.to('.input-body', 0.5, {
      autoAlpha: 0,
      x: -500,
      ease: Back.easeOut,
    })
  }

  showInputBtn() {
    TweenMax.to('.input-btn', 0.5, {
      autoAlpha: 1,
      x: 0,
      ease: Back.easeOut,
    })
  }

  hideInputBtn() {
    TweenMax.to('.input-btn', 0.5, {
      autoAlpha: 0,
      x: -250,
      ease: Back.easeOut,
    })
  }

  handleOnKeyUp(event) {
    this.setState({
      value: event.target.value,
    })
    if ( event.keyCode === 13 ) {
      this.props.process(this.state.value)
      if ( !this.dirty ) {
        this.setState({
          value: '',
        })
        event.target.value = ''
        this.dirty = true
      }
    }
  }

  handleOnClick() {
    this.props.process(this.state.value)
    this.props.play()
  }

  handleOnMouseEnter(event) {
    TweenMax.to(event.target, 0.5, {
      attr: {
        fill: '#90ee90',
      },
      ease: Power2.easeOut,
    })
  }

  handleOnMouseLeave(event) {
    TweenMax.to(event.target, 0.5, {
      attr: {
        fill: '#ffffff',
      },
      ease: Power2.easeOut,
    })
  }

  render() {
    return (
      <g className="input">
        <g className="input-body">
          <rect
            x="75"
            y="425"
            width="800"
            height={55 + (55 * this.state.value.split(/\n/).length)}
            stroke="#555"
            strokeWidth="2"
            fill="#ffffff"
            fillOpacity="0.75"
          />
          <foreignObject x="100" y="450" width="750" height="450">
            <div xmlns="http://www.w3.org/1999/xhtml">
              <textarea type="text"
                style={{
                  'width': '750px',
                  'height': 61 * this.state.value.split(/\n/).length + 'px',
                  'color': '#555',
                  'fontSize': '50px',
                  'fontFamily': 'Ubuntu',
                  'background': 'transparent',
                  'outline': 'none',
                  'border': 'none',
                }}
                ref={(input) => { this.textInput = input }}
                onKeyUp={this.handleOnKeyUp.bind(this)} />
            </div>
          </foreignObject>
        </g>
        <g className="input-btn">
          <rect
            id="input-btn"
            style={{'cursor': 'pointer'}}
            x="525"
            y={525 + (55 * this.state.value.split(/\n/).length)}
            width="350"
            height="100"
            stroke="#555"
            strokeWidth="2"
            fill="#ffffff"
            fillOpacity="0.75"
            onClick={this.handleOnClick.bind(this)}
            onMouseEnter={this.handleOnMouseEnter}
            onMouseLeave={this.handleOnMouseLeave}
          />
          <text
            style={{'pointerEvents': 'none'}}
            x="625"
            y={600 + (55 * this.state.value.split(/\n/).length)}
            fill="#555"
            fontSize="75">
            Play
          </text>
        </g>
      </g>
    )
  }
}

Input.defaultProps = {
  active: false,
  process: undefined,
  play: undefined,
}

export default Input
