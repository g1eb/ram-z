import {TimelineMax, Power1} from 'gsap'

class HoverCheese {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-hover-cheese')
      .to('.slice-of-cheese', 5, {
        y: '-=10',
        ease: Power1.easeOut,
      }, 'action-hover-cheese')
      .to('.slice-of-cheese', 5, {
        y: '+=10',
        ease: Power1.easeOut,
      }, 'action-hover-cheese+=10')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default HoverCheese
