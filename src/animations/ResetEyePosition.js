import {TimelineMax, Power2} from 'gsap'

class ResetEyePosition {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-reset-eye-position')
      .to('.chef .head .left-eye .pupil, .chef .head .right-eye .pupil', 0.25, {
        x: 0,
        y: 0,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-rese-eye-position')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ResetEyePosition
