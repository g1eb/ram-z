import {TimelineMax, Back} from 'gsap'

class ShakeSandwich {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-shake-sandwich')
      .to('.sandwich', 0.2, {
        rotation: '-=5',
        transformOrigin: '50% 25%',
        ease: Back.easeOut,
      }, 'action-shake-sandwich')
      .to('.sandwich', 0.3, {
        rotation: '+=10',
        transformOrigin: '50% 25%',
        ease: Back.easeOut,
      }, 'action-shake-sandwich+=0.2')
      .to('.sandwich', 0.25, {
        rotation: '-=10',
        transformOrigin: '50% 25%',
        ease: Back.easeOut,
      }, 'action-shake-sandwich+=0.5')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ShakeSandwich
