import {TimelineMax, Power1} from 'gsap'

class HoverBread {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-hover-bread')
      .to('.slice-of-bread', 5, {
        y: '-=10',
        ease: Power1.easeOut,
      }, 'action-hover-bread')
      .to('.slice-of-bread', 5, {
        y: '+=10',
        ease: Power1.easeOut,
      }, 'action-hover-bread+=10')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default HoverBread
