import {TimelineMax, Back} from 'gsap'

class GrabRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-grab-right-hand')
      .to('.chef .right-hand .arm-2 .right-arm-2', 0.5, {
        scaleX: 1.5,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.5, {
        x: '+=50',
        ease: Back.easeOut,
      }, 'action-grab-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand')
      .to('.chef .right-hand .arm-2 .right-arm-2', 0.5, {
        scaleX: 2,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=0.5')
      .to('.chef .right-hand .arm-2 .claw', 0.5, {
        x: '+=50',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=0.5')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=0.5')
      .to('.chef .right-hand .arm-2', 0.25, {
        rotation: '-=3',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: '-=10',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1')
      .to('.chef .right-hand .arm-1 .bolt', 0.25, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1')
      .to('.chef .right-hand .arm-2', 0.25, {
        rotation: '+=6',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1.25')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: '+=20',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1.25')
      .to('.chef .right-hand .arm-1 .bolt', 0.25, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1.25')
      .to('.chef .right-hand .arm-2', 0.25, {
        rotation: '-=3',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1.5')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: '-=10',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1.5')
      .to('.chef .right-hand .arm-1 .bolt', 0.25, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=1.5')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-grab-right-hand+=1.5')
      .to('.chef .right-hand .arm-2 .right-arm-2', 0.5, {
        scaleX: 1,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=2')
      .to('.chef .right-hand .arm-2 .claw', 0.5, {
        x: 79,
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=2')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-grab-right-hand+=2')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default GrabRightHand
