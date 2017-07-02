import {TimelineMax, Back} from 'gsap'

class MoveDown {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-down')
      .to('.chef .body', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down')
      .to('.chef .head', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down')
      .to('.chef .left-hand', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down')
      .to('.chef .right-hand', 0.5, {
        y: '+=100',
        ease: Back.easeOut,
      }, 'action-move-down')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveDown
