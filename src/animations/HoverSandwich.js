import {TimelineMax, Power1} from 'gsap'

class HoverSandwich {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-hover-sandwich')
      .to('.sandwich', 5, {
        y: '-=10',
        ease: Power1.easeOut,
      }, 'action-hover-sandwich')
      .to('.sandwich', 5, {
        y: '+=10',
        ease: Power1.easeOut,
      }, 'action-hover-sandwich+=10')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default HoverSandwich
