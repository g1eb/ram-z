import React from 'react'
import ReactDOM from 'react-dom'
import {TweenMax} from 'gsap'

class Tile extends React.Component {

  componentDidMount() {
    let node = ReactDOM.findDOMNode(this)
    TweenMax.fromTo(node, 0.5, {
      alpha: 0,
    }, {
      alpha: 1,
      delay: Math.random() * 1,
    })
  }

  render() {
    return (
      <g className="tile">
        <rect
          x={this.props.x}
          y={this.props.y}
          width={this.props.width}
          height={this.props.height}
          fill={this.props.fill}
        />
      </g>
    )
  }
}

Tile.defaultProps = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  fill: 'red',
}

export default Tile
