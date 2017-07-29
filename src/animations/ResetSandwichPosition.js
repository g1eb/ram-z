import {TimelineMax} from 'gsap'

class ResetSandwichPosition {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-sandwich-position')
      .set('.sandwich', {
        alpha: 0,
        x: 1336,
        y: 927,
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

export default ResetSandwichPosition
