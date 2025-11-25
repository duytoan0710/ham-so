
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from 'recharts';
import { SectionHeader, SectionSubHeader } from '../ContentDisplay';


const AsymptoteChart: React.FC = () => {
    // Data for y = (2x + 1) / (x - 1)
    const data = [];
    for (let i = -10; i <= 12; i += 0.2) {
        if (Math.abs(i - 1) < 0.1) continue; // Skip near the asymptote
        data.push({ x: i, y: (2 * i + 1) / (i - 1) });
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 my-8">
            <h3 className="text-xl font-semibold mb-4 text-center text-gray-700">Đồ thị hàm số y = (2x+1)/(x-1)</h3>
            <ResponsiveContainer width="100%" height={400}>
                <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-10, 12]} ticks={[-10, -5, 0, 1, 5, 10]}/>
                    <YAxis type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 2, 5, 10]}/>
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2} dot={false} name="f(x)" />
                    <ReferenceLine x={1} stroke="red" strokeDasharray="5 5" label={{ value: 'Tiệm cận đứng x=1', position: 'insideTopRight', fill: 'red' }} />
                    <ReferenceLine y={2} stroke="green" strokeDasharray="5 5" label={{ value: 'Tiệm cận ngang y=2', position: 'insideTopLeft', fill: 'green' }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}


const SectionAsymptotes: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Tiệm cận của đồ thị hàm số" subtitle="Đường tiệm cận là đường thẳng mà đồ thị của một hàm số tiến sát đến khi biến số tiến ra vô cực." />

      <p className="text-gray-700 leading-relaxed mb-6">
        Trong hình học giải tích, tiệm cận đóng vai trò quan trọng trong việc phác họa hình dáng của đồ thị, đặc biệt là với các hàm phân thức. Có ba loại tiệm cận chính.
      </p>

      <AsymptoteChart />

      <SectionSubHeader title="Các loại tiệm cận" />
      
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Tiệm cận ngang</h3>
          <p className="text-gray-700 mb-3">Đường thẳng <span className="font-mono bg-gray-100 px-1 rounded">y = y₀</span> được gọi là tiệm cận ngang của đồ thị hàm số <span className="font-mono">y = f(x)</span> nếu ít nhất một trong các điều kiện sau được thỏa mãn:</p>
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-center text-gray-800">
            lim<sub>x→+∞</sub> f(x) = y₀ &nbsp;&nbsp; hoặc &nbsp;&nbsp; lim<sub>x→-∞</sub> f(x) = y₀
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Tiệm cận đứng</h3>
          <p className="text-gray-700 mb-3">Đường thẳng <span className="font-mono bg-gray-100 px-1 rounded">x = x₀</span> được gọi là tiệm cận đứng của đồ thị hàm số <span className="font-mono">y = f(x)</span> nếu ít nhất một trong các điều kiện sau được thỏa mãn:</p>
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-center text-gray-800">
            lim<sub>x→x₀⁺</sub> f(x) = ±∞ &nbsp;&nbsp; hoặc &nbsp;&nbsp; lim<sub>x→x₀⁻</sub> f(x) = ±∞
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">3. Tiệm cận xiên</h3>
          <p className="text-gray-700 mb-3">Đường thẳng <span className="font-mono bg-gray-100 px-1 rounded">y = ax + b (a ≠ 0)</span> được gọi là tiệm cận xiên của đồ thị hàm số <span className="font-mono">y = f(x)</span> nếu:</p>
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-center text-gray-800">
          lim<sub>x→±∞</sub> [f(x) - (ax + b)] = 0
          </div>
           <p className="text-gray-600 mt-3 text-sm">
             Tiệm cận xiên thường xuất hiện ở các hàm phân thức hữu tỉ trong đó bậc của tử số lớn hơn bậc của mẫu số đúng 1 đơn vị.
           </p>
        </div>
      </div>
    </div>
  );
};

export default SectionAsymptotes;
