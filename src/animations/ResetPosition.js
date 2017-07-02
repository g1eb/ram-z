import {TimelineMax, Back} from 'gsap'

class ResetPosition {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-position')
      .to('.chef .body', 0.5, {
        x: 1232,
        y: 565,
        ease: Back.easeOut,
      }, 'action-reset-position')
      .to('.chef .head', 0.5, {
        x: 1282,
        y: 360,
        ease: Back.easeOut,
      }, 'action-reset-position')
      .to('.chef .left-hand', 0.5, {
        x: 1037,
        y: 618,
        ease: Back.easeOut,
      }, 'action-reset-position')
      .to('.chef .right-hand', 0.5, {
        x: 1509,
        y: 618,
        ease: Back.easeOut,
      }, 'action-reset-position')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetPosition
