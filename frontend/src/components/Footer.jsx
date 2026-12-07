// Pied de page : contact (seulement les champs remplis dans profil.json)
export default function Footer({ profil }) {
  const { nom, email, linkedin, github, cv } = profil;
  const annee = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-nom">{nom}</p>
          <p className="footer-note">
            Site sobre : sans base de données, sans cookie ni traceur.
          </p>
        </div>
        <ul className="footer-liens">
          {email && (
            <li>
              <a href={`mailto:${email}`}>E-mail</a>
            </li>
          )}
          {linkedin && (
            <li>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
          {github && (
            <li>
              <a href={github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          )}
          {cv && (
            <li>
              <a href={cv} download>
                CV (PDF)
              </a>
            </li>
          )}
        </ul>
        <p className="footer-copy">© {annee} {nom}</p>
      </div>
    </footer>
  );
}
