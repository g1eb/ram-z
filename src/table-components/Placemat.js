import React from 'react'
import {Back} from 'gsap'

class Placemat extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.placemat', 1, {
        alpha: 0,
        y: 1080,
        ease: Back.easeOut,
      }, 'enter-table+=0.5')
  }

  render() {
    return (
      <g className="placemat" transform="translate(1199 905)">
        <g transform="translate(0.000000, 140.000000)">
          <rect fill="#FFE1C7" x="43.2" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="21.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="10.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="54" y="0" width="10.8" height="10"></rect>
          <polygon fill="#FDEADA" points="0 0 10.8 0 10.8 10 -1 10"></polygon>
          <rect fill="#FDEADA" x="32.4" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="75.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="86.4" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="64.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="108" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="118.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="97.2" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="140.4" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="151.2" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="129.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="172.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="183.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="162" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="205.2" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="216" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="194.4" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="237.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="248.4" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="226.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="270" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="280.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="259.2" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="302.4" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="313.2" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="291.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFE1C7" x="334.8" y="0" width="10.8" height="10"></rect>
          <rect fill="#FFDAB9" x="345.6" y="0" width="10.8" height="10"></rect>
          <rect fill="#FDEADA" x="324" y="0" width="10.8" height="10"></rect>
          <polygon fill="#FFE1C7" points="367.2 0 378 0 379 10 367.2 10"></polygon>
          <rect fill="#FDEADA" x="356.4" y="0" width="10.8" height="10"></rect>
        </g>
        <g transform="translate(1.000000, 130.000000)">
          <rect fill="#FDEADA" x="53.7142857" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="64.4571429" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="75.2" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="85.9428571" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="96.6857143" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="107.428571" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="118.171429" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="128.914286" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="139.657143" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="150.4" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="161.142857" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="171.885714" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="182.628571" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="193.371429" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="204.114286" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="214.857143" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="225.6" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="236.342857" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="247.085714" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="257.828571" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="268.571429" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="279.314286" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="290.057143" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="300.8" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="311.542857" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="322.285714" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="333.028571" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="343.771429" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFE1C7" x="354.514286" y="0" width="10.7428571" height="10"></rect>
          <polygon fill="#FFDAB9" points="365.257143 0 376 0 377 10 365.257143 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.7428571 0 10.7428571 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="32.2285714" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="10.7428571" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FFDAB9" x="42.9714286" y="0" width="10.7428571" height="10"></rect>
          <rect fill="#FDEADA" x="21.4857143" y="0" width="10.7428571" height="10"></rect>
        </g>
        <g transform="translate(2.000000, 120.000000)">
          <rect fill="#FFE1C7" x="21.3714286" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="53.4285714" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="10.6857143" y="0" width="10.6857143" height="10"></rect>
          <polygon fill="#FFDAB9" points="0 0 10.6857143 0 10.6857143 10 -1 10"></polygon>
          <rect fill="#FFDAB9" x="32.0571429" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="42.7428571" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="64.1142857" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="85.4857143" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="74.8" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="96.1714286" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="117.542857" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="106.857143" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="128.228571" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="149.6" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="138.914286" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="160.285714" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="181.657143" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="170.971429" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="192.342857" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="213.714286" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="203.028571" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="224.4" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="245.771429" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="235.085714" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="256.457143" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="277.828571" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="267.142857" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="288.514286" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="309.885714" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="299.2" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="320.571429" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFE1C7" x="341.942857" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FDEADA" x="331.257143" y="0" width="10.6857143" height="10"></rect>
          <rect fill="#FFDAB9" x="352.628571" y="0" width="10.6857143" height="10"></rect>
          <polygon fill="#FDEADA" points="363.314286 0 374 0 375 10 363.314286 10"></polygon>
        </g>
        <g transform="translate(3.000000, 110.000000)">
          <rect fill="#FDEADA" x="53.1428571" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="63.7714286" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="74.4" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="85.0285714" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="95.6571429" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="106.285714" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="116.914286" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="127.542857" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="138.171429" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="148.8" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="159.428571" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="170.057143" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="180.685714" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="191.314286" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="201.942857" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="212.571429" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="223.2" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="233.828571" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="244.457143" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="255.085714" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="265.714286" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="276.342857" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="286.971429" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="297.6" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="308.228571" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="318.857143" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="329.485714" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="340.114286" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFE1C7" x="350.742857" y="0" width="10.6285714" height="10"></rect>
          <polygon fill="#FFDAB9" points="361.371429 0 372 0 373 10 361.371429 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.6285714 0 10.6285714 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="31.8857143" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="10.6285714" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FFDAB9" x="42.5142857" y="0" width="10.6285714" height="10"></rect>
          <rect fill="#FDEADA" x="21.2571429" y="0" width="10.6285714" height="10"></rect>
        </g>
        <g transform="translate(4.000000, 100.000000)">
          <rect fill="#FFE1C7" x="42.2857143" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="21.1428571" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="10.5714286" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="52.8571429" y="0" width="10.5714286" height="10"></rect>
          <polygon fill="#FDEADA" points="0 0 10.5714286 0 10.5714286 10 -1 10"></polygon>
          <rect fill="#FDEADA" x="31.7142857" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="74" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="84.5714286" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="63.4285714" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="105.714286" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="116.285714" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="95.1428571" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="137.428571" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="148" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="126.857143" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="169.142857" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="179.714286" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="158.571429" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="200.857143" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="211.428571" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="190.285714" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="232.571429" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="243.142857" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="222" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="264.285714" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="274.857143" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="253.714286" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="296" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="306.571429" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="285.428571" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFE1C7" x="327.714286" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FFDAB9" x="338.285714" y="0" width="10.5714286" height="10"></rect>
          <rect fill="#FDEADA" x="317.142857" y="0" width="10.5714286" height="10"></rect>
          <polygon fill="#FFE1C7" points="359.428571 0 370 0 371 10 359.428571 10"></polygon>
          <rect fill="#FDEADA" x="348.857143" y="0" width="10.5714286" height="10"></rect>
        </g>
        <g transform="translate(5.000000, 90.000000)">
          <rect fill="#FDEADA" x="52.5714286" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="63.0857143" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="73.6" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="84.1142857" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="94.6285714" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="105.142857" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="115.657143" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="126.171429" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="136.685714" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="147.2" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="157.714286" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="168.228571" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="178.742857" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="189.257143" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="199.771429" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="210.285714" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="220.8" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="231.314286" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="241.828571" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="252.342857" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="262.857143" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="273.371429" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="283.885714" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="294.4" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="304.914286" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="315.428571" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="325.942857" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="336.457143" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFE1C7" x="346.971429" y="0" width="10.5142857" height="10"></rect>
          <polygon fill="#FFDAB9" points="357.485714 0 368 0 369 10 357.485714 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.5142857 0 10.5142857 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="31.5428571" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="10.5142857" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FFDAB9" x="42.0571429" y="0" width="10.5142857" height="10"></rect>
          <rect fill="#FDEADA" x="21.0285714" y="0" width="10.5142857" height="10"></rect>
        </g>
        <g transform="translate(6.000000, 80.000000)">
          <rect fill="#FFE1C7" x="20.9142857" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="52.2857143" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="10.4571429" y="0" width="10.4571429" height="10"></rect>
          <polygon fill="#FFDAB9" points="0 0 10.4571429 0 10.4571429 10 -1 10"></polygon>
          <rect fill="#FFDAB9" x="31.3714286" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="41.8285714" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="62.7428571" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="83.6571429" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="73.2" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="94.1142857" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="115.028571" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="104.571429" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="125.485714" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="146.4" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="135.942857" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="156.857143" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="177.771429" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="167.314286" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="188.228571" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="209.142857" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="198.685714" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="219.6" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="240.514286" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="230.057143" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="250.971429" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="271.885714" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="261.428571" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="282.342857" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="303.257143" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="292.8" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="313.714286" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFE1C7" x="334.628571" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FDEADA" x="324.171429" y="0" width="10.4571429" height="10"></rect>
          <rect fill="#FFDAB9" x="345.085714" y="0" width="10.4571429" height="10"></rect>
          <polygon fill="#FDEADA" points="355.542857 0 366 0 367 10 355.542857 10"></polygon>
        </g>
        <g transform="translate(7.000000, 70.000000)">
          <rect fill="#FDEADA" x="52" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="62.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="72.8" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="83.2" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="93.6" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="104" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="114.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="124.8" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="135.2" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="145.6" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="156" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="166.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="176.8" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="187.2" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="197.6" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="208" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="218.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="228.8" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="239.2" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="249.6" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="260" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="270.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="280.8" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="291.2" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="301.6" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="312" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="322.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="332.8" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFE1C7" x="343.2" y="0" width="10.4" height="10"></rect>
          <polygon fill="#FFDAB9" points="353.6 0 364 0 365 10 353.6 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.4 0 10.4 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="31.2" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="10.4" y="0" width="10.4" height="10"></rect>
          <rect fill="#FFDAB9" x="41.6" y="0" width="10.4" height="10"></rect>
          <rect fill="#FDEADA" x="20.8" y="0" width="10.4" height="10"></rect>
        </g>
        <g transform="translate(8.000000, 60.000000)">
          <rect fill="#FFE1C7" x="41.3714286" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="20.6857143" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="10.3428571" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="51.7142857" y="0" width="10.3428571" height="10"></rect>
          <polygon fill="#FDEADA" points="0 0 10.3428571 0 10.3428571 10 -1 10"></polygon>
          <rect fill="#FDEADA" x="31.0285714" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="72.4" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="82.7428571" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="62.0571429" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="103.428571" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="113.771429" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="93.0857143" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="134.457143" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="144.8" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="124.114286" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="165.485714" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="175.828571" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="155.142857" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="196.514286" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="206.857143" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="186.171429" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="227.542857" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="237.885714" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="217.2" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="258.571429" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="268.914286" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="248.228571" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="289.6" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="299.942857" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="279.257143" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFE1C7" x="320.628571" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FFDAB9" x="330.971429" y="0" width="10.3428571" height="10"></rect>
          <rect fill="#FDEADA" x="310.285714" y="0" width="10.3428571" height="10"></rect>
          <polygon fill="#FFE1C7" points="351.657143 0 362 0 363 10 351.657143 10"></polygon>
          <rect fill="#FDEADA" x="341.314286" y="0" width="10.3428571" height="10"></rect>
        </g>
        <g transform="translate(9.000000, 50.000000)">
          <rect fill="#FDEADA" x="51.4285714" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="61.7142857" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="72" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="82.2857143" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="92.5714286" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="102.857143" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="113.142857" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="123.428571" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="133.714286" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="144" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="154.285714" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="164.571429" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="174.857143" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="185.142857" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="195.428571" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="205.714286" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="216" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="226.285714" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="236.571429" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="246.857143" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="257.142857" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="267.428571" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="277.714286" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="288" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="298.285714" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="308.571429" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="318.857143" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="329.142857" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFE1C7" x="339.428571" y="0" width="10.2857143" height="10"></rect>
          <polygon fill="#FFDAB9" points="349.714286 0 360 0 361 10 349.714286 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.2857143 0 10.2857143 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="30.8571429" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="10.2857143" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FFDAB9" x="41.1428571" y="0" width="10.2857143" height="10"></rect>
          <rect fill="#FDEADA" x="20.5714286" y="0" width="10.2857143" height="10"></rect>
        </g>
        <g transform="translate(10.000000, 40.000000)">
          <rect fill="#FFE1C7" x="20.4571429" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="51.1428571" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="10.2285714" y="0" width="10.2285714" height="10"></rect>
          <polygon fill="#FFDAB9" points="0 0 10.2285714 0 10.2285714 10 -1 10"></polygon>
          <rect fill="#FFDAB9" x="30.6857143" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="40.9142857" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="61.3714286" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="81.8285714" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="71.6" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="92.0571429" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="112.514286" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="102.285714" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="122.742857" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="143.2" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="132.971429" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="153.428571" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="173.885714" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="163.657143" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="184.114286" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="204.571429" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="194.342857" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="214.8" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="235.257143" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="225.028571" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="245.485714" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="265.942857" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="255.714286" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="276.171429" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="296.628571" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="286.4" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="306.857143" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFE1C7" x="327.314286" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FDEADA" x="317.085714" y="0" width="10.2285714" height="10"></rect>
          <rect fill="#FFDAB9" x="337.542857" y="0" width="10.2285714" height="10"></rect>
          <polygon fill="#FDEADA" points="347.771429 0 358 0 359 10 347.771429 10"></polygon>
        </g>
        <g transform="translate(11.000000, 30.000000)">
          <rect fill="#FDEADA" x="50.8571429" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="61.0285714" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="71.2" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="81.3714286" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="91.5428571" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="101.714286" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="111.885714" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="122.057143" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="132.228571" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="142.4" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="152.571429" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="162.742857" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="172.914286" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="183.085714" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="193.257143" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="203.428571" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="213.6" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="223.771429" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="233.942857" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="244.114286" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="254.285714" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="264.457143" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="274.628571" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="284.8" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="294.971429" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="305.142857" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="315.314286" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="325.485714" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFE1C7" x="335.657143" y="0" width="10.1714286" height="10"></rect>
          <polygon fill="#FFDAB9" points="345.828571 0 356 0 357 10 345.828571 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.1714286 0 10.1714286 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="30.5142857" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="10.1714286" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FFDAB9" x="40.6857143" y="0" width="10.1714286" height="10"></rect>
          <rect fill="#FDEADA" x="20.3428571" y="0" width="10.1714286" height="10"></rect>
        </g>
        <g transform="translate(12.000000, 20.000000)">
          <rect fill="#FFE1C7" x="40.4571429" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="20.2285714" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="10.1142857" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="50.5714286" y="0" width="10.1142857" height="10"></rect>
          <polygon fill="#FDEADA" points="0 0 10.1142857 0 10.1142857 10 -1 10"></polygon>
          <rect fill="#FDEADA" x="30.3428571" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="70.8" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="80.9142857" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="60.6857143" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="101.142857" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="111.257143" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="91.0285714" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="131.485714" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="141.6" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="121.371429" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="161.828571" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="171.942857" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="151.714286" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="192.171429" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="202.285714" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="182.057143" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="222.514286" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="232.628571" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="212.4" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="252.857143" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="262.971429" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="242.742857" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="283.2" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="293.314286" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="273.085714" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFE1C7" x="313.542857" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FFDAB9" x="323.657143" y="0" width="10.1142857" height="10"></rect>
          <rect fill="#FDEADA" x="303.428571" y="0" width="10.1142857" height="10"></rect>
          <polygon fill="#FFE1C7" points="343.885714 0 354 0 355 10 343.885714 10"></polygon>
          <rect fill="#FDEADA" x="333.771429" y="0" width="10.1142857" height="10"></rect>
        </g>
        <g transform="translate(13.000000, 10.000000)">
          <rect fill="#FDEADA" x="50.2857143" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="60.3428571" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="70.4" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="80.4571429" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="90.5142857" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="100.571429" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="110.628571" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="120.685714" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="130.742857" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="140.8" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="150.857143" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="160.914286" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="170.971429" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="181.028571" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="191.085714" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="201.142857" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="211.2" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="221.257143" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="231.314286" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="241.371429" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="251.428571" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="261.485714" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="271.542857" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="281.6" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="291.657143" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="301.714286" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="311.771429" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="321.828571" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFE1C7" x="331.885714" y="0" width="10.0571429" height="10"></rect>
          <polygon fill="#FFDAB9" points="341.942857 0 352 0 353 10 341.942857 10"></polygon>
          <polygon fill="#FFE1C7" points="0 0 10.0571429 0 10.0571429 10 -1 10"></polygon>
          <rect fill="#FFE1C7" x="30.1714286" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="10.0571429" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FFDAB9" x="40.2285714" y="0" width="10.0571429" height="10"></rect>
          <rect fill="#FDEADA" x="20.1142857" y="0" width="10.0571429" height="10"></rect>
        </g>
        <g transform="translate(14.000000, 0.000000)">
          <rect fill="#FFE1C7" x="20" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="50" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="10" y="0" width="10" height="10"></rect>
          <polygon fill="#FFDAB9" points="0 0 10 0 10 10 -1 10"></polygon>
          <rect fill="#FFDAB9" x="30" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="40" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="60" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="80" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="70" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="90" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="110" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="100" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="120" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="140" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="130" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="150" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="170" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="160" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="180" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="200" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="190" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="210" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="230" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="220" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="240" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="260" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="250" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="270" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="290" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="280" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="300" y="0" width="10" height="10"></rect>
          <rect fill="#FFE1C7" x="320" y="0" width="10" height="10"></rect>
          <rect fill="#FDEADA" x="310" y="0" width="10" height="10"></rect>
          <rect fill="#FFDAB9" x="330" y="0" width="10" height="10"></rect>
          <polygon fill="#FDEADA" points="340 0 350 0 351 10 340 10"></polygon>
        </g>
      </g>
    )
  }
}

Placemat.defaultProps = {
  timeline: undefined,
}

export default Placemat
