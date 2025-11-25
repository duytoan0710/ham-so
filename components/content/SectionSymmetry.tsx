
import React from 'react';
import { SectionHeader, SectionSubHeader } from '../ContentDisplay';

const SectionSymmetry: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Tính đối xứng của đồ thị" subtitle="Nhận biết các yếu tố đối xứng giúp việc vẽ đồ thị nhanh chóng và chính xác hơn." />

      <p className="text-gray-700 leading-relaxed mb-6">
        Tính đối xứng là một đặc tính hình học quan trọng của đồ thị hàm số. Nếu một đồ thị có tính đối xứng, ta chỉ cần khảo sát một phần của nó rồi lấy đối xứng để có được phần còn lại.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Tâm đối xứng</h3>
          <p className="text-gray-700 mb-4">
            Điểm <span className="font-mono">I(a, b)</span> được gọi là tâm đối xứng của đồ thị hàm số <span className="font-mono">y = f(x)</span> nếu với mọi điểm <span className="font-mono">M(a+x, b+y)</span> thuộc đồ thị thì điểm <span className="font-mono">M'(a-x, b-y)</span> cũng thuộc đồ thị.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg text-blue-800">
            <p className="font-semibold">Ví dụ áp dụng:</p>
            <ul className="list-disc list-inside mt-2 text-sm">
              <li>Hàm số bậc ba <span className="font-mono">y = ax³ + ...</span> có tâm đối xứng là điểm uốn.</li>
              <li>Hàm số <span className="font-mono">y = (ax+b)/(cx+d)</span> có tâm đối xứng là giao điểm của hai tiệm cận <span className="font-mono">I(-d/c, a/c)</span>.</li>
            </ul>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Trục đối xứng</h3>
          <p className="text-gray-700 mb-4">
            Đường thẳng <span className="font-mono">x = a</span> được gọi là trục đối xứng của đồ thị hàm số <span className="font-mono">y = f(x)</span> nếu với mọi điểm <span className="font-mono">M(a+x, y)</span> thuộc đồ thị thì điểm <span className="font-mono">M'(a-x, y)</span> cũng thuộc đồ thị.
          </p>
          <div className="bg-green-50 p-4 rounded-lg text-green-800">
            <p className="font-semibold">Ví dụ áp dụng:</p>
            <ul className="list-disc list-inside mt-2 text-sm">
              <li>Hàm số trùng phương <span className="font-mono">y = ax⁴ + bx² + c</span> là hàm chẵn nên nhận trục Oy (đường thẳng <span className="font-mono">x=0</span>) làm trục đối xứng.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionSymmetry;
