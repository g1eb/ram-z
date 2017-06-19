import React from 'react'

class Input extends React.Component {

  render() {
    return (
      <g className="input">
        <rect
          id="input-body"
          x="75"
          y="425"
          width="800"
          height="500"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
          fillOpacity="0.75"
        />
        <rect
          id="input-btn"
          x="525"
          y="950"
          width="350"
          height="100"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
          fillOpacity="0.75"
        />
      </g>
    )
  }
}

export default Input
