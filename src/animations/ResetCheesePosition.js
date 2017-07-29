import {TimelineMax} from 'gsap'

class ResetCheesePosition {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-cheese-position')
      .set('.cheese-slice', {
        alpha: 0,
        x: 1051,
        y: 963,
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

export default ResetCheesePosition
