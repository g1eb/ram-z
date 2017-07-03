import {TimelineMax, Power2} from 'gsap'

class Blink {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-blink')
      .to('.chef .head .left-eye, .chef .head .right-eye', 0.1, {
        scaleY: 0,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-blink')
      .to('.chef .head .left-eye, .chef .head .right-eye', 0.1, {
        scaleY: 1,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-blink+=0.15')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Blink
