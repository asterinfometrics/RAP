import logoImg from '../../assets/logo.png'
import clientsBgImg from '../../assets/clients-bg.jpg'
import baashyaamImg from '../../assets/clients logo/baashyaam.png'
import induhousingImg from '../../assets/clients logo/induhousing.png'
import vooraImg from '../../assets/clients logo/voora.png'
import '../../styles/HomeSections.css'
import './ClientsSection.css'

const ORBIT_RINGS = [
  {
    id: 'inner',
    speedClass: 'is-inner',
    clients: [
      {
        id: 'voora',
        name: 'VOORA',
        sub: 'Property Dev',
        angle: 0,
        accent: '#c37b09',
        hideName: true,
        crest: (
          <img
            src={vooraImg}
            alt="Voora"
            className="cl-orbit-node__img"
            loading="lazy"
          />
        ),
      },
      {
        id: 'indu',
        name: 'INDU HOUSING',
        sub: 'Residential',
        angle: 120,
        accent: '#0c6b4f',
        hideName: true,
        crest: (
          <img
            src={induhousingImg}
            alt="Indu Housing"
            className="cl-orbit-node__img"
            loading="lazy"
          />
        ),
      },
      {
        id: 'baashyaam',
        name: 'BAASHYAAM',
        sub: 'Constructions',
        angle: 240,
        accent: '#1d4ed8',
        hideName: true,
        crest: (
          <img
            src={baashyaamImg}
            alt="Baashyaam"
            className="cl-orbit-node__img"
            loading="lazy"
          />
        ),
      },
    ],
  },
  {
    id: 'mid',
    speedClass: 'is-mid',
    clients: [
      {
        id: 'casagrand',
        name: 'CASAGRAND',
        sub: 'Homes',
        angle: 45,
        accent: '#161816',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="8" y="8" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2.5" />
            <path d="M21 13.5a6.2 6.2 0 100 9" stroke="#c37b09" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: 'appaswamy',
        name: 'APPASWAMY',
        sub: 'Estates',
        angle: 135,
        accent: '#0c6b4f',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M9 28L18 8l9 20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 21h10" stroke="#c37b09" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: 'radiance',
        name: 'RADIANCE',
        sub: 'Realty',
        angle: 225,
        accent: '#39c958',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="5" fill="#0c6b4f" />
            <path
              d="M18 6v4M18 26v4M6 18h4M26 18h4M9.5 9.5l3 3M23.5 23.5l3 3M26.5 9.5l-3 3M12.5 23.5l-3 3"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
      {
        id: 'dra',
        name: 'DRA HOMES',
        sub: 'Builders',
        angle: 315,
        accent: '#c37b09',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <polygon points="18,7 28,18 18,29 8,18" stroke="currentColor" strokeWidth="2.3" />
            <circle cx="18" cy="18" r="3.5" fill="#c37b09" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'outer',
    speedClass: 'is-outer',
    clients: [
      {
        id: 'alliance',
        name: 'ALLIANCE',
        sub: 'Group',
        angle: 18,
        accent: '#1d4ed8',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <polygon points="18,7 29,27 7,27" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
            <polygon points="18,15 23.5,24.5 12.5,24.5" fill="#0c6b4f" />
          </svg>
        ),
      },
      {
        id: 'gsquare',
        name: 'G SQUARE',
        sub: 'Plots',
        angle: 90,
        accent: '#39c958',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="8" y="8" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2.4" />
            <path d="M18 8v20M8 18h20" stroke="#39c958" strokeWidth="2" />
          </svg>
        ),
      },
      {
        id: 'brigade',
        name: 'BRIGADE',
        sub: 'Developers',
        angle: 162,
        accent: '#1d4ed8',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="9" y="13" width="5" height="15" rx="1" fill="currentColor" />
            <rect x="16" y="8" width="5" height="20" rx="1" fill="#0c6b4f" />
            <rect x="23" y="16" width="5" height="12" rx="1" fill="currentColor" />
          </svg>
        ),
      },
      {
        id: 'puravankara',
        name: 'PURVA',
        sub: 'Landmarks',
        angle: 234,
        accent: '#0c6b4f',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M12 27V10h7.5a5 5 0 010 10H12" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="24.5" cy="24" r="3" fill="#c37b09" />
          </svg>
        ),
      },
      {
        id: 'xsreal',
        name: 'XS REAL',
        sub: 'Projects',
        angle: 306,
        accent: '#161816',
        crest: (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M10 10l16 16M26 10L10 26" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="18" cy="18" r="3" fill="#0c6b4f" />
          </svg>
        ),
      },
    ],
  },
]

export default function ClientsSection() {
  return (
    <div className="rv-bleed">
      <section
        className="rv-section rv-section--white cl-section"
        aria-label="Our Clients Network"
        style={{ '--cl-bg-image': `url(${clientsBgImg})` }}
      >
        <div className="cl-bg-layer" aria-hidden="true" />
        <div className="rv-inner cl-inner">
          {/* Pure Visual Client Topology Diagram (RAP Venture Hub + Orbiting Client Logos) */}
          <div className="cl-topology-band">
            <div className="cl-topology-stage">
              {/* True 1:1 Concentric Circular Orbit Wheel */}
              <div className="cl-orbit-wheel">
                <svg
                  className="cl-orbit-svg"
                  viewBox="0 0 600 600"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="300" cy="300" r="96" className="cl-orbit-arc cl-orbit-arc--inner" />
                  <circle cx="300" cy="300" r="178" className="cl-orbit-arc cl-orbit-arc--mid" />
                  <circle cx="300" cy="300" r="260" className="cl-orbit-arc cl-orbit-arc--outer" />
                  <circle cx="300" cy="300" r="64" className="cl-orbit-core-halo" />
                </svg>

                {/* Center Hub: RAP Venture Logo */}
                <div className="cl-orbit-center" title="RAP Venture — Real Estate Network Hub">
                  <img
                    src={logoImg}
                    alt="RAP Venture"
                    className="cl-orbit-center__logo"
                    loading="lazy"
                  />
                </div>

                {/* Rotating Circular Ring Tracks */}
                {ORBIT_RINGS.map((ring) => (
                  <div
                    key={ring.id}
                    className={`cl-orbit-track cl-orbit-track--${ring.id}`}
                  >
                    <div className={`cl-orbit-spinner ${ring.speedClass}`}>
                      {ring.clients.map((client) => (
                        <div
                          key={client.id}
                          className="cl-orbit-arm"
                          style={{ '--angle': `${client.angle}deg` }}
                        >
                          <div className="cl-orbit-anchor">
                            <div className={`cl-orbit-counter ${ring.speedClass}`}>
                              <div
                                className="cl-orbit-node"
                                style={{ '--node-accent': client.accent }}
                                title={`${client.name} — ${client.sub}`}
                              >
                                <span
                                  className={`cl-orbit-node__crest${client.hideName ? ' cl-orbit-node__crest--img' : ''
                                    }`}
                                >
                                  {client.crest}
                                </span>
                                {!client.hideName && (
                                  <span className="cl-orbit-node__name">{client.name}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
