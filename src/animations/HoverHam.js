import {TimelineMax, Power1} from 'gsap'

class HoverHam {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-hover-ham')
      .to('.slice-of-ham', 5, {
        y: '-=10',
        ease: Power1.easeOut,
      }, 'action-hover-ham')
      .to('.slice-of-ham', 5, {
        y: '+=10',
        ease: Power1.easeOut,
      }, 'action-hover-ham+=10')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default HoverHam
