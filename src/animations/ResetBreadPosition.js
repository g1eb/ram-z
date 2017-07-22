import {TimelineMax} from 'gsap'

class ResetBreadPosition {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-bread-position')
      .set('.bread-slice', {
        alpha: 0,
        x: 1639,
        y: 984,
      })
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetBreadPosition
