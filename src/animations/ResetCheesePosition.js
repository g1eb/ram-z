import {TimelineMax, Back} from 'gsap'

class ResetCheesePosition {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-cheese-position')
      .set('.slice-of-cheese', {
        alpha: 0,
        x: 1068.5,
        y: 1020.3,
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetCheesePosition
