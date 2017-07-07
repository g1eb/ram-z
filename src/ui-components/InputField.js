import React from 'react'

class InputField extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      active: false,
    }
  }

  componentDidMount() {
    if ( this.props.index === this.props.activeIndex ) {
      this.input.focus()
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
    this.props.onSubmit(this.props.index, this.input.value)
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
            'height': `${this.state.active ? 100 : 50}px`,
            'fontSize': `${this.state.active ? 50 : 30}px`,
          }}
          ref={(input) => { this.input = input }}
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
  activeIndex: 0,
  index: 0,
}

export default InputField
