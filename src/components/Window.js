import React from 'react'

class Window extends React.Component {

  componentDidMount() {
    this.props.timeline.fromTo('.window', 0.1, {
      alpha: 0,
    }, {
      alpha: 1,
    })
  }

  render() {
    return (
      <g className="window">
        <rect
          height="350"
          width="495.808846"
          y="0"
          x="1158.923277"
          stroke="#555"
          strokeWidth="10"
          fill="#482816"
        />
        <rect
          height="315"
          width="187.927547"
          y="0"
          x="1194.909403"
          stroke="#555"
          strokeWidth="10"
          fill="#84D3DB"
        />
        <rect
          height="315"
          width="187.927547"
          y="0"
          x="1432.817682"
          stroke="#555"
          strokeWidth="10"
          fill="#84D3DB"
        />
      </g>
    )
  }
}

Window.defaultProps = {
  timeline: undefined,
}

export default Window
