import {TimelineMax, Power2} from 'gsap'

class TurnOffGrill {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-turn-off-grill')
      .to('.grill-top .button-red .inner', 0.25, {
        fill: '#df1616',
        ease: Power2.easeIn,
      }, 'action-turn-off-grill')
      .to('.grill-top .button-green .inner', 0.25, {
        fill: '#00ff00',
        ease: Power2.easeIn,
      }, 'action-turn-off-grill+=0.5')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default TurnOffGrill
