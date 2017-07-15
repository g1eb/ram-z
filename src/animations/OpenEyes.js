import {TimelineMax, Power2} from 'gsap'

class OpenEyes {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-open-eyes')
      .to('.chef .head .left-eye, .chef .head .right-eye', 0.1, {
        scaleY: 1,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-open-eyes')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default OpenEyes
