import {TimelineMax} from 'gsap'

class ResetBreadPosition {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-bread-position')
      .set('.bread-slice', {
        alpha: 0,
        x: 1639,
        y: 984,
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

export default ResetBreadPosition
