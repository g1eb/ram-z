import {TimelineMax, Back} from 'gsap'

class MoveToStart {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-to-start')
      .to('.chef .body', 0.5, {
        x: 1232,
        y: 565,
        ease: Back.easeOut,
      }, 'action-move-left+=0.03')
      .to('.chef .head', 0.5, {
        x: 1282,
        y: 360,
        ease: Back.easeOut,
      }, 'action-move-left+=0.05')
      .to('.chef .left-hand', 0.5, {
        x: 1037,
        y: 618,
        ease: Back.easeOut,
      }, 'action-move-left')
      .to('.chef .right-hand', 0.5, {
        x: 1509,
        y: 618,
        ease: Back.easeOut,
      }, 'action-move-left+=0.07')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveToStart
