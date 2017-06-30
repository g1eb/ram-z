import {TimelineMax, Back} from 'gsap'

class MoveUp {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-up')
  }

  play() {
    this.timeline
      .to('.chef', 0.5, {
        y: '-=100',
        ease: Back.easeOut,
      }, 'action-move-up')
  }
}

export default MoveUp
