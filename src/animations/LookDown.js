import {TimelineMax, Power2} from 'gsap'

class LookDown {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-look-down')
      .to('.chef .head .left-eye .pupil, .chef .head .right-eye .pupil', 0.25, {
        y: '+=5',
        ease: Power2.easeOut,
      }, 'action-look-down')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default LookDown
