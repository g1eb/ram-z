import {TimelineMax, Power2} from 'gsap'

class Squint {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-squint')
      .to('.chef .head .left-eye, .chef .head .right-eye', 0.1, {
        scaleY: 0.75,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-squint')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Squint
