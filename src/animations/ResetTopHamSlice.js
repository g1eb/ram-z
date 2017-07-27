import {TimelineMax} from 'gsap'

class ResetTopHamSlice {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-top-ham-slice')
      .set('.top-ham-slice', {
        alpha: 0,
        x: 1339,
        y: 939,
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetTopHamSlice
