import {TimelineMax, Back} from 'gsap'

class MoveRight {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-right')
      .to('.chef .body', 0.5, {
        x: '+=100',
        ease: Back.easeOut,
      }, 'action-move-right+=0.03')
      .to('.chef .head', 0.5, {
        x: '+=100',
        ease: Back.easeOut,
      }, 'action-move-right+=0.05')
      .to('.chef .left-hand', 0.5, {
        x: '+=100',
        ease: Back.easeOut,
      }, 'action-move-right+=0.07')
      .to('.chef .right-hand', 0.5, {
        x: '+=100',
        ease: Back.easeOut,
      }, 'action-move-right')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveRight
