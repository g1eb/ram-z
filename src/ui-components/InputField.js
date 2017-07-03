import React from 'react'
import {TweenMax, Back} from 'gsap'

class InputField extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      active: true,
    }
  }

  componentDidMount() {
    if ( !this.props.action ) {
      TweenMax.from('.input-body', 0.5, {
        alpha: 0,
        x: -500,
        ease: Back.easeOut,
        onComplete: () => {
          this.textInput.focus()
        },
      })
    }
  }

  handleOnKeyUp(event) {
    if ( event.keyCode === 13 ) {
      this.props.onSubmit(this.props.index, event.target.value)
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
      <input type="text"
        style={{
          'width': '750px',
          'height': `${this.state.active ? 100 : 50}px`,
          'color': '#555',
          'fontSize': `${this.state.active ? 50 : 30}px`,
          'fontFamily': 'Ubuntu',
          'background': 'transparent',
          'outline': 'none',
          'border': 'none',
        }}
        ref={(input) => { this.textInput = input }}
        onKeyUp={this.handleOnKeyUp.bind(this)}
        onFocus={this.handleOnFocus.bind(this)}
        onBlur={this.handleOnBlur.bind(this)} />
    )
  }
}

InputField.defaultProps = {
  onSubmit: undefined,
  action: '',
  index: 0,
}

export default InputField
