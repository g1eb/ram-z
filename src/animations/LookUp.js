import {TimelineMax, Power2} from 'gsap'

class LookUp {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-look-up')
      .to('.chef .head .left-eye .pupil, .chef .head .right-eye .pupil', 0.15, {
        y: '-=5',
        ease: Power2.easeOut,
      }, 'action-look-up')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default LookUp
