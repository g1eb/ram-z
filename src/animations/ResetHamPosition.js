import {TimelineMax} from 'gsap'

class ResetHamPosition {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-ham-position')
      .set('.ham-slice', {
        alpha: 0,
        x: 952.648237,
        y: 1005.493151,
        rotation: 0,
        transformOrigin: '50% 50%',
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetHamPosition
