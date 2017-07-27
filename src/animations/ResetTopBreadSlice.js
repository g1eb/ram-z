import {TimelineMax} from 'gsap'

class ResetTopBreadSlice {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-top-bread-slice')
      .set('.top-bread-slice', {
        alpha: 0,
        x: 1336,
        y: 915,
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetTopBreadSlice
