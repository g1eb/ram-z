import React from 'react'

class InputField extends React.Component {

  componentDidMount() {
    if ( this.props.index === this.props.activeIndex ) {
      this.input.focus()
    }
  }

  componentDidUpdate() {
    if ( this.props.index === this.props.activeIndex ) {
      this.input.focus()
    }
  }

  handleOnKeyUp(event) {
    if ( event.keyCode === 13 ) {
      this.props.onSubmit(this.props.index, event.target.value)
    }
  }

  handleOnMouseDown() {
    this.props.onSubmit(this.props.index, this.input.value)
  }

  renderButton() {
    if ( this.props.index === this.props.activeIndex ) {
      return (
        <button type="button"
          onMouseDown={this.handleOnMouseDown.bind(this)}>▶</button>
      )
    }
  }

  render() {
    return (
      <div>
        <input type="text"
          style={{
            'height': `${this.props.index === this.props.activeIndex ? 100 : 50}px`,
            'fontSize': `${this.props.index === this.props.activeIndex ? 50 : 30}px`,
          }}
          ref={(input) => { this.input = input }}
          onKeyUp={this.handleOnKeyUp.bind(this)} />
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
