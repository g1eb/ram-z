import {TimelineMax, Back} from 'gsap'

class MoveUp {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-up')
      .to('.chef .body', 0.5, {
        y: '-=100',
        ease: Back.easeOut,
      }, 'action-move-up+=0.03')
      .to('.chef .head', 0.5, {
        y: '-=100',
        ease: Back.easeOut,
      }, 'action-move-up')
      .to('.chef .left-hand', 0.5, {
        y: '-=100',
        ease: Back.easeOut,
      }, 'action-move-up+=0.05')
      .to('.chef .right-hand', 0.5, {
        y: '-=100',
        ease: Back.easeOut,
      }, 'action-move-up+=0.07')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveUp
