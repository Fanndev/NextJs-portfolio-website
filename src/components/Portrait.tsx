import { profile } from '../data'

export default function Portrait() {
  return (
    <div className="portrait-composition">
      <div className="portrait-glow" aria-hidden="true" />
      <figure className="portrait-subject">
        <img
          src={profile.photo}
          alt="Mohamad Irfan Fadhlurrahman mengenakan jas dan dasi"
          width={1254}
          height={1254}
          fetchPriority="high"
          decoding="async"
        />
      </figure>
    </div>
  )
}
