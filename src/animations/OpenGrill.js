import {TimelineMax, Power2} from 'gsap'

class OpenGrill {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-open-grill')
      .to('.grill-top', 1, {
        alpha: 0,
        x: '+=50',
        y: '-=100',
        ease: Power2.easeOut,
      }, 'action-open-grill')
      .to('.grill-top .button-green .inner', 0.25, {
        fill: '#3ebe20',
        ease: Power2.easeIn,
      }, 'action-open-grill')
      .to('.grill-top .button-red .inner', 0.25, {
        fill: '#df1616',
        ease: Power2.easeIn,
      }, 'action-open-grill')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default OpenGrill
