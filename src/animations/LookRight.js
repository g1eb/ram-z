import {TimelineMax, Power2} from 'gsap'

class LookRight {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-look-right')
      .to('.chef .head .left-eye .pupil, .chef .head .right-eye .pupil', 0.25, {
        x: '+=5',
        ease: Power2.easeOut,
      }, 'action-look-right')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default LookRight
