import {TimelineMax, Power2} from 'gsap'

class Talk {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-talk')
      .to('.chef .head .mouth', 0.1, {
        scaleY: 0.5,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-talk')
      .to('.chef .head .mouth', 0.1, {
        scaleY: 1,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-talk+=0.15')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Talk
