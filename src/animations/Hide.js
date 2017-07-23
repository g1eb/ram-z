import {TimelineMax, Power2} from 'gsap'

class Hide {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-hide')
      .to('.chef .body', 0.5, {
        alpha: 0,
        ease: Power2.easeOut,
      }, 'action-move-up')
      .to('.chef .head', 0.5, {
        alpha: 0,
        ease: Power2.easeOut,
      }, 'action-move-up')
      .to('.chef .left-hand', 0.5, {
        alpha: 0,
        ease: Power2.easeOut,
      }, 'action-move-up')
      .to('.chef .right-hand', 0.5, {
        alpha: 0,
        ease: Power2.easeOut,
      }, 'action-move-up')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Hide
