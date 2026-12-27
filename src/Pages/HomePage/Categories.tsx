import './Categories.css';

const categoriesData = [
  {
    label: 'Open source tech',
    blurb: "I believe open source tech is a vital part of the future of personal computing, and reliable systems in the future of the tech industry. We are entering an age where tech is becoming more expensive and more valuable as a personal commodity and learning about how we can make tech our own is a vital part of that."
  },
  {
    label: 'Personal growth',
    blurb: "Personal growth is one of my passions throughout every sphere. Something I pride myself in is being able to grow, mentally, intellectually and physically. This doesn't just apply to the tech world too! Whether it be fighting the dangers of social media or working out, I believe personal growth is vital to my world."
  },
  {
    label: 'Creative coding',
    blurb: "Creative coding is something that I've always pushed. A massive part of what I do, is not due to a specific love for programming so to speak, but rather due to my love for creating things. One of my large goals is to be able to influence the world in a way that inspires others to get out there and show the world what they can do!"
  },
  {
    label: 'Security',
    blurb: "Security is not just a passion of mine but something I believe that needs to be talked about within the tech world. We currently live in a world of technological ignorance where people are willing to fling their information around everywhere. I want to be able to show people how wrong that is, and how we can prevent that and create better systems for our own personal computing goals."
  }
];

function Categories() {
  return (
    <section className="section wrap" id="topics" aria-labelledby="topics-heading">
      <div className="section-heading">
        <h2 id="topics-heading">What I care about</h2>
      </div>
      <div className="topics">
        {categoriesData.map((category) => (
          <div key={category.label} className="topic">
            <h3>{category.label}</h3>
            <p className="muted">{category.blurb}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
