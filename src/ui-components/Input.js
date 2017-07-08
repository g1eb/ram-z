import React from 'react'

import '../styles/input-field.css'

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
      <g className="input">
        <foreignObject x="75" y="400" width="900" height="100">
          <div className="input-group" xmlns="http://www.w3.org/1999/xhtml">
            <div className="input" contentEditable
              ref={(input) => { this.input = input }}
              onClick={this.handleOnClick.bind(this)}
              onKeyUp={this.handleOnKeyUp.bind(this)} />
            <div className="button" onMouseDown={this.handleOnMouseDown.bind(this)}>▶</div>
          </div>
        </foreignObject>
      </g>
    )
  }
}

Input.defaultProps = {
  onSubmit: undefined,
}

export default Input
