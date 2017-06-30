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

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveLeft
