import React from 'react'
import {TimelineMax, Back} from 'gsap'

import '../styles/tooltip.css'

class Tooltip extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax()
    tl.from('.tooltip', 0.5, {
      alpha: 0,
      y: 100,
      ease: Back.easeOut,
    })
  }

  renderTitle() {
    if ( this.props.item === 'sandwich' ) {
      return 'Sandwich'
    }
    if ( this.props.item === 'cheese' ) {
      return 'Cheese (Gouda)'
    }
    if ( this.props.item === 'ham' ) {
      return 'Ham'
    }
    if ( this.props.item === 'bread' ) {
      return 'Bread'
    }
    if ( this.props.item === 'ham-slices' ) {
      return 'Ham slices'
    }
    if ( this.props.item === 'cheese-slices' ) {
      return 'Cheese slices'
    }
    if ( this.props.item === 'cheese-wedge' ) {
      return 'Cheese wedge'
    }
    if ( this.props.item === 'cheese-slicer' ) {
      return 'Cheese slicer'
    }
    if ( this.props.item === 'knife' ) {
      return 'Knife'
    }
    if ( this.props.item === 'fork' ) {
      return 'Fork'
    }
    if ( this.props.item === 'plate' ) {
      return 'Plate'
    }
    if ( this.props.item === 'grill' ) {
      return 'Grill'
    }
  }

  renderDescription() {
    if ( this.props.item === 'sandwich' ) {
      return 'Mmmmm, looks delicious!'
    }
    if ( this.props.item === 'cheese' ) {
      return 'This is an essential ingredient of any grilled cheese sandwich'
    }
    if ( this.props.item === 'ham' ) {
      return 'Put ham on your sandwich to make a cheese and ham sandwich.'
    }
    if ( this.props.item === 'bread' ) {
      return 'Bread is used to form outer layers of the sandwich.'
    }
    if ( this.props.item === 'ham-slices' ) {
      return 'Take as many ham slices as you like.'
    }
    if ( this.props.item === 'cheese-slices' ) {
      return 'Looks like theese are already sliced, awesome!'
    }
    if ( this.props.item === 'cheese-wedge' ) {
      return 'A smaller wedge of cheese, this is a convenient size for slicing.'
    }
    if ( this.props.item === 'cheese-slicer' ) {
      return 'This tool can be used to slice the cheese.'
    }
    if ( this.props.item === 'knife' ) {
      return 'Knife can be used to cut your sandwich.'
    }
    if ( this.props.item === 'fork' ) {
      return 'Fork can be used to hold the sandwich.'
    }
    if ( this.props.item === 'plate' ) {
      return 'Perfect place to assemble your sandwich.'
    }
    if ( this.props.item === 'grill' ) {
      return 'Put sandwich on the grill to toast it, don\'t leave it there too long, though.'
    }
  }

  render() {
    return (
      <div className={'tooltip ' + this.props.item}>
        <div className='title'>{this.renderTitle()}</div>
        <div className='description'>{this.renderDescription()}</div>
      </div>
    )
  }
}

Tooltip.defaultProps = {
  item: '',
}

export default Tooltip
