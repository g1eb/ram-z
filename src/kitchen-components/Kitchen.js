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

class Kitchen extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-kitchen')
  }

  render() {
    return (
      <g className="kitchen">
        <Wall timeline={this.timeline} />
        <Floor timeline={this.timeline} />
        <Window timeline={this.timeline} />
        <Clock timeline={this.timeline} />
        <Cabinets timeline={this.timeline} />
        <Oven timeline={this.timeline} />
        <Counter timeline={this.timeline} />
        <Sink timeline={this.timeline} />
        <Stove timeline={this.timeline} />
        <Hood timeline={this.timeline} />
        <Board timeline={this.timeline} />
        <Jar timeline={this.timeline} />
        <Plant timeline={this.timeline} />
        <Knives timeline={this.timeline} />
        <FruitBowl timeline={this.timeline} />
        <SaltShaker timeline={this.timeline} />
        <PepperShaker timeline={this.timeline} />
        <Mixer timeline={this.timeline} />
        <Pestle timeline={this.timeline} />
        <Pepper timeline={this.timeline} />
        <Bottle timeline={this.timeline} />
        <Oil timeline={this.timeline} />
        <Pot timeline={this.timeline} />
        <EspressoMaker timeline={this.timeline} />
        <CuttingBoard timeline={this.timeline} />
      </g>
    )
  }
}

export default Kitchen
