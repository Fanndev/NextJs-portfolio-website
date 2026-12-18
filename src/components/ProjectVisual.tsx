import {
  Layers,
  PanelsTopLeft,
  Globe2,
  Database,
  ChevronRight,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  ArrowUpRight,
  Box,
} from 'lucide-react'
import type { Project } from '../data'

export default function ProjectVisual({ kind }: { kind: Project['kind'] }) {
  return (
    <div className={`project-visual visual-${kind}`} aria-hidden="true">
      <span className="visual-caption mono">VISUALISASI KONSEP</span>
      {kind === 'campus' && (
        <div className="campus-window">
          <div className="preview-sidebar">
            <span className="campus-symbol">
              <Layers size={16} />
            </span>
            <i />
            <i className="active" />
            <i />
            <i />
            <div className="sidebar-bottom" />
          </div>
          <div className="campus-content">
            <div className="preview-top">
              <span>
                Cloud Campus
                <span className="preview-breadcrumb"> / Overview</span>
              </span>
              <span className="preview-avatar">F</span>
            </div>
            <div className="campus-greeting">
              Ruang tumbuh,
              <br />
              <strong>tanpa batas.</strong>
              <span>Learning. Connected.</span>
            </div>
            <div className="dashboard-cards">
              <div>
                <span>
                  <PanelsTopLeft size={12} /> Akademik
                </span>
                <b>KRS Online</b>
                <i />
              </div>
              <div>
                <span>
                  <Globe2 size={12} /> E-learning
                </span>
                <b>Ruang Kelas</b>
                <i />
              </div>
              <div>
                <span>
                  <Database size={12} /> Terintegrasi
                </span>
                <b>Satu Platform</b>
                <i />
              </div>
            </div>
            <div className="dashboard-chart">
              <div>
                <span>Aktivitas belajar</span>
                <span>
                  Semester ini <ChevronRight size={9} />
                </span>
              </div>
              <svg viewBox="0 0 400 60">
                <defs>
                  <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#87b966" stopOpacity=".3" />
                    <stop offset="1" stopColor="#87b966" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 55L0 45 30 40 60 47 90 25 120 34 150 28 180 36 210 16 240 25 270 10 300 18 330 8 360 16 400 3V60H0Z"
                  fill="url(#chart-fill)"
                />
                <path
                  d="M0 45 30 40 60 47 90 25 120 34 150 28 180 36 210 16 240 25 270 10 300 18 330 8 360 16 400 3"
                  stroke="#88ba6b"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
      {kind === 'store' && (
        <div className="store-window">
          <div className="store-nav">
            <b>
              unramart<span>✳</span>
            </b>
            <span>Find your campus favorites.</span>
            <ShoppingBag size={14} />
          </div>
          <div className="store-headline">
            <span>
              BUATAN MAHASISWA.
              <br />
              <b>BUAT KAMU.</b>
            </span>
            <div className="store-star">✳</div>
          </div>
          <div className="store-products">
            <div>
              <div className="product-object tote">
                <span>u.</span>
              </div>
              <span>Everyday essentials</span>
            </div>
            <div>
              <div className="product-object mug">
                <span>u.</span>
              </div>
              <span>A little pick-me-up</span>
            </div>
            <div>
              <div className="product-object book">
                <span>
                  GOOD
                  <br />
                  IDEAS.
                </span>
              </div>
              <span>For your next big idea</span>
            </div>
          </div>
          <div className="store-footer">
            <span>Local ideas. Campus spirit.</span>
            <ArrowRight size={13} />
          </div>
        </div>
      )}
      {kind === 'exit' && (
        <>
          <div className="exit-grid" />
          <div className="exit-orbit" />
          <div className="exit-title">
            EXIT<span>BY MISYKAT</span>
          </div>
          <span className="exit-star star-one">✦</span>
          <span className="exit-star star-two">✧</span>
          <div className="exit-pill">
            <Sparkles size={12} /> ENTER ANOTHER DIMENSION{' '}
            <ArrowUpRight size={12} />
          </div>
          <span className="exit-japanese">想像の先へ</span>
        </>
      )}
      {kind === 'pc' && (
        <>
          <div className="pc-grid" />
          <div className="pc-label mono">
            BUILD YOUR
            <br />
            <b>OWN WORLD.</b>
          </div>
          <div className="pc-case">
            <div className="pc-case-front">
              <div className="pc-fan" />
              <div className="pc-fan" />
              <div className="pc-fan" />
            </div>
            <div className="pc-case-side">
              <div className="pc-board" />
              <div className="pc-gpu" />
              <div className="pc-wire" />
            </div>
            <div className="pc-case-top" />
          </div>
          <span className="pc-axis mono">X / Y / Z</span>
          <div className="pc-controls">
            <Box size={12} />
            <span>ROTATE · EXPLORE · CREATE</span>
          </div>
        </>
      )}
    </div>
  )
}
