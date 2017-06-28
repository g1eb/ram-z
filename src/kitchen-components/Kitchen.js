import React from 'react'
import {TimelineMax} from 'gsap'

import Wall from './Wall'
import Floor from './Floor'
import Window from './Window'
import Clock from './Clock'
import Cabinets from './Cabinets'
import Oven from './Oven'
import Counter from './Counter'
import Sink from './Sink'
import Stove from './Stove'
import Hood from './Hood'
import Board from './Board'
import Jar from './Jar'
import Plant from './Plant'
import Knives from './Knives'
import FruitBowl from './FruitBowl'
import SaltShaker from './SaltShaker'
import PepperShaker from './PepperShaker'
import Mixer from './Mixer'
import Pestle from './Pestle'
import Pepper from './Pepper'
import Bottle from './Bottle'
import Oil from './Oil'
import Pot from './Pot'
import EspressoMaker from './EspressoMaker'
import CuttingBoard from './CuttingBoard'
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
import Grill from './Grill'

class Kitchen extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-kitchen')
  }

  render() {
    return (
      <g className="kitchen">
        <Wall />
        <Floor />
        <Window timeline={this.timeline} />
        <Clock timeline={this.timeline} />
        <Cabinets />
        <Oven />
        <Counter />
        <Sink />
        <Stove />
        <Hood />
        <Board />
        <Jar />
        <Plant />
        <Knives />
        <FruitBowl />
        <SaltShaker />
        <PepperShaker />
        <Mixer />
        <Pestle />
        <Pepper />
        <Bottle />
        <Oil />
        <Pot />
        <EspressoMaker />
        <CuttingBoard />
        <Placemat />
        <Plate />
        <Knife />
        <Fork />
        <Platter />
        <CheeseSlicer />
        <CheeseWedge />
        <Cheese />
        <Ham />
        <Grill />
        <Bread />
      </g>
    )
  }
}

export default Kitchen
