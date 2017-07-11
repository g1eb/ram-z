import React from 'react'

import '../styles/input.css'

class Input extends React.Component {

  componentDidMount() {
    this.input.focus()
  }

  handleOnKeyDown(event) {
    if ( event.keyCode === 13 ) {
      if ( !!event.target.value ) {
        this.props.onSubmit(this.props.index, event.target.value)
        event.target.value = ''
      }
    }
  }

  handleOnClick() {
    if ( !!this.input.value ) {
      this.props.onSubmit(this.props.index, this.input.value)
      this.input.value = ''
      this.input.focus()
    }
  }

  render() {
    return (
      <div className="input">
        <input type="text"
          tabIndex="1"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          ref={(input) => { this.input = input }}
          onKeyDown={this.handleOnKeyDown.bind(this)} />
        <button tabIndex="2" onClick={this.handleOnClick.bind(this)}>▶</button>
      </div>
    )
  }
}

Input.defaultProps = {
  onSubmit: undefined,
}

export default Input
