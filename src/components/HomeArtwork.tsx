import grain from '../assets/grain.webp'

/** Original architectural collage: a home built from stone blocks under a low sun. */
export default function HomeArtwork() {
  const faces: [string, string][] = [
    ['M300 250 432 312V640H300Z', '#0A3321'],
    ['M96 250 198 150 300 250V640H96Z', '#0F5A38'],
    ['M198 150 330 214 432 312 300 250Z', '#B08D5B'],
    ['M162 640V440a36 36 0 0 1 72 0v200Z', '#06241A'],
    ['M174 640V444a26 26 0 0 1 40-22v218Z', '#D9B77E'],
    ['M338 376l52 22v80l-52-14Z', '#E8CE9C'],
    ['M0 548l142 38v114H0Z', '#0B3D2A'],
    ['M142 640h132v20h24v20h24v20H142Z', '#8C6D40'],
    ['M298 590 520 540V700H298Z', '#C9B48A'],
  ]
  return (
    <svg
      viewBox="0 0 520 700" preserveAspectRatio="xMidYMax slice" className="size-full" role="img"
      aria-label="Illustration of a stone house with a warmly lit arched doorway under a green sun"
    >
      <defs>
        <pattern id="grain" width="256" height="256" patternUnits="userSpaceOnUse"><image href={grain} width="256" height="256" /></pattern>
      </defs>
      <rect width="520" height="700" fill="#E8EBDD" />
      <rect width="520" height="700" fill="url(#grain)" />
      <g fill="none" stroke="#10201A" strokeOpacity="0.16">
        {[150, 205, 265].map((r) => <circle key={r} cx="370" cy="190" r={r} />)}
      </g>
      <circle cx="370" cy="190" r="104" fill="#0F5A38" />
      <circle cx="370" cy="190" r="104" fill="url(#grain)" />
      {faces.map(([d, fill]) => (
        <g key={d}><path d={d} fill={fill} /><path d={d} fill="url(#grain)" /><path d={d} fill="url(#grain)" transform="translate(0 0)" /></g>
      ))}
      <path d="M300 250 432 420V640H300Z" fill="#000" opacity="0.22" />
    </svg>
  )
}
