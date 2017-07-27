import {TimelineMax} from 'gsap'

class ResetTopCheeseSlice {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-top-cheese-slice')
      .set('.top-cheese-slice', {
        alpha: 0,
        x: 1344,
        y: 937,
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetTopCheeseSlice
