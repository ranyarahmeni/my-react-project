function App() {
  const studentName = "Rania Rahmeni";
  const course = " React Lab";
  const year = 2026;

  return (
    <div className="container">
      <h1>{studentName}'s React Project</h1>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
    </div>
  );
}

export default App;
