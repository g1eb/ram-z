import {TimelineMax, Back} from 'gsap'

class DropLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-drop-left-hand')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: -60,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=0.25')
      .to('.chef .left-hand .arm-2', 0.5, {
        x: 45,
        y: 85,
        rotation: -135,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.25, {
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=0.25')
      .to('.chef .left-hand .arm-2 .left-arm-2', 0.5, {
        scaleX: 1.5,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=0.5')
      .to('.chef .left-hand .arm-2 .claw', 0.5, {
        x: '-=50',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=0.5')
      .to('.chef .left-hand .arm-2 .left-arm-2', 0.5, {
        scaleX: 2,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=1')
      .to('.chef .left-hand .arm-2 .claw', 0.5, {
        x: '-=50',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=1')
      .staggerFromTo('.chef .left-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-drop-left-hand+=1.5')
      .to('.chef .left-hand .arm-2 .left-arm-2', 0.5, {
        scaleX: 1,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=2')
      .to('.chef .left-hand .arm-2 .claw', 0.5, {
        x: 0,
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=2')
      .to('.chef .left-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-drop-left-hand+=2')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default DropLeftHand
