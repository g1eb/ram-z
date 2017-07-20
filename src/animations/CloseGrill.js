import {TimelineMax, Power2} from 'gsap'

class CloseGrill {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-close-grill')
      .to('.grill-top', 1, {
        alpha: 1,
        x: '-=50',
        y: '+=100',
        ease: Power2.easeOut,
      }, 'action-close-grill')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default CloseGrill
