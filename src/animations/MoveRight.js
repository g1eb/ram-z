import {TimelineMax, Back} from 'gsap'

class MoveRight {

  constructor() {
    this.timeline = new TimelineMax()
    this.timeline.add('action-move-right')
  }

  play() {
    this.timeline
      .to('.chef .body', 0.5, {
        x: '+=250',
        ease: Back.easeOut,
      }, 'action-move-right+=0.03')
      .to('.chef .head', 0.5, {
        x: '+=250',
        ease: Back.easeOut,
      }, 'action-move-right+=0.05')
      .to('.chef .left-hand', 0.5, {
        x: '+=250',
        ease: Back.easeOut,
      }, 'action-move-right+=0.07')
      .to('.chef .right-hand', 0.5, {
        x: '+=250',
        ease: Back.easeOut,
      }, 'action-move-right')
  }
}

export default MoveRight
