import {TimelineMax, Back} from 'gsap'

class MoveRight {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-right')
  }

  play() {
    this.timeline
      .to('.chef', 0.5, {
        x: '+=250',
        ease: Back.easeOut,
      }, 'action-move-right')
  }
}

export default MoveRight
