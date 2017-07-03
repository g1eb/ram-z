import React from 'react'
import {TweenMax, Back} from 'gsap'

class Input extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      active: true,
    }
  }

  componentDidMount() {
    TweenMax.from('.input-body', 0.5, {
      alpha: 0,
      x: -500,
      ease: Back.easeOut,
      onComplete: () => {
        this.textInput.focus()
      },
    })
  }

  handleOnKeyUp(event) {
    if ( event.keyCode === 13 ) {
      this.props.onSubmit(event.target.value)
    }
  }

  handleOnFocus(event) {
    this.setState({
      active: true,
    })
  }

  handleOnBlur(event) {
    this.setState({
      active: false,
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
            height="115"
            stroke="#555"
            strokeWidth="2"
            fill="#ffffff"
            fillOpacity="0.75"
          />
          <foreignObject x="100" y="450" width="750" height="450">
            <div xmlns="http://www.w3.org/1999/xhtml">
              <input type="text"
                style={{
                  'width': '750px',
                  'height': '61px',
                  'color': '#555',
                  'fontSize': '50px',
                  'fontFamily': 'Ubuntu',
                  'background': 'transparent',
                  'outline': 'none',
                  'border': 'none',
                }}
                ref={(input) => { this.textInput = input }}
                onKeyUp={this.handleOnKeyUp.bind(this)}
                onFocus={this.handleOnFocus.bind(this)}
                onBlur={this.handleOnBlur.bind(this)} />
            </div>
          </foreignObject>
        </g>
      </g>
    )
  }
}

Input.defaultProps = {
  onSubmit: undefined,
}

export default Input
