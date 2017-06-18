import React from 'react'

class Knife extends React.Component {

  componentDidMount() {
    this.props.timeline.fromTo('.knife', 0.1, {
      alpha: 0,
    }, {
      alpha: 1,
    })
  }

  render() {
    return (
      <g className="knife">
        <path
          d="m1245.126323,879.87743l10.73563,0l0,74.971092c22.105949,0.965786 23.690903,29.209478 0.250256,74.971092l-10.985886,0l0,-149.942184z"
          strokeWidth="5"
          stroke="#555"
          fill="#DDDDDD"
        />
      </g>
    )
  }
}

Knife.defaultProps = {
  timeline: undefined,
}

export default Knife
