import {TimelineMax, Back} from 'gsap'

class MoveDown {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-down')
  }

  play() {
    this.timeline
      .to('.chef .body', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down')
      .to('.chef .head', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down+=0.03')
      .to('.chef .left-hand', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down+=0.05')
      .to('.chef .right-hand', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down+=0.07')
  }
}

export default MoveDown
