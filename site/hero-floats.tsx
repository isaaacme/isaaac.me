import Image from 'next/image';
import { SketchCalendar, SketchChat, SketchCheck, SketchClock, SketchMail, SketchTimer } from './sketch';

type FloatCopy = {
  note: string;
  sprints: string;
  sync: string;
  deadlines: string;
  meetings: string;
  launch: string;
  launchSub: string;
  time: string;
  tasks: readonly { n: string; name: string; date: string; pct: string }[];
};

type Shot = { src: string; alt: string };

const AVATARS: Record<number, { initials: string; hue: string }[]> = {
  0: [
    { initials: 'FX', hue: 'var(--accent-deep)' },
    { initials: 'AK', hue: 'var(--bg)' },
  ],
  1: [
    { initials: 'SM', hue: 'var(--bg)' },
    { initials: 'MY', hue: 'var(--accent-deep)' },
  ],
};

function GroupImage({ shot }: { shot: Shot }) {
  return (
    <span className="hero-group__img">
      <Image src={shot.src} alt="" fill sizes="340px" />
    </span>
  );
}

export function HeroFloats({ floats, shots }: { floats: FloatCopy; shots: Shot[] }) {
  const scattered = shots.slice(0, 3);
  const backdrops = shots.slice(3, 7);
  return (
    <div className="hero-floats" aria-hidden="true">
      {/* scattered project shots */}
      {scattered.map((shot, i) => (
        <div key={shot.src} className={`hero-float hero-shot hero-shot--${i + 1}`}>
          <div className="hero-float__spin" style={{ '--dy': '40px' } as React.CSSProperties}>
            <span className="hero-shot__frame">
              <Image src={shot.src} alt={shot.alt} fill sizes="300px" />
            </span>
          </div>
        </div>
      ))}

      {/* top inline-start: sticky note + shot card with check */}
      <div className="hero-float hero-float--note">
        <div className="hero-float__spin" style={{ '--r0': '2deg', '--r1': '3deg', '--d': '0.4s' } as React.CSSProperties}>
          <div className="hero-note">
            <span className="hero-note__pin" />
            <p>{floats.note}</p>
          </div>
        </div>
        <div className="hero-float__spin" style={{ '--r0': '6deg', '--r1': '12deg', '--d': '0.6s' } as React.CSSProperties}>
          <div className="hero-fcheck">
            <GroupImage shot={backdrops[0]} />
            <span className="hero-fcheck__card">
              <span className="hero-fcheck__badge">
                <SketchCheck />
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* bottom inline-start: active sprints over a project shot */}
      <div className="hero-float hero-float--sprints">
        <div
          className="hero-float__spin"
          style={{ '--dy': '50px', '--r0': '-5deg', '--r1': '-4deg', '--d': '0.8s' } as React.CSSProperties}
        >
          <div className="hero-group">
            <GroupImage shot={backdrops[1]} />
            <span className="hero-group__label">{floats.sprints}</span>
            <div className="hero-group__cards">
              {floats.tasks.map((task, i) => (
                <div key={task.name} className="hero-task">
                  <div className="hero-task__top">
                    <span className={`hero-task__badge ${i === 0 ? 'is-orange' : 'is-green'}`}>{task.n}</span>
                    <span className="hero-task__name">{task.name}</span>
                    <span className="hero-task__avatars">
                      {AVATARS[i].map((avatar) => (
                        <span
                          key={avatar.initials}
                          className="hero-task__avatar"
                          style={{ backgroundColor: avatar.hue }}
                        >
                          {avatar.initials}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="hero-task__track">
                    <span className="hero-task__date">{task.date}</span>
                    <span className="hero-task__bar">
                      <span
                        className={`hero-task__fill ${i === 0 ? '' : 'is-over'}`}
                        style={{ width: `${task.pct}%` }}
                      />
                    </span>
                    <span className="hero-task__pct">{task.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* bottom inline-end: seamless sync over a project shot */}
      <div className="hero-float hero-float--sync">
        <div
          className="hero-float__spin"
          style={{ '--dy': '50px', '--r0': '5deg', '--r1': '4deg', '--d': '1s' } as React.CSSProperties}
        >
          <div className="hero-group">
            <GroupImage shot={backdrops[2]} />
            <span className="hero-group__label">{floats.sync}</span>
            <div className="hero-group__cards hero-sync__row">
              <span className="hero-sync__app">
                <SketchMail />
              </span>
              <span className="hero-sync__app">
                <SketchChat />
              </span>
              <span className="hero-sync__app">
                <SketchCalendar />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* top inline-end: deadlines over a project shot + timer */}
      <div className="hero-float hero-float--deadlines">
        <div
          className="hero-float__spin"
          style={{ '--dx': '50px', '--r0': '4deg', '--r1': '6deg', '--d': '1.2s' } as React.CSSProperties}
        >
          <div className="hero-group">
            <GroupImage shot={backdrops[3]} />
            <span className="hero-group__label">{floats.deadlines}</span>
            <div className="hero-group__cards">
              <div className="hero-launch">
                <span className="hero-launch__pill">{floats.meetings}</span>
                <p className="hero-launch__title">{floats.launch}</p>
                <p className="hero-launch__sub">{floats.launchSub}</p>
                <span className="hero-launch__time">
                  <SketchClock />
                  {floats.time}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="hero-float__spin hero-timer__spin"
          style={{ '--dx': '-20px', '--s0': '0.8', '--d': '1.4s' } as React.CSSProperties}
        >
          <span className="hero-timer">
            <SketchTimer />
          </span>
        </div>
      </div>
    </div>
  );
}
