import {TimelineMax, Back} from 'gsap'

class MoveLeft {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-left')
      .to('.chef .body', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left')
      .to('.chef .head', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left')
      .to('.chef .left-hand', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left')
      .to('.chef .right-hand', 0.5, {
        x: '-=100',
        ease: Back.easeOut,
      }, 'action-move-left')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveLeft
