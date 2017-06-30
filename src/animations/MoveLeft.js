import {TimelineMax, Back} from 'gsap'

class MoveLeft {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-left')
  }

  play() {
    this.timeline
      .to('.chef .body', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left+=0.03')
      .to('.chef .head', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left+=0.05')
      .to('.chef .left-hand', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left')
      .to('.chef .right-hand', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left+=0.07')
  }
}

export default MoveLeft
