import {TimelineMax, Power1} from 'gsap'

class Hover {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-hover')
      .to('.chef .body, .chef .head, .chef .left-hand, .chef .right-hand', 5, {
        y: '-=10',
        ease: Power1.easeOut,
      }, 'action-hover')
      .to('.chef .body, .chef .head, .chef .left-hand, .chef .right-hand', 5, {
        y: '+=10',
        ease: Power1.easeOut,
      }, 'action-hover+=10')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Hover
