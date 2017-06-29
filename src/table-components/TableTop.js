import React from 'react'
import {Power2} from 'gsap'

class TableTop extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.table-top', 1, {
        alpha: 0,
        y: 1080,
        ease: Power2.easeOut,
      }, 'enter-table')
  }

  render() {
    return (
      <g className="table-top" transform="translate(672 880)">
        <polygon fill="#CCCCCC" points="178 0 1248 0 1248 200 0.0643896538 200"></polygon>
        <polygon fill="#EAEAEA" points="181 5 1248 5 1248 200 7.06438965 200"></polygon>
      </g>
    )
  }
}

TableTop.defaultProps = {
  timeline: undefined,
}

export default TableTop
