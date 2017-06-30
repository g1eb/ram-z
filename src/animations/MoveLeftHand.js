import {TimelineMax, Back} from 'gsap'

class MoveLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      repeat: 1,
      yoyo: true,
    })
    this.timeline
      .add('action-move-left-hand')
      .to('.chef .left-hand .left-arm-1', 0.5, {
        rotation: -45,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand')
      .to('.chef .left-hand .left-arm-bolt', 0.4, {
        x: 140,
        y: 65,
        ease: Back.easeOut,
      }, 'action-move-left-hand')
      .to('.chef .left-hand .left-arm-2', 0.35, {
        x: 55,
        y: 75,
        rotation: -90,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand')
      .to('.chef .left-hand .left-claw', 0.3, {
        x: 135,
        y: 175,
        rotation: 0,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveLeftHand
