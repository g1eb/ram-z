import React from 'react'

class SandwichHamSlice extends React.Component {

  render() {
    const yPos = 10 + (this.props.count % 3) * 20 - ((this.props.layer - 1) * 10)
    return (
      <g className="ham-slice" transform={`translate(16, ${yPos})`}>
        <ellipse fill="#E28E8E" cx="34" cy="21" rx="34" ry="20"></ellipse>
        <ellipse fill="#FBABAB" cx="34" cy="20" rx="34" ry="20"></ellipse>
        <path d="M34,40 C15.2223185,40 0,31.045695 0,20 C0,8.954305 15.2223185,0 34,0 C52.7776815,0 68,8.954305 68,20 C68,31.045695 52.7776815,40 34,40 Z M34,39 C52.2253967,39 67,30.4934102 67,20 C67,9.50658975 52.2253967,1 34,1 C15.7746033,1 1,9.50658975 1,20 C1,30.4934102 15.7746033,39 34,39 Z" fill="#FDD5D5"></path>
        <ellipse fill="#FDD5D5" opacity="0.75" cx="21.5" cy="20.5" rx="12.5" ry="7.5"></ellipse>
      </g>
    )
  }
}

SandwichHamSlice.defaultProps = {
  count: 0,
  layer: 0,
}

export default SandwichHamSlice
