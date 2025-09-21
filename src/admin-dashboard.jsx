import React, { useState } from 'react';
import Navbar from './component/navbar';
import Footer from './component/footer';

// Dummy data for demonstration
const dummyResults = [
  { regNo: 'SPC001', name: 'John Doe', class: 'JSS1', score: 85 },
  { regNo: 'SPC002', name: 'Jane Smith', class: 'JSS1', score: 90 },
  { regNo: 'SPC003', name: 'Samuel Okoro', class: 'JSS2', score: 78 },
];

const classes = ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'];

const AdminDashboard = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [results, setResults] = useState(dummyResults);
  const [csvText, setCsvText] = useState('');
  const [viewClass, setViewClass] = useState('');
  const [searchReg, setSearchReg] = useState('');
  const [studentResult, setStudentResult] = useState(null);

  // Handle CSV or XML file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      if (file.name.endsWith('.csv')) {
        // CSV: regNo,name,score per line
        const lines = content.trim().split('\n');
        const newResults = lines.map(line => {
          const [regNo, name, score] = line.split(',');
          return { regNo: regNo.trim(), name: name.trim(), class: selectedClass, score: Number(score) };
        });
        setResults(prev => [...prev, ...newResults]);
        alert('CSV results uploaded successfully!');
      } else if (file.name.endsWith('.xml')) {
        // XML: <students><student><regNo>...</regNo><name>...</name><score>...</score></student>...</students>
        try {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(content, "application/xml");
          const studentNodes = xmlDoc.getElementsByTagName('student');
          const newResults = [];
          for (let i = 0; i < studentNodes.length; i++) {
            const regNo = studentNodes[i].getElementsByTagName('regNo')[0]?.textContent || '';
            const name = studentNodes[i].getElementsByTagName('name')[0]?.textContent || '';
            const score = studentNodes[i].getElementsByTagName('score')[0]?.textContent || '';
            if (regNo && name && score) {
              newResults.push({ regNo: regNo.trim(), name: name.trim(), class: selectedClass, score: Number(score) });
            }
          }
          setResults(prev => [...prev, ...newResults]);
          alert('XML results uploaded successfully!');
        } catch {
          alert('Invalid XML file format.');
        }
      } else {
        alert('Unsupported file type. Please upload a CSV or XML file.');
      }
    };
    reader.readAsText(file);
  };

  // Handle CSV text area upload (for backward compatibility)
  const handleBulkUpload = (e) => {
    e.preventDefault();
    if (!selectedClass || !csvText.trim()) return;
    const lines = csvText.trim().split('\n');
    const newResults = lines.map(line => {
      const [regNo, name, score] = line.split(',');
      return { regNo: regNo.trim(), name: name.trim(), class: selectedClass, score: Number(score) };
    });
    setResults(prev => [...prev, ...newResults]);
    setCsvText('');
    alert('Results uploaded successfully!');
  };

  // Handle view class results
  const classResults = results.filter(r => r.class === viewClass);

  // Handle search student result
  const handleSearch = (e) => {
    e.preventDefault();
    const found = results.find(r => r.regNo.toLowerCase() === searchReg.toLowerCase());
    setStudentResult(found || null);
  };

  // Add a ref for the file input
  const fileInputRef = React.useRef();

  // Trigger file input when button is clicked
  const handleUploadButtonClick = (e) => {
    e.preventDefault();
    if (!selectedClass) {
      alert('Please select a class before uploading.');
      return;
    }
    fileInputRef.current.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1 w-full max-w-5xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-[#973030] mb-8 text-center">Admin Dashboard</h1>
        {/* Bulk Upload Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">
          <h2 className="text-xl font-semibold text-[#E878B4] mb-4">Bulk Upload Results</h2>
          <form onSubmit={handleBulkUpload} className="space-y-4">
            <div>
              <label className="block font-semibold mb-1">Select Class</label>
              <select
                className="w-full border border-[#E878B4] rounded px-3 py-2"
                value={selectedClass}
                onChange={e => setSelectedClass(e.target.value)}
                required
              >
                <option value="">Select class</option>
                {classes.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Paste CSV Data (regNo,name,score per line)</label>
              <textarea
                className="w-full border border-[#E878B4] rounded px-3 py-2"
                rows={4}
                value={csvText}
                onChange={e => setCsvText(e.target.value)}
                placeholder="SPC004, Mary Johnson, 88"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Or Upload CSV/XML File</label>
              <input
                type="file"
                accept=".csv,.xml"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileUpload}
                disabled={!selectedClass}
              />
              <button
                className="bg-[#973030] text-white font-bold py-2 px-6 rounded hover:bg-[#E878B4] hover:text-[#973030] transition mt-2"
                onClick={handleUploadButtonClick}
                type="button"
              >
                Upload CSV or XML File
              </button>
              <span className="text-xs text-gray-500 block mt-1">Select class before uploading file.</span>
            </div>
            <button
              type="submit"
              className="bg-[#973030] text-white font-bold py-2 px-6 rounded hover:bg-[#E878B4] hover:text-[#973030] transition"
            >
              Upload Results from Text
            </button>
          </form>
        </div>
        {/* View Class Results */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">
          <h2 className="text-xl font-semibold text-[#E878B4] mb-4">View Results by Class</h2>
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <select
              className="border border-[#E878B4] rounded px-3 py-2"
              value={viewClass}
              onChange={e => setViewClass(e.target.value)}
            >
              <option value="">Select class</option>
              {classes.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
          {viewClass && (
            <div className="overflow-x-auto">
              <table className="min-w-full border text-sm">
                <thead>
                  <tr className="bg-[#E878B4] text-white">
                    <th className="py-2 px-4 border">Reg No</th>
                    <th className="py-2 px-4 border">Name</th>
                    <th className="py-2 px-4 border">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {classResults.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="text-center py-4">No results found for this class.</td>
                    </tr>
                  ) : (
                    classResults.map((r, idx) => (
                      <tr key={idx} className="hover:bg-[#fbeaf4]">
                        <td className="py-2 px-4 border">{r.regNo}</td>
                        <td className="py-2 px-4 border">{r.name}</td>
                        <td className="py-2 px-4 border">{r.score}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {/* Search Student Result */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">
          <h2 className="text-xl font-semibold text-[#E878B4] mb-4">Search Student Result</h2>
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-center mb-4">
            <input
              type="text"
              className="border border-[#E878B4] rounded px-3 py-2 w-full md:w-1/2"
              placeholder="Enter Registration Number"
              value={searchReg}
              onChange={e => setSearchReg(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-[#973030] text-white font-bold py-2 px-6 rounded hover:bg-[#E878B4] hover:text-[#973030] transition"
            >
              Search
            </button>
          </form>
          {studentResult && (
            <div className="bg-[#fbeaf4] rounded p-4 mt-2">
              <p><span className="font-semibold">Reg No:</span> {studentResult.regNo}</p>
              <p><span className="font-semibold">Name:</span> {studentResult.name}</p>
              <p><span className="font-semibold">Class:</span> {studentResult.class}</p>
              <p><span className="font-semibold">Score:</span> {studentResult.score}</p>
            </div>
          )}
          {studentResult === null && searchReg && (
            <div className="text-red-600 mt-2">No result found for this registration number.</div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;