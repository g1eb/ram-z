import {TimelineMax, Back} from 'gsap'

class MoveLeft {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-left')
  }

  play() {
    this.timeline
      .to('.chef', 0.5, {
        x: '-=250',
        ease: Back.easeOut,
      }, 'action-move-left')
  }
}

export default MoveLeft
