import {TimelineMax} from 'gsap'

class ResetCheesePosition {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-cheese-position')
      .set('.cheese-slice', {
        alpha: 0,
        x: 1051,
        y: 963,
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
