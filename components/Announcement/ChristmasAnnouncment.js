import styled from 'styled-components'

export default function ChristmasAnnouncement() {
  return (
    <Announcement>
      <h2>Liebe Patienten,</h2>
      <p>
        die Praxis ist vom <span>24.12.2026</span> bis einschließlich <span>03.01.2027</span>{' '}
        geschlossen.
      </p>
      {/* <p>
        Am <span>Donnerstag</span> den <span>02.01.25</span> und{' '}
        <span>Freitag</span> den <span>03.01.25</span> finden{' '}
        <strong>auschließlich</strong> Behandlungen bei Herrn C. Rupp statt.
      </p> */}
      <p>
        Ab <span>Montag</span> den <span>04.01.27</span> sind wir wieder für Sie
        da.
      </p>
      <p>
        Wir wünschen Ihnen und Ihrer Familie ein frohes Weihnachtsfest und einen
        guten Rutsch ins neue Jahr!{' '}
      </p>
      <p>Ihr Nordlicht-Team</p>
    </Announcement>
  )
}

const Announcement = styled.section`
  background-color: #ede9ec;
  text-align: center;
  border-radius: 10px;
  padding: 30px;
  margin: 20px;
  font-weight: 300;
  font-size: 1.2em;

  & span {
    color: var(--font-color-blue);
    font-weight: 400;
  }
`
  

