import React from 'react'

class SandwichCheeseSlice extends React.Component {

  render() {
    const yPos = 10 - (this.props.count % 2) * 5 - ((this.props.layer - 1) * 10)
    return (
      <g className="sandwich-cheese-slice" transform={`translate(8, ${yPos})`}>
        <path d="M10.3617268,0 L75.8202946,0 L75.8202946,-1.33226763e-15 C77.3659132,5.24773212e-15 78.658567,1.17430929 78.8065186,2.71283036 L85.8659114,76.1221513 L85.8659114,76.1221513 C86.0245108,77.7713973 84.816103,79.2369455 83.1668571,79.3955449 C83.071409,79.4047237 82.9755758,79.409321 82.8796874,79.409321 L3.30233399,79.409321 L3.30233399,79.409321 C1.64547974,79.409321 0.302333988,78.0661752 0.302333988,76.409321 C0.302333988,76.3134326 0.306931276,76.2175994 0.316110018,76.1221513 L7.37550285,2.71283036 L7.37550285,2.71283036 C7.52345442,1.17430929 8.81610825,4.28072841e-15 10.3617268,3.99680289e-15 Z" fill="#F1CD1F"></path>
        <path d="M10.3584019,0 L75.8236195,0 L75.8236195,0 C77.3678418,6.57405533e-15 78.6598068,1.1722517 78.8094924,2.70920212 L85.8615265,75.1185231 L85.8615265,75.1185231 C86.0221297,76.7675751 84.8155036,78.2345906 83.1664516,78.3951938 C83.0698047,78.4046063 82.9727578,78.409321 82.8756537,78.409321 L3.30636775,78.409321 L3.30636775,78.409321 C1.6495135,78.409321 0.306367749,77.0661752 0.306367749,75.409321 C0.306367749,75.3122168 0.311082355,75.2151699 0.320494914,75.1185231 L7.37252907,2.70920212 L7.37252907,2.70920212 C7.52221459,1.1722517 8.81417966,5.61273954e-15 10.3584019,5.32907052e-15 Z" fill="#FFDE40"></path>
        <ellipse fill="#F1CD1F" cx="26" cy="20.5" rx="3" ry="2.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="48.5" cy="39" rx="2.5" ry="2"></ellipse>
        <ellipse fill="#F1CD1F" cx="69.5" cy="51" rx="2.5" ry="2"></ellipse>
        <ellipse fill="#F1CD1F" cx="20" cy="57.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="20" cy="33.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="49" cy="19.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="38" cy="45.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="45" cy="65.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="72" cy="62.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="17" cy="11.5" rx="2" ry="1.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="18.5" cy="25" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="17.5" cy="47" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="14.5" cy="68" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="34.5" cy="66" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="54.5" cy="57" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="42.5" cy="31" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="43.5" cy="13" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="62.5" cy="45" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="30.5" cy="30" rx="1.5" ry="1"></ellipse>
        <ellipse fill="#F1CD1F" cx="67" cy="34.5" rx="3" ry="2.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="52" cy="8.5" rx="3" ry="2.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="28" cy="40.5" rx="4" ry="3.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="60" cy="66.5" rx="4" ry="3.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="40" cy="56.5" rx="4" ry="3.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="59" cy="21.5" rx="4" ry="3.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="31" cy="8.5" rx="4" ry="3.5"></ellipse>
        <ellipse fill="#F1CD1F" cx="12.5" cy="19" rx="2.5" ry="2"></ellipse>
      </g>
    )
  }
}

SandwichCheeseSlice.defaultProps = {
  count: 0,
  layer: 0,
}

export default SandwichCheeseSlice
