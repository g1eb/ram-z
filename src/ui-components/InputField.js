import React from 'react'

class InputField extends React.Component {

  componentDidMount() {
    if ( this.props.active ) {
      this.input.focus()
    }
  }

  componentDidUpdate() {
    if ( this.props.active ) {
      this.input.focus()
    }
  }

  handleOnKeyUp(event) {
    if ( event.keyCode === 13 ) {
      this.props.onSubmit(this.props.index, event.target.value)
    }
    if ( event.keyCode === 38 ) {
      this.props.onSwitch(this.props.index - 1)
    }
    if ( event.keyCode === 40 ) {
      this.props.onSwitch(this.props.index + 1)
    }
  }

  handleOnMouseDown() {
    this.props.onSubmit(this.props.index, this.input.value)
  }

  renderButton() {
    if ( this.props.active ) {
      return (
        <button type="button"
          onMouseDown={this.handleOnMouseDown.bind(this)}>▶</button>
      )
    }
  }

  render() {
    return (
      <div className="input-field">
        <span className="line-number"
          style={{
            'height': `${ this.props.active ? 75 : 50}px`,
            'fontSize': `${ this.props.active ? 40 : 30}px`,
            'lineHeight': `${ this.props.active ? 40 : 30}px`,
            'padding': `${ this.props.active ? 20 : 15}px 15px`,
          }}>
          {this.props.index}
        </span>
        <input type="text"
          style={{
            'height': `${ this.props.active ? 75 : 50}px`,
            'fontSize': `${ this.props.active ? 40 : 30}px`,
            'lineHeight': `${ this.props.active ? 40 : 30}px`,
          }}
          ref={(input) => { this.input = input }}
          onClick={() => this.props.onSwitch(this.props.index)}
          onKeyUp={this.handleOnKeyUp.bind(this)} />
          {this.renderButton()}
      </div>
    )
  }
}

InputField.defaultProps = {
  onSubmit: undefined,
  onSwitch: undefined,
  active: false,
  index: 0,
}

export default InputField
