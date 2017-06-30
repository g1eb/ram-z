import {TimelineMax, Back} from 'gsap'

class MoveDown {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-down')
  }

  play() {
    this.timeline
      .to('.chef', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down')
  }
}

export default MoveDown
