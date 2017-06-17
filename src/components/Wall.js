import React from 'react'

import Tile from './Tile'

class Wall extends React.Component {

  getTiles() {
    let tiles = []
    let size = window.innerWidth / 12
    let rows = window.innerHeight / size
    let columns = window.innerWidth / size

    let i = 0
    while ( i <= rows ) {
      let j = 0
      while ( j <= columns ) {
        tiles.push(
          <Tile
            key={`r${i}-c${j}`}
            x={size * j}
            y={size * i}
            width={size}
            height={size}
            fill="coral"
          />
        )
        j++
      }
      i++
    }

    return tiles
  }

  render() {
    return (
      <g className="wall">
        {this.getTiles()}
      </g>
    )
  }
}

export default Wall
