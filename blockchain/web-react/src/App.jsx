import { useState } from 'react';
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512";
const CONTRACT_ABI = [
  "function recordGrade(string,string,uint8)",
  "function getGrade(string,string) view returns (tuple(string studentId,string subject,uint8 score,uint256 timestamp))"
];

function App() {
  const [account, setAccount] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [contract, setContract] = useState(null);
  
  // Admin form
  const [studentId, setStudentId] = useState('');
  const [subject, setSubject] = useState('');
  const [score, setScore] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Student view form
  const [viewStudentId, setViewStudentId] = useState('');
  const [viewSubject, setViewSubject] = useState('');
  const [gradeResult, setGradeResult] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);

  const connectWallet = async () => {
    try {
      const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:8545");
      const signer = provider.getSigner(0);
      const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      
      const address = await signer.getAddress();
      setAccount(address);
      setContract(contractInstance);
      setIsConnected(true);
    } catch (error) {
      alert('Lỗi kết nối: ' + error.message);
    }
  };

  const recordGrade = async (e) => {
    e.preventDefault();
    if (!contract) {
      alert('Vui lòng kết nối ví trước!');
      return;
    }
    
    setLoading(true);
    try {
      const tx = await contract.recordGrade(studentId, subject, parseInt(score));
      await tx.wait();
      alert('✅ Đã lưu điểm lên blockchain thành công!');
      setStudentId('');
      setSubject('');
      setScore('');
    } catch (error) {
      alert('❌ Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getGrade = async (e) => {
    e.preventDefault();
    if (!contract) {
      alert('Vui lòng kết nối ví trước!');
      return;
    }
    
    setViewLoading(true);
    setGradeResult(null);
    try {
      const grade = await contract.getGrade(viewStudentId, viewSubject);
      setGradeResult({
        studentId: grade.studentId,
        subject: grade.subject,
        score: grade.score.toString(),
        timestamp: new Date(grade.timestamp * 1000).toLocaleString('vi-VN')
      });
    } catch (error) {
      alert('❌ Không tìm thấy điểm hoặc lỗi: ' + error.message);
    } finally {
      setViewLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                🎓 Quản Lý Điểm Blockchain
              </h1>
              <p className="text-gray-600 mt-1">Hệ thống lưu trữ điểm minh bạch và an toàn</p>
            </div>
            <button
              onClick={connectWallet}
              disabled={isConnected}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                isConnected
                  ? 'bg-green-500 text-white cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg'
              }`}
            >
              {isConnected ? '✓ Đã kết nối' : '🔗 Kết nối Hardhat'}
            </button>
          </div>
          {isConnected && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                <span className="font-semibold">Địa chỉ:</span> {account}
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Admin Panel */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-red-100 p-3 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 ml-3">Ghi Điểm (Admin)</h2>
            </div>
            
            <form onSubmit={recordGrade} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mã sinh viên
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="Nhập mã sinh viên (VD: SV001)"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Môn học
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Nhập tên môn (VD: Blockchain)"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Điểm số (0-100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  placeholder="Nhập điểm"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
              
              <button
                type="submit"
                disabled={!isConnected || loading}
                className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all hover:shadow-lg"
              >
                {loading ? '⏳ Đang xử lý...' : '✍️ Lưu Điểm'}
              </button>
            </form>
          </div>

          {/* Student Panel */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 ml-3">Tra Điểm (Học Sinh)</h2>
            </div>
            
            <form onSubmit={getGrade} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mã sinh viên
                </label>
                <input
                  type="text"
                  value={viewStudentId}
                  onChange={(e) => setViewStudentId(e.target.value)}
                  placeholder="Nhập mã sinh viên"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Môn học
                </label>
                <input
                  type="text"
                  value={viewSubject}
                  onChange={(e) => setViewSubject(e.target.value)}
                  placeholder="Nhập tên môn"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              
              <button
                type="submit"
                disabled={!isConnected || viewLoading}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all hover:shadow-lg"
              >
                {viewLoading ? '⏳ Đang tìm...' : '🔍 Tra Cứu'}
              </button>
            </form>

            {/* Grade Result */}
            {gradeResult && (
              <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg">
                <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Kết quả
                </h3>
                <div className="space-y-3 text-gray-800">
                  <div className="flex justify-between">
                    <span className="font-semibold">Mã sinh viên:</span>
                    <span className="text-gray-900">{gradeResult.studentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Môn học:</span>
                    <span className="text-gray-900">{gradeResult.subject}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Điểm số:</span>
                    <span className="text-2xl font-bold text-green-600">{gradeResult.score}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">Thời gian:</span>
                    <span className="text-gray-600">{gradeResult.timestamp}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📘 Thông tin hệ thống</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-700">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">Smart Contract</p>
              <p className="break-all text-xs font-mono">{CONTRACT_ADDRESS}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">Mạng</p>
              <p>Hardhat Localhost (Chain ID: 31337)</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">Tính năng</p>
              <p>✓ Lưu trữ minh bạch<br/>✓ Không thể chỉnh sửa<br/>✓ Có timestamp</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600">
          <p>🔐 Hệ thống quản lý điểm sử dụng công nghệ Blockchain | Phát triển với React + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
