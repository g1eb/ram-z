import {TimelineMax} from 'gsap'

class ResetHamPosition {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-ham-position')
      .set('.slice-of-ham', {
        alpha: 0,
        x: 969,
        y: 1006,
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
