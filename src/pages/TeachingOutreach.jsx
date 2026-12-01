import Section from '../components/Section.jsx';
import VideoEmbed from '../components/VideoEmbed.jsx';
import { teachingOutreach } from '../data.js';

export default function TeachingOutreach() {
  return (
    <>
      <Section title="Teaching" lead="Courses and teaching assistantships.">
        <div className="grid">
          {teachingOutreach
            .filter(item => item.type === 'Course')
            .map(item => (
              <div key={item.id} className="card" style={{ gridColumn: 'span 6' }}>
                <h3 style={{ padding: '0 16px' }}>{item.title}</h3>
                <p style={{ padding: '0 16px', color: 'var(--muted)' }}>{item.desc}</p>
                {item.media?.type === 'video' && <VideoEmbed url={item.media.url} />}
              </div>
            ))}
        </div>
      </Section>

      <Section title="Outreach" lead="Public engagement and science communication.">
        <div className="grid">
          {teachingOutreach
            .filter(item => item.type === 'Outreach')
            .map(item => (
              <div key={item.id} className="card" style={{ gridColumn: 'span 6' }}>
                <h3 style={{ padding: '0 16px' }}>{item.title}</h3>
                <p style={{ padding: '0 16px', color: 'var(--muted)' }}>{item.desc}</p>
                {item.media?.type === 'video' && <VideoEmbed url={item.media.url} />}
              </div>
            ))}
        </div>
      </Section>
    </>
  );
}
