import React from 'react'

class Counter extends React.Component {

  componentDidMount() {
    this.props.timeline.staggerFromTo([
      '#counter-1',
      '#counter-2',
      '#counter-3',
      '#counter-4',
      '#counter-5',
    ], 0.25, {
      alpha: 0,
    }, {
      alpha: 1,
    }, 0.15, 'enter-kitchen-=0.15')
  }

  render() {
    return (
      <g className="counter">
        <path
          id="counter-1"
          d="m447.56555,410.05011l1467.43445,0l0,155.939885c-489.14482,0 -830.34667,0 -1319.49149,0l-147.94296,-155.939885z"
          stroke="#555"
          strokeWidth="10"
          fill="#FFB27C"
        />
        <path
          id="counter-2"
          d="m5,735.13104c178.18074,-135.94758 260.20128,-189.92677 440.34725,-325.87436c64.61455,62.64252 92.50175,93.29738 153.42384,157.93912c-192.730683,174.599353 -371.466761,335.204102 -564.197444,509.803455c-11.190702,-1.332818 -24.380632,-0.666406 -29.573646,-1.999225l0,-339.86899z"
          strokeWidth="10"
          stroke="#555"
          fill="#FFB27C"
        />
        <rect
          id="counter-3"
          height="129.949899"
          width="1313.493692"
          y="567.989209"
          x="601.506346"
          stroke="#555"
          strokeWidth="10"
          fill="#FFB27C"
        />
        <path
          id="counter-4"
          d="m-14.909316,808.284273c252.49114,0 500.81475,1.61749 754.6494,0.13699c-16.39721,20.37552 -55.81873,66.34508 -84.54013,97.46066c-226.504627,13.699429 -320.280472,20.960566 -528.497483,32.357584l-141.611787,-129.955234z"
          transform="rotate(-42.222923278808594 362.41540527343756,873.2619018554688) "
          stroke="#555"
          strokeWidth="10"
          fill="#FFB27C"
        />
        <path
          id="counter-5"
          d="m731.4563,837.09167l1183.5437,0l0,237.9083l-1379.46816,3.99846l195.92446,-241.90676z"
          stroke="#555"
          strokeWidth="10"
          fill="#FFB27C"
        />
      </g>
    )
  }
}

Counter.defaultProps = {
  timeline: undefined,
}

export default Counter
