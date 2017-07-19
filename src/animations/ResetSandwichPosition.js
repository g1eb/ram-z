import {TimelineMax} from 'gsap'

class ResetSandwichPosition {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-sandwich-position')
      .set('.sandwich', {
        alpha: 0,
        x: 1336,
        y: 927,
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetSandwichPosition
