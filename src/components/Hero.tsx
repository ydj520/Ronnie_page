import type { Profile } from '../data/profile'

type HeroProps = {
  profile: Profile
}

function Hero({ profile }: HeroProps) {
  return (
    <header className="hero" id="intro">
      <div className="hero__inner">
        <p className="hero__eyebrow">个人主页</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__focus">
          <span className="hero__focus-label">现在关注</span>{' '}
          {profile.focus}
        </p>
        <a className="hero__action" href="#projects">
          查看项目
        </a>
      </div>
    </header>
  )
}

export default Hero
