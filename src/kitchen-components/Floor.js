import React from 'react'
import {TweenMax, Power2} from 'gsap'

class Floor extends React.Component {

  componentDidMount() {
    document.querySelectorAll('.floor .tile').forEach((tile) => {
      TweenMax.from(tile, 1, {
        alpha: 0,
        ease: Power2.easeOut,
        delay: Math.random() * 1,
      })
    })
  }

  render() {
    return (
      <g className="floor" transform="translate(-42 622)" stroke="#FEFEFE">
				<rect className="tile" fill="#EAEAEA" transform="translate(1908.033009, 106.033009) rotate(45.000000) translate(-1908.033009, -106.033009) " x="1870.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1060.033009, 106.033009) rotate(45.000000) translate(-1060.033009, -106.033009) " x="1022.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1484.033009, 106.033009) rotate(45.000000) translate(-1484.033009, -106.033009) " x="1446.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(636.033009, 106.033009) rotate(45.000000) translate(-636.033009, -106.033009) " x="598.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1696.033009, 106.033009) rotate(45.000000) translate(-1696.033009, -106.033009) " x="1658.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(848.033009, 106.033009) rotate(45.000000) translate(-848.033009, -106.033009) " x="810.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1272.033009, 106.033009) rotate(45.000000) translate(-1272.033009, -106.033009) " x="1234.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(424.033009, 106.033009) rotate(45.000000) translate(-424.033009, -106.033009) " x="386.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(106.033009, 106.066017) rotate(45.000000) translate(-106.033009, -106.066017) " x="68.5330086" y="68.5660172" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1908.033009, 212.033009) rotate(45.000000) translate(-1908.033009, -212.033009) " x="1870.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1060.033009, 212.033009) rotate(45.000000) translate(-1060.033009, -212.033009) " x="1022.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1484.033009, 212.033009) rotate(45.000000) translate(-1484.033009, -212.033009) " x="1446.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(636.033009, 212.033009) rotate(45.000000) translate(-636.033009, -212.033009) " x="598.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1696.033009, 212.033009) rotate(45.000000) translate(-1696.033009, -212.033009) " x="1658.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(848.033009, 212.033009) rotate(45.000000) translate(-848.033009, -212.033009) " x="810.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1272.033009, 212.033009) rotate(45.000000) translate(-1272.033009, -212.033009) " x="1234.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(424.033009, 212.033009) rotate(45.000000) translate(-424.033009, -212.033009) " x="386.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(106.033009, 212.066017) rotate(45.000000) translate(-106.033009, -212.066017) " x="68.5330086" y="174.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1802.033009, 106.033009) rotate(45.000000) translate(-1802.033009, -106.033009) " x="1764.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(954.033009, 106.033009) rotate(45.000000) translate(-954.033009, -106.033009) " x="916.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1378.033009, 106.033009) rotate(45.000000) translate(-1378.033009, -106.033009) " x="1340.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(530.033009, 106.033009) rotate(45.000000) translate(-530.033009, -106.033009) " x="492.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(212.033009, 106.066017) rotate(45.000000) translate(-212.033009, -106.066017) " x="174.533009" y="68.5660172" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1590.033009, 106.033009) rotate(45.000000) translate(-1590.033009, -106.033009) " x="1552.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(742.033009, 106.033009) rotate(45.000000) translate(-742.033009, -106.033009) " x="704.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1166.033009, 106.033009) rotate(45.000000) translate(-1166.033009, -106.033009) " x="1128.53301" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(318.033009, 106.033009) rotate(45.000000) translate(-318.033009, -106.033009) " x="280.533009" y="68.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1802.033009, 212.033009) rotate(45.000000) translate(-1802.033009, -212.033009) " x="1764.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(954.033009, 212.033009) rotate(45.000000) translate(-954.033009, -212.033009) " x="916.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1378.033009, 212.033009) rotate(45.000000) translate(-1378.033009, -212.033009) " x="1340.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(530.033009, 212.033009) rotate(45.000000) translate(-530.033009, -212.033009) " x="492.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(212.033009, 212.066017) rotate(45.000000) translate(-212.033009, -212.066017) " x="174.533009" y="174.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1590.033009, 212.033009) rotate(45.000000) translate(-1590.033009, -212.033009) " x="1552.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(742.033009, 212.033009) rotate(45.000000) translate(-742.033009, -212.033009) " x="704.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1166.033009, 212.033009) rotate(45.000000) translate(-1166.033009, -212.033009) " x="1128.53301" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(318.033009, 212.033009) rotate(45.000000) translate(-318.033009, -212.033009) " x="280.533009" y="174.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1908.033009, 318.033009) rotate(45.000000) translate(-1908.033009, -318.033009) " x="1870.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1060.033009, 318.033009) rotate(45.000000) translate(-1060.033009, -318.033009) " x="1022.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1484.033009, 318.033009) rotate(45.000000) translate(-1484.033009, -318.033009) " x="1446.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(636.033009, 318.033009) rotate(45.000000) translate(-636.033009, -318.033009) " x="598.533009" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1696.033009, 318.033009) rotate(45.000000) translate(-1696.033009, -318.033009) " x="1658.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(848.033009, 318.033009) rotate(45.000000) translate(-848.033009, -318.033009) " x="810.533009" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1272.033009, 318.033009) rotate(45.000000) translate(-1272.033009, -318.033009) " x="1234.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(424.033009, 318.033009) rotate(45.000000) translate(-424.033009, -318.033009) " x="386.533009" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(106.033009, 318.066017) rotate(45.000000) translate(-106.033009, -318.066017) " x="68.5330086" y="280.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1802.033009, 318.033009) rotate(45.000000) translate(-1802.033009, -318.033009) " x="1764.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(954.033009, 318.033009) rotate(45.000000) translate(-954.033009, -318.033009) " x="916.533009" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1378.033009, 318.033009) rotate(45.000000) translate(-1378.033009, -318.033009) " x="1340.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(530.033009, 318.033009) rotate(45.000000) translate(-530.033009, -318.033009) " x="492.533009" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(212.033009, 318.066017) rotate(45.000000) translate(-212.033009, -318.066017) " x="174.533009" y="280.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1590.033009, 318.033009) rotate(45.000000) translate(-1590.033009, -318.033009) " x="1552.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(742.033009, 318.033009) rotate(45.000000) translate(-742.033009, -318.033009) " x="704.533009" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(1166.033009, 318.033009) rotate(45.000000) translate(-1166.033009, -318.033009) " x="1128.53301" y="280.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#EAEAEA" transform="translate(318.033009, 318.033009) rotate(45.000000) translate(-318.033009, -318.033009) " x="280.533009" y="280.533009" width="75" height="75"></rect>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1908.044200, 424.048402) rotate(45.000000) translate(-1908.044200, -424.048402) " points="1870.5254 386.545431 1945.5254 386.545431 1945.563 434.544414 1918.55604 461.551373 1870.5254 461.545431"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1060.039437, 424.039437) rotate(45.000000) translate(-1060.039437, -424.039437) " points="1022.53035 386.539437 1097.53035 386.539437 1097.54853 434.557834 1070.5868 461.519566 1022.53035 461.539437"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1484.033009, 424.033009) rotate(45.000000) translate(-1484.033009, -424.033009) " points="1446.53301 386.533009 1521.53301 386.533009 1521.52082 434.581778 1494.6019 461.500692 1446.53301 461.533009"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(636.039096, 424.067838) rotate(45.000000) translate(-636.039096, -424.067838) " points="598.510163 386.547514 673.510163 386.547514 673.568029 434.526229 646.506096 461.588162 598.510163 461.547514"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1696.033009, 424.033009) rotate(45.000000) translate(-1696.033009, -424.033009) " points="1658.53301 386.533009 1733.53301 386.533009 1733.52529 434.577308 1706.60386 461.498741 1658.53301 461.533009"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(848.054583, 424.054583) rotate(45.000000) translate(-848.054583, -424.054583) " points="810.524072 386.554583 885.524072 386.554583 885.585094 434.530141 858.591713 461.523522 810.524072 461.554583"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1272.064093, 424.064093) rotate(45.000000) translate(-1272.064093, -424.064093) " points="1234.52013 386.564093 1309.52013 386.564093 1309.60805 434.512752 1282.58773 461.533072 1234.52013 461.564093"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(424.063502, 424.063502) rotate(45.000000) translate(-424.063502, -424.063502) " points="386.520378 386.563502 461.520378 386.563502 461.606626 434.513834 434.590358 461.530101 386.520378 461.563502"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(106.066084, 424.099093) rotate(45.000000) translate(-106.066084, -424.099093) " points="68.5193082 386.599093 143.519308 386.599093 143.612861 434.495439 116.527259 461.581041 68.5193082 461.599093"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1802.033009, 424.033009) rotate(45.000000) translate(-1802.033009, -424.033009) " points="1764.53301 386.533009 1839.53301 386.533009 1839.50217 434.600425 1812.59892 461.503679 1764.53301 461.533009"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(954.044590, 424.044590) rotate(45.000000) translate(-954.044590, -424.044590) " points="916.528211 386.54459 991.528211 386.54459 991.560969 434.548412 964.607232 461.50215 916.528211 461.54459"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1378.057314, 424.057314) rotate(45.000000) translate(-1378.057314, -424.057314) " points="1340.52294 386.557314 1415.52294 386.557314 1415.59169 434.525147 1388.57246 461.544371 1340.52294 461.557314"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(530.057381, 424.057381) rotate(45.000000) translate(-530.057381, -424.057381) " points="492.522913 386.557381 567.522913 386.557381 567.591849 434.525025 540.595183 461.521691 492.522913 461.557381"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(212.054040, 424.087048) rotate(45.000000) translate(-212.054040, -424.087048) " points="174.524297 386.587048 249.524297 386.587048 249.583782 434.517462 222.550964 461.55028 174.524297 461.587048"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1590.039962, 424.039962) rotate(45.000000) translate(-1590.039962, -424.039962) " points="1552.53013 386.539962 1627.53013 386.539962 1627.5498 434.556875 1600.59321 461.51346 1552.53013 461.539962"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(742.044509, 424.096489) rotate(45.000000) translate(-742.044509, -424.096489) " points="704.49149 386.559734 779.49149 386.559734 779.597529 434.490274 752.45456 461.633244 704.49149 461.559734"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(1166.063337, 424.070045) rotate(45.000000) translate(-1166.063337, -424.070045) " points="1128.5157 386.565302 1203.5157 386.565302 1203.61097 434.506613 1176.5428 461.574788 1128.5157 461.565302"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(318.056033, 424.056033) rotate(45.000000) translate(-318.056033, -424.056033) " points="280.523472 386.556033 355.523472 386.556033 355.588594 434.52749 328.574626 461.541458 280.523472 461.556033"></polygon>
				<rect className="tile" fill="#333333" transform="translate(1855.033009, 159.033009) rotate(45.000000) translate(-1855.033009, -159.033009) " x="1817.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1007.033009, 159.033009) rotate(45.000000) translate(-1007.033009, -159.033009) " x="969.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1431.033009, 159.033009) rotate(45.000000) translate(-1431.033009, -159.033009) " x="1393.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(583.033009, 159.033009) rotate(45.000000) translate(-583.033009, -159.033009) " x="545.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(265.033009, 159.066017) rotate(45.000000) translate(-265.033009, -159.066017) " x="227.533009" y="121.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1643.033009, 159.033009) rotate(45.000000) translate(-1643.033009, -159.033009) " x="1605.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(795.033009, 159.033009) rotate(45.000000) translate(-795.033009, -159.033009) " x="757.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1219.033009, 159.033009) rotate(45.000000) translate(-1219.033009, -159.033009) " x="1181.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(371.033009, 159.033009) rotate(45.000000) translate(-371.033009, -159.033009) " x="333.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1855.033009, 265.033009) rotate(45.000000) translate(-1855.033009, -265.033009) " x="1817.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1007.033009, 265.033009) rotate(45.000000) translate(-1007.033009, -265.033009) " x="969.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1431.033009, 265.033009) rotate(45.000000) translate(-1431.033009, -265.033009) " x="1393.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(583.033009, 265.033009) rotate(45.000000) translate(-583.033009, -265.033009) " x="545.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(265.033009, 265.066017) rotate(45.000000) translate(-265.033009, -265.066017) " x="227.533009" y="227.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1643.033009, 265.033009) rotate(45.000000) translate(-1643.033009, -265.033009) " x="1605.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(795.033009, 265.033009) rotate(45.000000) translate(-795.033009, -265.033009) " x="757.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1219.033009, 265.033009) rotate(45.000000) translate(-1219.033009, -265.033009) " x="1181.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(371.033009, 265.033009) rotate(45.000000) translate(-371.033009, -265.033009) " x="333.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1855.033009, 371.033009) rotate(45.000000) translate(-1855.033009, -371.033009) " x="1817.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1007.033009, 371.033009) rotate(45.000000) translate(-1007.033009, -371.033009) " x="969.533009" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1431.033009, 371.033009) rotate(45.000000) translate(-1431.033009, -371.033009) " x="1393.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(583.033009, 371.033009) rotate(45.000000) translate(-583.033009, -371.033009) " x="545.533009" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(265.033009, 371.066017) rotate(45.000000) translate(-265.033009, -371.066017) " x="227.533009" y="333.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1643.033009, 371.033009) rotate(45.000000) translate(-1643.033009, -371.033009) " x="1605.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(795.033009, 371.033009) rotate(45.000000) translate(-795.033009, -371.033009) " x="757.533009" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1219.033009, 371.033009) rotate(45.000000) translate(-1219.033009, -371.033009) " x="1181.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(371.033009, 371.033009) rotate(45.000000) translate(-371.033009, -371.033009) " x="333.533009" y="333.533009" width="75" height="75"></rect>
				<polygon className="tile" fill="#333333" transform="translate(58.771310, 452.264906) rotate(45.000000) translate(-58.771310, -452.264906) " points="34.750752 436.359532 82.7963887 436.350475 50.9675268 468.179337 34.746232 451.958042"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(159.042612, 457.978010) rotate(45.000000) translate(-159.042612, -457.978010) " points="135.00974 433.95872 183.075484 433.976236 135.054419 481.997301"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(265.025333, 457.994965) rotate(45.000000) translate(-265.025333, -457.994965) " points="240.99269 433.951468 289.06171 433.965709 240.988957 482.038462"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(371.042980, 457.991866) rotate(45.000000) translate(-371.042980, -457.991866) " points="347.00005 433.963038 395.08591 433.963038 347.025655 482.020694"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(477.077079, 457.990912) rotate(45.000000) translate(-477.077079, -457.990912) " points="453.010712 433.98687 501.143447 433.937397 453.036417 482.044427"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(583.054768, 457.993548) rotate(45.000000) translate(-583.054768, -457.993548) " points="559.002313 433.971866 607.107222 433.950218 559.020561 482.036879"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(689.061378, 457.980969) rotate(45.000000) translate(-689.061378, -457.980969) " points="665.013144 433.972855 713.109612 433.959649 665.066973 482.002288"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(795.010782, 457.998723) rotate(45.000000) translate(-795.010782, -457.998723) " points="770.985771 433.942278 819.065419 433.942278 770.956144 482.055167"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(901.041402, 457.965234) rotate(45.000000) translate(-901.041402, -457.965234) " points="877.01842 433.954121 925.064383 433.991419 877.079456 481.976346"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1007.068277, 457.988219) rotate(45.000000) translate(-1007.068277, -457.988219) " points="983.010038 433.979857 1031.12652 433.946641 983.043359 482.029798"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1113.091961, 457.972736) rotate(45.000000) translate(-1113.091961, -457.972736) " points="1089.02792 433.99207 1137.156 433.947255 1089.10504 481.998216"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1219.054786, 458.000000) rotate(45.000000) translate(-1219.054786, -458.000000) " points="1194.99776 433.973768 1243.12867 433.926116 1194.9809 482.073884"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1325.037736, 457.998683) rotate(45.000000) translate(-1325.037736, -457.998683) " points="1300.99369 433.961327 1349.08178 433.956503 1300.99742 482.040864"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1431.015229, 457.985486) rotate(45.000000) translate(-1431.015229, -457.985486) " points="1406.99643 433.941547 1455.03403 433.987216 1406.99643 482.029426"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1537.067489, 457.986107) rotate(45.000000) translate(-1537.067489, -457.986107) " points="1513.0113 433.978682 1561.12368 433.949566 1513.0506 482.022648"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1643.035808, 457.995309) rotate(45.000000) translate(-1643.035808, -457.995309) " points="1618.99552 433.958975 1667.0761 433.958975 1619.00611 482.031643"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1749.027769, 458.000000) rotate(45.000000) translate(-1749.027769, -458.000000) " points="1724.98984 433.954664 1773.07844 433.949332 1724.9771 482.050668"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1855.043066, 457.995797) rotate(45.000000) translate(-1855.043066, -457.995797) " points="1830.9973 433.96425 1879.08884 433.955971 1831.00918 482.035623"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1952.797144, 449.719361) rotate(45.000000) translate(-1952.797144, -449.719361) " points="1940.43445 425.70939 1941.79795 425.705365 1965.15984 449.067255 1940.49374 473.733356"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1961.033009, 371.033009) rotate(45.000000) translate(-1961.033009, -371.033009) " points="1923.53301 333.533009 1924.92388 333.556349 1998.51833 407.150796 1998.53301 408.533009 1923.53301 408.533009"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1961.033009, 265.033009) rotate(45.000000) translate(-1961.033009, -265.033009) " points="1923.53301 227.533009 1924.92388 227.556349 1998.51833 301.150796 1998.53301 302.533009 1923.53301 302.533009"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1961.033009, 159.033009) rotate(45.000000) translate(-1961.033009, -159.033009) " points="1923.53301 121.533009 1924.92388 121.556349 1998.51833 195.150796 1998.53301 196.533009 1923.53301 196.533009"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(1961.033009, 53.033009) rotate(45.000000) translate(-1961.033009, -53.033009) " points="1923.53301 15.5330086 1924.92388 15.5563492 1998.51833 89.1507959 1998.53301 90.5330086 1923.53301 90.5330086"></polygon>
				<rect className="tile" fill="#333333" transform="translate(1113.033009, 371.033009) rotate(45.000000) translate(-1113.033009, -371.033009) " x="1075.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1537.033009, 371.033009) rotate(45.000000) translate(-1537.033009, -371.033009) " x="1499.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(689.033009, 371.033009) rotate(45.000000) translate(-689.033009, -371.033009) " x="651.533009" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1749.033009, 371.033009) rotate(45.000000) translate(-1749.033009, -371.033009) " x="1711.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(901.033009, 371.033009) rotate(45.000000) translate(-901.033009, -371.033009) " x="863.533009" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1325.033009, 371.033009) rotate(45.000000) translate(-1325.033009, -371.033009) " x="1287.53301" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(477.033009, 371.033009) rotate(45.000000) translate(-477.033009, -371.033009) " x="439.533009" y="333.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(159.033009, 371.066017) rotate(45.000000) translate(-159.033009, -371.066017) " x="121.533009" y="333.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1113.033009, 265.033009) rotate(45.000000) translate(-1113.033009, -265.033009) " x="1075.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1537.033009, 265.033009) rotate(45.000000) translate(-1537.033009, -265.033009) " x="1499.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(689.033009, 265.033009) rotate(45.000000) translate(-689.033009, -265.033009) " x="651.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1749.033009, 265.033009) rotate(45.000000) translate(-1749.033009, -265.033009) " x="1711.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(901.033009, 265.033009) rotate(45.000000) translate(-901.033009, -265.033009) " x="863.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1325.033009, 265.033009) rotate(45.000000) translate(-1325.033009, -265.033009) " x="1287.53301" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(477.033009, 265.033009) rotate(45.000000) translate(-477.033009, -265.033009) " x="439.533009" y="227.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(159.033009, 265.066017) rotate(45.000000) translate(-159.033009, -265.066017) " x="121.533009" y="227.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1113.033009, 159.033009) rotate(45.000000) translate(-1113.033009, -159.033009) " x="1075.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1537.033009, 159.033009) rotate(45.000000) translate(-1537.033009, -159.033009) " x="1499.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(689.033009, 159.033009) rotate(45.000000) translate(-689.033009, -159.033009) " x="651.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1749.033009, 159.033009) rotate(45.000000) translate(-1749.033009, -159.033009) " x="1711.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(901.033009, 159.033009) rotate(45.000000) translate(-901.033009, -159.033009) " x="863.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1325.033009, 159.033009) rotate(45.000000) translate(-1325.033009, -159.033009) " x="1287.53301" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(477.033009, 159.033009) rotate(45.000000) translate(-477.033009, -159.033009) " x="439.533009" y="121.533009" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(159.033009, 159.066017) rotate(45.000000) translate(-159.033009, -159.066017) " x="121.533009" y="121.566017" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1113.033009, 53.033009) rotate(45.000000) translate(-1113.033009, -53.033009) " x="1075.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1537.033009, 53.033009) rotate(45.000000) translate(-1537.033009, -53.033009) " x="1499.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(689.033009, 53.033009) rotate(45.000000) translate(-689.033009, -53.033009) " x="651.533009" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1749.033009, 53.033009) rotate(45.000000) translate(-1749.033009, -53.033009) " x="1711.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(901.033009, 53.033009) rotate(45.000000) translate(-901.033009, -53.033009) " x="863.533009" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1325.033009, 53.033009) rotate(45.000000) translate(-1325.033009, -53.033009) " x="1287.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(477.033009, 53.033009) rotate(45.000000) translate(-477.033009, -53.033009) " x="439.533009" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(159.033009, 53.066017) rotate(45.000000) translate(-159.033009, -53.066017) " x="121.533009" y="15.5660172" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1855.033009, 53.033009) rotate(45.000000) translate(-1855.033009, -53.033009) " x="1817.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1007.033009, 53.033009) rotate(45.000000) translate(-1007.033009, -53.033009) " x="969.533009" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1431.033009, 53.033009) rotate(45.000000) translate(-1431.033009, -53.033009) " x="1393.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(583.033009, 53.033009) rotate(45.000000) translate(-583.033009, -53.033009) " x="545.533009" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(265.033009, 53.066017) rotate(45.000000) translate(-265.033009, -53.066017) " x="227.533009" y="15.5660172" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1643.033009, 53.033009) rotate(45.000000) translate(-1643.033009, -53.033009) " x="1605.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(795.033009, 53.033009) rotate(45.000000) translate(-795.033009, -53.033009) " x="757.533009" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(1219.033009, 53.033009) rotate(45.000000) translate(-1219.033009, -53.033009) " x="1181.53301" y="15.5330086" width="75" height="75"></rect>
				<rect className="tile" fill="#333333" transform="translate(371.033009, 53.033009) rotate(45.000000) translate(-371.033009, -53.033009) " x="333.533009" y="15.5330086" width="75" height="75"></rect>
				<polygon className="tile" fill="#333333" transform="translate(53.043253, 53.043253) rotate(45.000000) translate(-53.043253, -53.043253) " points="15.5577405 15.5432529 90.5577405 15.5432529 90.5577405 90.5432529 74.9362977 90.5248404 15.5287653 31.117308"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(53.043253, 159.043253) rotate(45.000000) translate(-53.043253, -159.043253) " points="15.5577405 121.543253 90.5577405 121.543253 90.5577405 196.543253 74.9362977 196.52484 15.5287653 137.117308"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(53.043253, 265.043253) rotate(45.000000) translate(-53.043253, -265.043253) " points="15.5577405 227.543253 90.5577405 227.543253 90.5577405 302.543253 74.9362977 302.52484 15.5287653 243.117308"></polygon>
				<polygon className="tile" fill="#333333" transform="translate(53.043253, 371.043253) rotate(45.000000) translate(-53.043253, -371.043253) " points="15.5577405 333.543253 90.5577405 333.543253 90.5577405 408.543253 74.9362977 408.52484 15.5287653 349.117308"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(42.066095, 424.066095) rotate(45.000000) translate(-42.066095, -424.066095) " points="34.2392704 416.243098 49.892919 416.247035 49.8852641 431.889092"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(42.066095, 318.066095) rotate(45.000000) translate(-42.066095, -318.066095) " points="34.2392704 310.243098 49.892919 310.247035 49.8852641 325.889092"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(42.066095, 212.066095) rotate(45.000000) translate(-42.066095, -212.066095) " points="34.2392704 204.243098 49.892919 204.247035 49.8852641 219.889092"></polygon>
				<polygon className="tile" fill="#EAEAEA" transform="translate(42.066095, 106.066095) rotate(45.000000) translate(-42.066095, -106.066095) " points="34.2392704 98.2430978 49.892919 98.2470349 49.8852641 113.889092"></polygon>
      </g>
    )
  }
}

export default Floor
