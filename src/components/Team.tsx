import { Users } from 'lucide-react'
import { Reveal } from './Reveal'
import { CARD_CLASS, GlassSection, SectionHeader } from './SectionShell'
import mirNasirImg from '../assets/team/mir-nasir-hassan.jpg'
import sarmadImg from '../assets/team/sarmad-khalid.jpg'
import tahreemImg from '../assets/team/tahreem-rehan.jpg'

type Member = {
  name: string
  role: string
  /** Portrait (4:5 works best). Without one, the card shows the member's initials. */
  image?: string
  /** Desktop position; on smaller screens the cards follow array order. */
  order: string
}

const TEAM: Member[] = [
  { name: 'Mir Nasir Hassan', role: 'CEO & Co-Founder', image: mirNasirImg, order: 'lg:order-2' },
  { name: 'Sarmad Khalid', role: 'Project Manager', image: sarmadImg, order: 'lg:order-1' },
  { name: 'Tahreem Rehan', role: 'Production Manager', image: tahreemImg, order: 'lg:order-3' },
]

function initials(name: string) {
  const words = name.split(' ')
  return words[0][0] + words[words.length - 1][0]
}

export function Team() {
  return (
    <GlassSection id="team">
      <SectionHeader
        icon={<Users className="h-3 w-3" />}
        tag="Our Team"
        title="Meet The Team"
        description="The people behind every Film IO video, from first brief to final delivery."
      />

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-16 lg:gap-8">
        {TEAM.map((member, i) => (
          <Reveal key={member.name} delay={i * 120} className={member.order}>
            <div className={`${CARD_CLASS} overflow-hidden`}>
              <div className="aspect-[4/5] overflow-hidden">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center bg-gradient-to-b from-white/15 to-white/5 font-podium text-7xl uppercase text-white/40"
                  >
                    {initials(member.name)}
                  </div>
                )}
              </div>
              <div className="p-5 text-center">
                <h3 className="font-podium text-xl uppercase tracking-wide text-white">{member.name}</h3>
                <p className="mt-2 font-inter text-[11px] uppercase tracking-[0.2em] text-white/60">{member.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
