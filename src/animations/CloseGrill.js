import {TimelineMax, Power2} from 'gsap'

class CloseGrill {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-close-grill')
      .set('.grill-top .button-red .inner', {
        fill: '#df1616',
      })
      .set('.grill-top .button-green .inner', {
        fill: '#3ebe20',
      })
      .to('.grill-top', 0.5, {
        alpha: 1,
        x: '-=50',
        y: '+=100',
        ease: Power2.easeOut,
      }, 'action-close-grill')
      .to('.grill-top .button-red .inner', 0.25, {
        fill: '#ff0000',
        ease: Power2.easeIn,
      }, 'action-close-grill+=1')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default CloseGrill
