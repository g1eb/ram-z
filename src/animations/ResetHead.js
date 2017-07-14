import {TimelineMax, Back} from 'gsap'

class ResetHead {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-head')
      .to('.chef .head', 0.25, {
        x: 1282,
        y: 360,
        rotation: 0,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-reset-head')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetHead
