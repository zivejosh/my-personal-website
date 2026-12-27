import heroImage from '../../assets/Home_Page_Assets/Josh_Zive_BuildingPC.webp';

// Everything shares one 900 x 1180 canvas, so notes stay on target at any size.
// The photo sits at y=90 and is 980 tall. Each line runs from its note to the thing it names.
const notes = [
  { text: 'phone, on lamp duty', x: 46, y: 58, line: 'M462,44 C505,48 528,110 518,196', head: 'M518,196 l-15,-19 M518,196 l13,-21' },
  { text: 'the patient', x: 200, y: 1146, line: 'M452,1128 C520,1112 575,1040 588,925', head: 'M588,925 l-17,16 M588,925 l12,20' },
  { text: 'dinner', x: 652, y: 1146, line: 'M782,1124 C835,1090 868,950 864,812', head: 'M864,812 l-14,20 M864,812 l15,18' },
];

function AnnotatedPhoto() {
  return (
    <svg className="annotated-photo" viewBox="0 0 900 1180" role="img" aria-label="Josh building a PC on a bed by lamplight, with a phone on a tripod as a lamp and a bag of chips nearby">
      <image href={heroImage} x="0" y="90" width="900" height="980" />
      <rect className="lights-off" x="0" y="90" width="900" height="980" />
      {notes.map(({ text, x, y, line, head }) => (
        <g key={text} className="note">
          <text x={x} y={y}>{text}</text>
          <path d={line} pathLength="1" className="note-shadow" />
          <path d={line} pathLength="1" className="note-line" />
          <path d={head} className="note-shadow note-head" />
          <path d={head} className="note-line note-head" />
        </g>
      ))}
    </svg>
  );
}

export default AnnotatedPhoto;
