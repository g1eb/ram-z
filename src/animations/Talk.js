import {TimelineMax, Power2} from 'gsap'

class Talk {

  constructor() {
    this.timeline = new TimelineMax({
      repeat: 9,
      yoyo: true,
      yoyoEase: Power2.easeOut,
      paused: true,
      repeatDelay: 0.01,
    })
    this.timeline
      .add('action-talk')
      .to('.chef .head .mouth', 0.1, {
        scaleY: 0.5,
        transformOrigin: '0% 50%',
        ease: Power2.easeOut,
      }, 'action-talk')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Talk
