function ProfessorDetail({ professor, onBack }) {
  const gender = professor.fullName.includes('سارا') ? 'women' : 'men';
  const randomId = Math.floor(Math.random() * 100);

  return (
    <section className="page professor-page">
      <div className="professor-content">
        <img
          src={`https://randomuser.me/api/portraits/${gender}/${randomId}.jpg`}
          alt={professor.fullName}
          className="prof-img"
        />
        <h1>{professor.fullName}</h1>
        <p className="prof-role">استاد دانشگاه</p>

        <div className="prof-info">
          <p><strong>رشته تخصصی:</strong> {professor.field}</p>
          <p><strong>ایمیل:</strong> {professor.email}</p>
          <p><strong>شماره اتاق:</strong> {professor.room}</p>
        </div>

        <button className="btn-cancel" onClick={onBack}>
          بازگشت
        </button>
      </div>
    </section>
  );
}

export default ProfessorDetail;