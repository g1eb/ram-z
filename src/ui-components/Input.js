import React from 'react'
import {TweenMax, Back} from 'gsap'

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
  }

  componentWillReceiveProps(nextProps) {
    if ( nextProps.active ) {
      this.showInput()
    } else {
      this.hideInput()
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
      </g>
    )
  }
}

Input.defaultProps = {
  active: false,
  process: undefined,
}

export default Input
