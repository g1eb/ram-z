import React from 'react'
import {Back} from 'gsap'

class Platter extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.platter .dish', 1, {
        alpha: 0,
        y: 100,
        ease: Back.easeOut,
      }, 'enter-table+=2.5')
      .staggerFrom('.platter .slice-of-ham', 1, {
        alpha: 0,
        y: -25,
        ease: Back.easeOut,
      }, 0.2, 'enter-table+=2.5')
      .staggerFrom('.platter .slice-of-cheese', 1, {
        alpha: 0,
        y: -25,
        ease: Back.easeOut,
      }, 0.2, 'enter-table+=2.75')
  }

  render() {
    return (
      <g className="platter" transform="translate(943 963)">
        <g className="dish" transform="translate(0, 27)">
          <ellipse fill="#CCCCCC" cx="114.5" cy="43.3333333" rx="114.5" ry="41.6666667"></ellipse>
          <ellipse fill="#FFFFFF" cx="114.5" cy="41.6666667" rx="114.5" ry="41.6666667"></ellipse>
          <ellipse fill="#F5F5F5" cx="114.271" cy="41.6666667" rx="103.279" ry="33.3333333"></ellipse>
        </g>
        <g style={{cursor: 'pointer'}}
          onMouseEnter={() => this.props.showTooltip('ham-slices')}
          onMouseLeave={() => this.props.hideTooltip()}>
          <g className="slice-of-ham" transform="translate(27.5, 50.356164)">
            <ellipse fill="#E28E8E" cx="46" cy="25.097561" rx="46" ry="23.902439"></ellipse>
            <ellipse fill="#FBABAB" cx="46" cy="23.902439" rx="46" ry="23.902439"></ellipse>
            <path d="M46,47.804878 C20.5949015,47.804878 0,37.1033916 0,23.902439 C0,10.7014865 20.5949015,0 46,0 C71.4050985,0 92,10.7014865 92,23.902439 C92,37.1033916 71.4050985,47.804878 46,47.804878 Z M46,46.6097561 C70.6578897,46.6097561 90.6470588,36.443344 90.6470588,23.902439 C90.6470588,11.3615341 70.6578897,1.19512195 46,1.19512195 C21.3421103,1.19512195 1.35294118,11.3615341 1.35294118,23.902439 C1.35294118,36.443344 21.3421103,46.6097561 46,46.6097561 Z" id="c" fill="#FDD5D5"></path>
            <ellipse fill="#FDD5D5" opacity="0.75" cx="29.0882353" cy="24.5" rx="16.9117647" ry="8.96341463"></ellipse>
          </g>
          <g className="slice-of-ham" transform="translate(23, 47.890411)">
            <ellipse fill="#E28E8E" cx="46" cy="25.097561" rx="46" ry="23.902439"></ellipse>
            <ellipse fill="#FBABAB" cx="46" cy="23.902439" rx="46" ry="23.902439"></ellipse>
            <path d="M46,47.804878 C20.5949015,47.804878 0,37.1033916 0,23.902439 C0,10.7014865 20.5949015,0 46,0 C71.4050985,0 92,10.7014865 92,23.902439 C92,37.1033916 71.4050985,47.804878 46,47.804878 Z M46,46.6097561 C70.6578897,46.6097561 90.6470588,36.443344 90.6470588,23.902439 C90.6470588,11.3615341 70.6578897,1.19512195 46,1.19512195 C21.3421103,1.19512195 1.35294118,11.3615341 1.35294118,23.902439 C1.35294118,36.443344 21.3421103,46.6097561 46,46.6097561 Z" id="c" fill="#FDD5D5"></path>
            <ellipse fill="#FDD5D5" opacity="0.75" cx="29.0882353" cy="24.5" rx="16.9117647" ry="8.96341463"></ellipse>
          </g>
          <g className="slice-of-ham" transform="translate(18, 45.424658)">
            <ellipse fill="#E28E8E" cx="46" cy="25.097561" rx="46" ry="23.902439"></ellipse>
            <ellipse fill="#FBABAB" cx="46" cy="23.902439" rx="46" ry="23.902439"></ellipse>
            <path d="M46,47.804878 C20.5949015,47.804878 0,37.1033916 0,23.902439 C0,10.7014865 20.5949015,0 46,0 C71.4050985,0 92,10.7014865 92,23.902439 C92,37.1033916 71.4050985,47.804878 46,47.804878 Z M46,46.6097561 C70.6578897,46.6097561 90.6470588,36.443344 90.6470588,23.902439 C90.6470588,11.3615341 70.6578897,1.19512195 46,1.19512195 C21.3421103,1.19512195 1.35294118,11.3615341 1.35294118,23.902439 C1.35294118,36.443344 21.3421103,46.6097561 46,46.6097561 Z" id="c" fill="#FDD5D5"></path>
            <ellipse fill="#FDD5D5" opacity="0.75" cx="29.0882353" cy="24.5" rx="16.9117647" ry="8.96341463"></ellipse>
          </g>
          <g className="slice-of-ham" transform="translate(15, 43.958904)">
            <ellipse fill="#E28E8E" cx="46" cy="25.097561" rx="46" ry="23.902439"></ellipse>
            <ellipse fill="#FBABAB" cx="46" cy="23.902439" rx="46" ry="23.902439"></ellipse>
            <path d="M46,47.804878 C20.5949015,47.804878 0,37.1033916 0,23.902439 C0,10.7014865 20.5949015,0 46,0 C71.4050985,0 92,10.7014865 92,23.902439 C92,37.1033916 71.4050985,47.804878 46,47.804878 Z M46,46.6097561 C70.6578897,46.6097561 90.6470588,36.443344 90.6470588,23.902439 C90.6470588,11.3615341 70.6578897,1.19512195 46,1.19512195 C21.3421103,1.19512195 1.35294118,11.3615341 1.35294118,23.902439 C1.35294118,36.443344 21.3421103,46.6097561 46,46.6097561 Z" id="c" fill="#FDD5D5"></path>
            <ellipse fill="#FDD5D5" opacity="0.75" cx="29.0882353" cy="24.5" rx="16.9117647" ry="8.96341463"></ellipse>
          </g>
          <g className="slice-of-ham" transform="translate(9.5, 42.493151)">
            <ellipse fill="#E28E8E" cx="46" cy="25.097561" rx="46" ry="23.902439"></ellipse>
            <ellipse fill="#FBABAB" cx="46" cy="23.902439" rx="46" ry="23.902439"></ellipse>
            <path d="M46,47.804878 C20.5949015,47.804878 0,37.1033916 0,23.902439 C0,10.7014865 20.5949015,0 46,0 C71.4050985,0 92,10.7014865 92,23.902439 C92,37.1033916 71.4050985,47.804878 46,47.804878 Z M46,46.6097561 C70.6578897,46.6097561 90.6470588,36.443344 90.6470588,23.902439 C90.6470588,11.3615341 70.6578897,1.19512195 46,1.19512195 C21.3421103,1.19512195 1.35294118,11.3615341 1.35294118,23.902439 C1.35294118,36.443344 21.3421103,46.6097561 46,46.6097561 Z" id="c" fill="#FDD5D5"></path>
            <ellipse fill="#FDD5D5" opacity="0.75" cx="29.0882353" cy="24.5" rx="16.9117647" ry="8.96341463"></ellipse>
          </g>
        </g>
        <g style={{cursor: 'pointer'}}
          onMouseEnter={() => this.props.showTooltip('cheese-slices')}
          onMouseLeave={() => this.props.hideTooltip()}>
          <g className="slice-of-cheese" transform="translate(101.000000, 12.000000)">
            <path d="M47.6672019,14.7824288 L119.592272,54.2268962 C121.045008,55.023592 121.576834,56.8471167 120.780138,58.2998527 C120.5715,58.680294 120.28282,59.0109505 119.93401,59.2690148 L81.1539142,87.9601758 C80.1384398,88.7114668 78.7611469,88.7461822 77.7091126,88.0470038 L6.17331204,40.5045543 C4.793409,39.5874755 4.41821588,37.7254037 5.33529474,36.3455007 C5.60893371,35.9337638 5.98008472,35.5960327 6.41573943,35.3623437 L44.8065658,14.7691648 C45.7009633,14.2894021 46.7772918,14.2943927 47.6672019,14.7824288 Z" fill="#F1CD1F"></path>
            <path d="M47.6672019,13.7824288 L119.592272,53.2268962 C121.045008,54.023592 121.576834,55.8471167 120.780138,57.2998527 C120.5715,57.680294 120.28282,58.0109505 119.93401,58.2690148 L81.1539142,86.9601758 C80.1384398,87.7114668 78.7611469,87.7461822 77.7091126,87.0470038 L6.17331204,39.5045543 C4.793409,38.5874755 4.41821588,36.7254037 5.33529474,35.3455007 C5.60893371,34.9337638 5.98008472,34.5960327 6.41573943,34.3623437 L44.8065658,13.7691648 C45.7009633,13.2894021 46.7772918,13.2943927 47.6672019,13.7824288 Z" fill="#FFDE40"></path>
            <ellipse fill="#F1CD1F" cx="40" cy="23.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="46" cy="48.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="51.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="76.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="34.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="45.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="103" cy="59.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="90" cy="74.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="53.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="53" cy="23.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="63" cy="41.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="93" cy="45.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="60.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="43" cy="32.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="24" cy="42.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="29.5" cy="36.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="37.5" cy="40.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="70.5" cy="64.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="87.5" cy="61.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="59.5" cy="56.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="55.5" cy="38.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="58" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="101" cy="50.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="34" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="38.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="96" cy="66.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="80" cy="65.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="42.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="36" cy="47.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="57" cy="61.75" rx="1" ry="1"></ellipse>
          </g>
          <g className="slice-of-cheese" transform="translate(102.000000, 9.000000)">
            <path d="M47.6672019,14.7824288 L119.592272,54.2268962 C121.045008,55.023592 121.576834,56.8471167 120.780138,58.2998527 C120.5715,58.680294 120.28282,59.0109505 119.93401,59.2690148 L81.1539142,87.9601758 C80.1384398,88.7114668 78.7611469,88.7461822 77.7091126,88.0470038 L6.17331204,40.5045543 C4.793409,39.5874755 4.41821588,37.7254037 5.33529474,36.3455007 C5.60893371,35.9337638 5.98008472,35.5960327 6.41573943,35.3623437 L44.8065658,14.7691648 C45.7009633,14.2894021 46.7772918,14.2943927 47.6672019,14.7824288 Z" fill="#F1CD1F"></path>
            <path d="M47.6672019,13.7824288 L119.592272,53.2268962 C121.045008,54.023592 121.576834,55.8471167 120.780138,57.2998527 C120.5715,57.680294 120.28282,58.0109505 119.93401,58.2690148 L81.1539142,86.9601758 C80.1384398,87.7114668 78.7611469,87.7461822 77.7091126,87.0470038 L6.17331204,39.5045543 C4.793409,38.5874755 4.41821588,36.7254037 5.33529474,35.3455007 C5.60893371,34.9337638 5.98008472,34.5960327 6.41573943,34.3623437 L44.8065658,13.7691648 C45.7009633,13.2894021 46.7772918,13.2943927 47.6672019,13.7824288 Z" fill="#FFDE40"></path>
            <ellipse fill="#F1CD1F" cx="40" cy="23.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="46" cy="48.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="51.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="76.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="34.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="45.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="103" cy="59.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="90" cy="74.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="53.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="53" cy="23.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="63" cy="41.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="93" cy="45.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="60.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="43" cy="32.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="24" cy="42.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="29.5" cy="36.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="37.5" cy="40.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="70.5" cy="64.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="87.5" cy="61.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="59.5" cy="56.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="55.5" cy="38.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="58" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="101" cy="50.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="34" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="38.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="96" cy="66.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="80" cy="65.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="42.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="36" cy="47.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="57" cy="61.75" rx="1" ry="1"></ellipse>
          </g>
          <g className="slice-of-cheese" transform="translate(103.000000, 6.000000)">
            <path d="M47.6672019,14.7824288 L119.592272,54.2268962 C121.045008,55.023592 121.576834,56.8471167 120.780138,58.2998527 C120.5715,58.680294 120.28282,59.0109505 119.93401,59.2690148 L81.1539142,87.9601758 C80.1384398,88.7114668 78.7611469,88.7461822 77.7091126,88.0470038 L6.17331204,40.5045543 C4.793409,39.5874755 4.41821588,37.7254037 5.33529474,36.3455007 C5.60893371,35.9337638 5.98008472,35.5960327 6.41573943,35.3623437 L44.8065658,14.7691648 C45.7009633,14.2894021 46.7772918,14.2943927 47.6672019,14.7824288 Z" fill="#F1CD1F"></path>
            <path d="M47.6672019,13.7824288 L119.592272,53.2268962 C121.045008,54.023592 121.576834,55.8471167 120.780138,57.2998527 C120.5715,57.680294 120.28282,58.0109505 119.93401,58.2690148 L81.1539142,86.9601758 C80.1384398,87.7114668 78.7611469,87.7461822 77.7091126,87.0470038 L6.17331204,39.5045543 C4.793409,38.5874755 4.41821588,36.7254037 5.33529474,35.3455007 C5.60893371,34.9337638 5.98008472,34.5960327 6.41573943,34.3623437 L44.8065658,13.7691648 C45.7009633,13.2894021 46.7772918,13.2943927 47.6672019,13.7824288 Z" fill="#FFDE40"></path>
            <ellipse fill="#F1CD1F" cx="40" cy="23.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="46" cy="48.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="51.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="76.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="34.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="45.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="103" cy="59.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="90" cy="74.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="53.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="53" cy="23.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="63" cy="41.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="93" cy="45.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="60.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="43" cy="32.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="24" cy="42.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="29.5" cy="36.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="37.5" cy="40.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="70.5" cy="64.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="87.5" cy="61.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="59.5" cy="56.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="55.5" cy="38.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="58" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="101" cy="50.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="34" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="38.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="96" cy="66.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="80" cy="65.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="42.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="36" cy="47.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="57" cy="61.75" rx="1" ry="1"></ellipse>
          </g>
          <g className="slice-of-cheese" transform="translate(105.000000, 3.000000)">
            <path d="M47.6672019,14.7824288 L119.592272,54.2268962 C121.045008,55.023592 121.576834,56.8471167 120.780138,58.2998527 C120.5715,58.680294 120.28282,59.0109505 119.93401,59.2690148 L81.1539142,87.9601758 C80.1384398,88.7114668 78.7611469,88.7461822 77.7091126,88.0470038 L6.17331204,40.5045543 C4.793409,39.5874755 4.41821588,37.7254037 5.33529474,36.3455007 C5.60893371,35.9337638 5.98008472,35.5960327 6.41573943,35.3623437 L44.8065658,14.7691648 C45.7009633,14.2894021 46.7772918,14.2943927 47.6672019,14.7824288 Z" fill="#F1CD1F"></path>
            <path d="M47.6672019,13.7824288 L119.592272,53.2268962 C121.045008,54.023592 121.576834,55.8471167 120.780138,57.2998527 C120.5715,57.680294 120.28282,58.0109505 119.93401,58.2690148 L81.1539142,86.9601758 C80.1384398,87.7114668 78.7611469,87.7461822 77.7091126,87.0470038 L6.17331204,39.5045543 C4.793409,38.5874755 4.41821588,36.7254037 5.33529474,35.3455007 C5.60893371,34.9337638 5.98008472,34.5960327 6.41573943,34.3623437 L44.8065658,13.7691648 C45.7009633,13.2894021 46.7772918,13.2943927 47.6672019,13.7824288 Z" fill="#FFDE40"></path>
            <ellipse fill="#F1CD1F" cx="40" cy="23.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="46" cy="48.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="51.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="76.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="34.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="45.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="103" cy="59.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="90" cy="74.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="53.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="53" cy="23.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="63" cy="41.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="93" cy="45.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="60.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="43" cy="32.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="24" cy="42.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="29.5" cy="36.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="37.5" cy="40.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="70.5" cy="64.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="87.5" cy="61.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="59.5" cy="56.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="55.5" cy="38.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="58" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="101" cy="50.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="34" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="38.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="96" cy="66.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="80" cy="65.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="42.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="36" cy="47.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="57" cy="61.75" rx="1" ry="1"></ellipse>
          </g>
          <g className="slice-of-cheese" transform="translate(108.000000, 0.000000)">
            <path d="M47.6672019,14.7824288 L119.592272,54.2268962 C121.045008,55.023592 121.576834,56.8471167 120.780138,58.2998527 C120.5715,58.680294 120.28282,59.0109505 119.93401,59.2690148 L81.1539142,87.9601758 C80.1384398,88.7114668 78.7611469,88.7461822 77.7091126,88.0470038 L6.17331204,40.5045543 C4.793409,39.5874755 4.41821588,37.7254037 5.33529474,36.3455007 C5.60893371,35.9337638 5.98008472,35.5960327 6.41573943,35.3623437 L44.8065658,14.7691648 C45.7009633,14.2894021 46.7772918,14.2943927 47.6672019,14.7824288 Z" fill="#F1CD1F"></path>
            <path d="M47.6672019,13.7824288 L119.592272,53.2268962 C121.045008,54.023592 121.576834,55.8471167 120.780138,57.2998527 C120.5715,57.680294 120.28282,58.0109505 119.93401,58.2690148 L81.1539142,86.9601758 C80.1384398,87.7114668 78.7611469,87.7461822 77.7091126,87.0470038 L6.17331204,39.5045543 C4.793409,38.5874755 4.41821588,36.7254037 5.33529474,35.3455007 C5.60893371,34.9337638 5.98008472,34.5960327 6.41573943,34.3623437 L44.8065658,13.7691648 C45.7009633,13.2894021 46.7772918,13.2943927 47.6672019,13.7824288 Z" fill="#FFDE40"></path>
            <ellipse fill="#F1CD1F" cx="40" cy="23.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="46" cy="48.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="51.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="76.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="71" cy="34.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="45.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="103" cy="59.5" rx="3" ry="2.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="90" cy="74.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="83" cy="53.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="53" cy="23.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="63" cy="41.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="93" cy="45.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="60.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="43" cy="32.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="24" cy="42.5" rx="2" ry="1.5"></ellipse>
            <ellipse fill="#F1CD1F" cx="29.5" cy="36.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="37.5" cy="40.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="70.5" cy="64.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="87.5" cy="61.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="59.5" cy="56.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="55.5" cy="38.25" rx="1.5" ry="1.25"></ellipse>
            <ellipse fill="#F1CD1F" cx="58" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="101" cy="50.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="34" cy="30.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="49" cy="38.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="96" cy="66.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="80" cy="65.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="76" cy="42.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="36" cy="47.75" rx="1" ry="1"></ellipse>
            <ellipse fill="#F1CD1F" cx="57" cy="61.75" rx="1" ry="1"></ellipse>
          </g>
        </g>
      </g>
    )
  }
}

Platter.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  timeline: undefined,
}

export default Platter
