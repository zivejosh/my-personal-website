import resumePDF from '../../assets/Home_Page_Assets/Joshua_Zive_Resume-v4.pdf';

// Condensed from the resume. Update both together.
const roles = [
  {
    dates: 'Aug 2025 to Jun 2026',
    title: 'QA Engineer and Assistant Project Manager',
    place: 'Global Tech Services Solution',
    summary: 'Ran manual and automated testing for new feature launches, and improved the QA workflow and project tracking tools.',
  },
  {
    dates: 'May to Aug 2024',
    title: 'Data Science Intern',
    place: 'Novisto',
    summary: 'Developed machine learning models for ESG data and automated data pipelines, cutting processing time by 30%.',
  },
  {
    dates: 'Apr to Jul 2023',
    title: 'Junior Technician',
    place: 'Uniotech Solutions',
    summary: 'Carried out large-scale IT relocations and workstation deployments for corporate clients.',
  },
];

function Experience() {
  return (
    <section className="section wrap" id="experience" aria-labelledby="experience-heading">
      <div className="section-heading">
        <h2 id="experience-heading">Where I've worked</h2>
        <a href={resumePDF} target="_blank" rel="noopener noreferrer">Full resume</a>
      </div>
      <ul className="roles">
        {roles.map((role) => (
          <li key={role.place}>
            <p className="muted">{role.dates}</p>
            <div>
              <h3>{role.title}</h3>
              <p>{role.place}</p>
            </div>
            <p className="muted">{role.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Experience;
