import React from 'react'

import InputField from './InputField'

class Input extends React.Component {

  renderInputFields() {
    return this.props.actions.map((action, i) => {
      return (
        <InputField
          key={i}
          index={i}
          active={i === this.props.activeIndex}
          onSwitch={this.props.switchTo}
          onSubmit={this.props.process} />
      )
    })
  }

  render() {
    return (
      <g className="input">
        <foreignObject x="75" y="400" width="900" height="650">
          <div xmlns="http://www.w3.org/1999/xhtml"
            style={{
              'display': this.props.active ? 'block' : 'none',
              'height': '650px',
              'overflow': 'auto',
              'paddingBottom': '50px',
            }}>
            {this.renderInputFields()}
          </div>
        </foreignObject>
      </g>
    )
  }
}

Input.defaultProps = {
  process: undefined,
  switchTo: undefined,
  actions: [],
  active: false,
  activeIndex: 0,
}

export default Input
