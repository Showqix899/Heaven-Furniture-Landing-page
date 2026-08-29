import { useEffect, useRef } from 'react'

export function GrowingTreesSVG() {
  const svgRef = useRef(null)

  useEffect(() => {
    if (!svgRef.current) return

    const style = document.createElement('style')
    style.textContent = `
      @keyframes growTrunk {
        from {
          height: 0;
        }
        to {
          height: 150px;
        }
      }

      @keyframes growBranches {
        from {
          stroke-dashoffset: 300;
          opacity: 0;
        }
        to {
          stroke-dashoffset: 0;
          opacity: 1;
        }
      }

      @keyframes fadeInLeaves {
        from {
          opacity: 0;
          r: 0;
        }
        to {
          opacity: 0.8;
          r: 8px;
        }
      }

      .tree-trunk {
        animation: growTrunk 2s ease-out forwards;
        transform-origin: bottom;
      }

      .tree-branch {
        stroke-dasharray: 300;
        animation: growBranches 2.5s ease-out forwards;
      }

      .tree-branch-1 {
        animation-delay: 0.3s;
      }

      .tree-branch-2 {
        animation-delay: 0.6s;
      }

      .tree-branch-3 {
        animation-delay: 0.9s;
      }

      .tree-leaves {
        animation: fadeInLeaves 1.5s ease-out forwards;
      }

      .tree-leaves-1 {
        animation-delay: 1.5s;
      }

      .tree-leaves-2 {
        animation-delay: 1.8s;
      }

      .tree-leaves-3 {
        animation-delay: 2.1s;
      }

      .tree-foliage {
        opacity: 0;
        animation: fadeInLeaves 1.5s ease-out forwards;
      }
    `
    svgRef.current.appendChild(style)
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 500"
      className="w-full h-auto"
      style={{ filter: 'drop-shadow(0 20px 40px rgba(19, 31, 29, 0.3))' }}
    >
      {/* Background gradient */}
      <defs>
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(30, 51, 46, 0.1)" />
          <stop offset="100%" stopColor="rgba(19, 31, 29, 0.05)" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#skyGradient)" />

      {/* Tree 1 - Left */}
      <g>
        {/* Trunk */}
        <rect className="tree-trunk" x="120" y="200" width="12" height="150" fill="#8A5D3A" />

        {/* Branches */}
        <line className="tree-branch tree-branch-1" x1="126" y1="250" x2="90" y2="220" stroke="#A9744C" strokeWidth="3" strokeLinecap="round" />
        <line className="tree-branch tree-branch-2" x1="126" y1="280" x2="160" y2="240" stroke="#A9744C" strokeWidth="3" strokeLinecap="round" />
        <line className="tree-branch tree-branch-3" x1="126" y1="310" x2="100" y2="340" stroke="#A9744C" strokeWidth="3" strokeLinecap="round" />

        {/* Foliage circles */}
        <circle className="tree-foliage" cx="126" cy="180" r="45" fill="#DEC48E" opacity="0.7" />
        <circle className="tree-foliage" cx="80" cy="210" r="35" fill="#DEC48E" opacity="0.6" style={{ animationDelay: '1.8s' }} />
        <circle className="tree-foliage" cx="160" cy="200" r="40" fill="#DEC48E" opacity="0.6" style={{ animationDelay: '1.9s' }} />
      </g>

      {/* Tree 2 - Center-Right */}
      <g>
        {/* Trunk */}
        <rect className="tree-trunk" x="450" y="180" width="14" height="170" fill="#8A5D3A" />

        {/* Branches */}
        <line className="tree-branch tree-branch-1" x1="457" y1="240" x2="410" y2="200" stroke="#A9744C" strokeWidth="3" strokeLinecap="round" />
        <line className="tree-branch tree-branch-2" x1="457" y1="280" x2="510" y2="240" stroke="#A9744C" strokeWidth="3" strokeLinecap="round" />
        <line className="tree-branch tree-branch-3" x1="457" y1="320" x2="430" y2="370" stroke="#A9744C" strokeWidth="3" strokeLinecap="round" />

        {/* Foliage circles */}
        <circle className="tree-foliage" cx="457" cy="140" r="50" fill="#DEC48E" opacity="0.7" />
        <circle className="tree-foliage" cx="400" cy="180" r="40" fill="#DEC48E" opacity="0.6" style={{ animationDelay: '1.8s' }} />
        <circle className="tree-foliage" cx="510" cy="170" r="45" fill="#DEC48E" opacity="0.6" style={{ animationDelay: '1.9s' }} />
        <circle className="tree-foliage" cx="480" cy="120" r="35" fill="#DEC48E" opacity="0.5" style={{ animationDelay: '2s' }} />
      </g>

      {/* Tree 3 - Right (Tallest) */}
      <g>
        {/* Trunk */}
        <rect className="tree-trunk" x="680" y="150" width="16" height="200" fill="#8A5D3A" />

        {/* Branches */}
        <line className="tree-branch tree-branch-1" x1="688" y1="220" x2="640" y2="180" stroke="#A9744C" strokeWidth="4" strokeLinecap="round" />
        <line className="tree-branch tree-branch-2" x1="688" y1="270" x2="740" y2="220" stroke="#A9744C" strokeWidth="4" strokeLinecap="round" />
        <line className="tree-branch tree-branch-3" x1="688" y1="320" x2="660" y2="380" stroke="#A9744C" strokeWidth="4" strokeLinecap="round" />

        {/* Foliage circles */}
        <circle className="tree-foliage" cx="688" cy="100" r="55" fill="#DEC48E" opacity="0.7" />
        <circle className="tree-foliage" cx="630" cy="150" r="45" fill="#DEC48E" opacity="0.6" style={{ animationDelay: '1.8s' }} />
        <circle className="tree-foliage" cx="740" cy="140" r="50" fill="#DEC48E" opacity="0.6" style={{ animationDelay: '1.9s' }} />
        <circle className="tree-foliage" cx="710" cy="85" r="40" fill="#DEC48E" opacity="0.5" style={{ animationDelay: '2s' }} />
        <circle className="tree-foliage" cx="670" cy="90" r="35" fill="#DEC48E" opacity="0.5" style={{ animationDelay: '2.1s' }} />
      </g>

      {/* Decorative text */}
      <text
        x="400"
        y="450"
        textAnchor="middle"
        fontSize="16"
        fontFamily="Work Sans, sans-serif"
        fill="#DEC48E"
        opacity="0.6"
        letterSpacing="0.08em"
        style={{ animation: 'fadeInLeaves 1.5s ease-out 2.5s forwards', opacity: 0 }}
      >
        FROM TIMBER TO TREASURE
      </text>
    </svg>
  )
}

export default GrowingTreesSVG
