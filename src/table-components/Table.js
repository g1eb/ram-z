import React from 'react'
import {TimelineMax} from 'gsap'

import TableTop from './TableTop'
import Grill from './Grill'
import Placemat from './Placemat'
import Plate from './Plate'
import Knife from './Knife'
import Fork from './Fork'
import Platter from './Platter'
import CheeseSlicer from './CheeseSlicer'
import CheeseWedge from './CheeseWedge'
import Cheese from './Cheese'
import Ham from './Ham'
import Bread from './Bread'
import Sandwich from './Sandwich'
import GrilledSandwich from './GrilledSandwich'
import BreadSlice from './BreadSlice'
import CheeseSlice from './CheeseSlice'
import HamSlice from './HamSlice'

class Table extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-table')
  }

  render() {
    return (
      <g className="table">
        <TableTop timeline={this.timeline} />
        <Grill timeline={this.timeline} />
        <Placemat timeline={this.timeline} />
        <Plate timeline={this.timeline} />
        <Knife timeline={this.timeline} />
        <Fork timeline={this.timeline} />
        <CheeseSlicer timeline={this.timeline} />
        <CheeseWedge timeline={this.timeline} />
        <Cheese timeline={this.timeline} />
        <Ham timeline={this.timeline} />
        <Platter timeline={this.timeline} />
        <Bread timeline={this.timeline} />
        <Sandwich
          timeline={this.timeline}
          breadSlices={this.props.breadSlices}
          cheeseSlices={this.props.cheeseSlices}
          hamSlices={this.props.hamSlices} />
        <GrilledSandwich timeline={this.timeline} />
        <BreadSlice />
        <CheeseSlice />
        <HamSlice />
      </g>
    )
  }
}

Table.defaultProps = {
  cheeseSlices: 0,
  hamSlices: 0,
  breadSlices: 0,
}

export default Table
