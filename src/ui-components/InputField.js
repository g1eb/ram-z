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
      TweenMax.from(this.textInput, 0.5, {
        alpha: 0,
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

  handleOnMouseDown() {
    this.props.onSubmit(this.props.index, this.textInput.value)
  }

  renderButton() {
    if ( this.state.active ) {
      return (
        <button type="button"
          style={{
            'height': `${this.state.active ? 100 : 50}px`,
            'fontSize': `${this.state.active ? 50 : 30}px`,
          }}
          onMouseDown={this.handleOnMouseDown.bind(this)}>▶</button>
      )
    }
  }

  render() {
    return (
      <div>
        <input type="text"
          style={{
            'width': `${this.state.active ? 85 : 100}%`,
            'height': `${this.state.active ? 100 : 50}px`,
            'fontSize': `${this.state.active ? 50 : 30}px`,
          }}
          ref={(input) => { this.textInput = input }}
          onKeyUp={this.handleOnKeyUp.bind(this)}
          onFocus={this.handleOnFocus.bind(this)}
          onBlur={this.handleOnBlur.bind(this)} />
          {this.renderButton()}
      </div>
    )
  }
}

InputField.defaultProps = {
  onSubmit: undefined,
  action: '',
  index: 0,
}

export default InputField
