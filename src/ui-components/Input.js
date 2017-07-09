import React from 'react'

import '../styles/input.css'

class Input extends React.Component {

  componentDidMount() {
    this.input.focus()
  }

  handleOnKeyUp(event) {
    if ( event.keyCode === 13 ) {
      this.props.onSubmit(this.props.index, event.target.value)
    }
  }

  handleOnClick(event) {
    this.input.focus()
  }

  handleOnMouseDown() {
    this.props.onSubmit(this.props.index, this.input.innerText)
  }

  render() {
    return (
      <div className="input-group">
        <div className="input" contentEditable
          ref={(input) => { this.input = input }}
          onClick={this.handleOnClick.bind(this)}
          onKeyUp={this.handleOnKeyUp.bind(this)} />
        <div className="button" onMouseDown={this.handleOnMouseDown.bind(this)}>▶</div>
      </div>
    )
  }
}

Input.defaultProps = {
  onSubmit: undefined,
}

export default Input
