import {TimelineMax, Power2} from 'gsap'

class LookRight {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-look-right')
      .to('.chef .head .left-eye .pupil, .chef .head .right-eye .pupil', 0.15, {
        x: '+=5',
        ease: Power2.easeOut,
      }, 'action-look-right')
      .to('.chef .head .left-eye .pupil, .chef .head .right-eye .pupil', 0.15, {
        x: 0,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-look-right+=0.75')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default LookRight
