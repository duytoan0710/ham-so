import React, { useState } from 'react';
import { SectionHeader, SectionSubHeader } from '../ContentDisplay';
import { ChevronDownIcon } from '../Icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Dot, Legend } from 'recharts';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <h2>
        <button
          type="button"
          className="flex justify-between items-center w-full py-5 font-medium text-left text-gray-600 hover:text-blue-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-lg">{title}</span>
          <ChevronDownIcon className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[11500px]' : 'max-h-0'
        }`}
      >
        <div className="pb-5 pt-2 text-gray-700">
          {children}
        </div>
      </div>
    </div>
  );
};

const Exercise1Chart: React.FC = () => {
    const data = [];
    for (let x = -1.5; x <= 3.5; x += 0.1) {
        data.push({ x: parseFloat(x.toFixed(1)), y: x*x*x - 3*x*x + 2 });
    }
    // Ensure extrema are in the data for the dot
    data.push({ x: 0, y: 2 });
    data.push({ x: 2, y: -2 });
    data.sort((a, b) => a.x - b.x);

    const CustomDot = (props: any) => {
        const { cx, cy, payload } = props;
        if (payload.x === 0 || payload.x === 2) {
            return <Dot cx={cx} cy={cy} r={5} fill="#dc2626" stroke="white" strokeWidth={2} />;
        }
        return null;
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200 my-4">
             <h4 className="font-semibold text-center mb-4 text-gray-700">Đồ thị hàm số y = x³ - 3x² + 2</h4>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-1.5, 3.5]} ticks={[-1, 0, 1, 2, 3]} />
                    <YAxis type="number" domain={[-3, 4]} ticks={[-2, 0, 2, 4]} />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <ReferenceLine x={0} stroke="#a1a1aa" strokeDasharray="3 3" />
                    <ReferenceLine y={0} stroke="#a1a1aa" strokeDasharray="3 3" />
                    <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} />
                </LineChart>
            </ResponsiveContainer>
             <div className="text-xs text-center text-gray-500 mt-2">
                Điểm cực đại (0, 2) và điểm cực tiểu (2, -2) được đánh dấu.
            </div>
        </div>
    );
};

const Exercise2Chart: React.FC = () => {
    const data = [];
    for (let x = -2; x <= 2; x += 0.1) {
        const y = Math.pow(x, 4) - 2 * Math.pow(x, 2) + 1;
        data.push({ x: parseFloat(x.toFixed(1)), y });
    }
    // Ensure extrema are in the data for the dot
    data.push({ x: -1, y: 0 });
    data.push({ x: 0, y: 1 });
    data.push({ x: 1, y: 0 });
    data.sort((a, b) => a.x - b.x);

    const CustomDot = (props: any) => {
        const { cx, cy, payload } = props;
        if (payload.x === -1 || payload.x === 0 || payload.x === 1) {
            const isMax = payload.x === 0;
            return <Dot cx={cx} cy={cy} r={5} fill={isMax ? "#1d4ed8" : "#dc2626"} stroke="white" strokeWidth={2} />;
        }
        return null;
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200 my-4">
             <h4 className="font-semibold text-center mb-4 text-gray-700">Đồ thị hàm số y = x⁴ - 2x² + 1</h4>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-2, 2]} ticks={[-2, -1, 0, 1, 2]} />
                    <YAxis type="number" domain={[-0.5, 2]} ticks={[0, 1, 2]} />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <ReferenceLine x={0} stroke="#a1a1aa" strokeDasharray="3 3" />
                    <ReferenceLine y={0} stroke="#a1a1aa" strokeDasharray="3 3" />
                    <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} />
                </LineChart>
            </ResponsiveContainer>
             <div className="text-xs text-center text-gray-500 mt-2">
                Điểm cực đại (0, 1) và điểm cực tiểu (±1, 0) được đánh dấu.
            </div>
        </div>
    );
};

const Exercise3Chart: React.FC = () => {
    const dataBranch1 = [];
    for (let x = -10; x < -1; x += 0.2) {
        dataBranch1.push({ x: parseFloat(x.toFixed(1)), y: (2 * x - 1) / (x + 1) });
    }
    const dataBranch2 = [];
    for (let x = -0.9; x <= 10; x += 0.2) {
        dataBranch2.push({ x: parseFloat(x.toFixed(1)), y: (2 * x - 1) / (x + 1) });
    }

    const CustomDot = (props: any) => {
        const { cx, cy, payload } = props;
        if (payload.x === 0 || payload.x === 0.5) {
            return <Dot cx={cx} cy={cy} r={5} fill="#16a34a" stroke="white" strokeWidth={2} />;
        }
        return null;
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200 my-4">
             <h4 className="font-semibold text-center mb-4 text-gray-700">Đồ thị hàm số y = (2x-1)/(x+1)</h4>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart margin={{ top: 15, right: 20, left: -10, bottom: 15 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, -1, 0, 5, 10]} />
                    <YAxis type="number" domain={[-8, 12]} ticks={[-5, 0, 2, 5, 10]} />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <Legend verticalAlign="top" />
                    <ReferenceLine x={-1} stroke="red" strokeDasharray="5 5" label={{ value: 'x=-1', position: 'insideTopLeft', fill: 'red' }} />
                    <ReferenceLine y={2} stroke="green" strokeDasharray="5 5" label={{ value: 'y=2', position: 'insideTopRight', fill: 'green' }} />
                    <Line data={dataBranch1} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="f(x)" />
                    <Line data={dataBranch2} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                </LineChart>
            </ResponsiveContainer>
             <div className="text-xs text-center text-gray-500 mt-2">
                Tiệm cận đứng x=-1, tiệm cận ngang y=2. Giao điểm với trục tọa độ được đánh dấu.
            </div>
        </div>
    );
};

const Exercise4Chart: React.FC = () => {
    const dataBranch1 = [];
    for (let x = -5; x < 1; x += 0.1) {
        dataBranch1.push({ x: parseFloat(x.toFixed(1)), y: (x*x - x - 2) / (x - 1), asymptote: x });
    }
    const dataBranch2 = [];
    for (let x = 1.1; x <= 7; x += 0.1) {
        dataBranch2.push({ x: parseFloat(x.toFixed(1)), y: (x*x - x - 2) / (x - 1), asymptote: x });
    }

    const CustomDot = (props: any) => {
        const { cx, cy, payload } = props;
        if (payload.x === 0 || payload.x === 2 || payload.x === -1) {
            return <Dot cx={cx} cy={cy} r={5} fill="#16a34a" stroke="white" strokeWidth={2} />;
        }
        return null;
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200 my-4">
             <h4 className="font-semibold text-center mb-4 text-gray-700">Đồ thị hàm số y = (x²-x-2)/(x-1)</h4>
            <ResponsiveContainer width="100%" height={400}>
                <LineChart margin={{ top: 15, right: 20, left: -10, bottom: 15 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-5, 7]} ticks={[-4, -2, 0, 1, 2, 4, 6]} />
                    <YAxis type="number" domain={[-8, 10]} ticks={[-5, 0, 5, 10]} />
                    <Tooltip formatter={(value: number, name: string) => [value.toFixed(2), name]} />
                    <Legend verticalAlign="top" />
                    <ReferenceLine x={1} stroke="red" strokeDasharray="5 5" label={{ value: 'TCĐ x=1', position: 'insideTopLeft', fill: 'red' }} />
                    <Line data={[...dataBranch1, ...dataBranch2]} type="monotone" dataKey="asymptote" stroke="#f59e0b" strokeDasharray="5 5" dot={false} name="TCX y=x" />
                    <Line data={dataBranch1} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                    <Line data={dataBranch2} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                </LineChart>
            </ResponsiveContainer>
             <div className="text-xs text-center text-gray-500 mt-2">
                Tiệm cận đứng x=1, tiệm cận xiên y=x. Giao điểm với trục tọa độ được đánh dấu.
            </div>
        </div>
    );
};

const Exercise7Chart: React.FC = () => {
    const data = [];
    for (let x = -1.5; x <= 3.5; x += 0.1) {
        data.push({ 
            x: parseFloat(x.toFixed(1)), 
            y: x*x*x - 3*x*x + 2,
            tangent: -3*x + 3
        });
    }

    const CustomDot = (props: any) => {
        const { cx, cy, payload } = props;
        if (payload.x === 1) {
            return <Dot cx={cx} cy={cy} r={5} fill="#16a34a" stroke="white" strokeWidth={2} />;
        }
        return null;
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200 my-4">
             <h4 className="font-semibold text-center mb-4 text-gray-700">Đồ thị và tiếp tuyến tại điểm (1, 0)</h4>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-1.5, 3.5]} ticks={[-1, 0, 1, 2, 3]} />
                    <YAxis type="number" domain={[-3, 7]} ticks={[-2, 0, 3, 6]} />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <Legend verticalAlign="top" />
                    <ReferenceLine x={0} stroke="#a1a1aa" strokeDasharray="3 3" />
                    <ReferenceLine y={0} stroke="#a1a1aa" strokeDasharray="3 3" />
                    <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="y = x³-3x²+2" />
                    <Line type="monotone" dataKey="tangent" stroke="#f59e0b" strokeWidth={2} dot={<CustomDot />} name="y = -3x+3" />
                </LineChart>
            </ResponsiveContainer>
             <div className="text-xs text-center text-gray-500 mt-2">
                Điểm tiếp xúc (1, 0) được đánh dấu.
            </div>
        </div>
    );
};

const Exercise11Chart: React.FC = () => {
    const data = [];
    for (let x = -1.5; x <= 3.5; x += 0.1) {
        const y_original = x*x*x - 3*x*x + 2;
        data.push({ 
            x: parseFloat(x.toFixed(1)), 
            y_original: y_original,
            y_abs: Math.abs(y_original)
        });
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200 my-4">
             <h4 className="font-semibold text-center mb-4 text-gray-700">Đồ thị y = |x³ - 3x² + 2|</h4>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={[-1.5, 3.5]} ticks={[-1, 0, 1, 2, 3]} />
                    <YAxis type="number" domain={[-3, 4]} ticks={[-2, 0, 2, 4]} />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <Legend verticalAlign="top" />
                    <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                    <Line type="monotone" dataKey="y_original" stroke="#a1a1aa" strokeDasharray="5 5" dot={false} name="f(x)" />
                    <Line type="monotone" dataKey="y_abs" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="|f(x)|" />
                </LineChart>
            </ResponsiveContainer>
             <div className="text-xs text-center text-gray-500 mt-2">
                Đồ thị gốc f(x) (nét đứt) và đồ thị |f(x)| (nét liền).
            </div>
        </div>
    );
};

const SectionSurvey: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Các dạng bài tập và phương pháp" subtitle="Áp dụng sơ đồ khảo sát vào các dạng hàm số quen thuộc trong chương trình." />
      
      <div className="space-y-2">
        <Accordion title="Dạng 1: Khảo sát hàm số y = ax³ + bx² + cx + d (a ≠ 0)">
          <div className="p-4 bg-blue-50 rounded-lg space-y-3">
            <h4 className="font-semibold">Mẹo làm bài:</h4>
            <ul className="list-disc list-inside text-sm">
                <li>Tập xác định luôn là D = R.</li>
                <li>Đạo hàm y' là một tam thức bậc hai. Dấu của y' phụ thuộc vào delta.</li>
                <li>Hàm số luôn có một tâm đối xứng là điểm uốn.</li>
                <li>Đồ thị không có tiệm cận.</li>
            </ul>
          </div>
           <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
            <h4 className="font-semibold">Bài tập vận dụng:</h4>
            <p>Khảo sát và vẽ đồ thị hàm số: <span className="font-mono">f(x) = x³ - 3x² + 2</span></p>
            <details className="mt-2 text-sm">
                <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-6">
                    <div>
                        <p><strong>1. Tập xác định:</strong> D = R.</p>
                    </div>

                    <div>
                        <p><strong>2. Sự biến thiên:</strong></p>
                        <ul className="list-disc list-inside ml-4 space-y-2 mt-2">
                            <li>Ta có: y' = 3x² - 6x.</li>
                            <li>Cho y' = 0 ⇔ 3x(x - 2) = 0 ⇔ x=0 hoặc x=2.</li>
                            <li>Hàm số đồng biến trên các khoảng (-∞, 0) và (2, +∞).</li>
                            <li>Hàm số nghịch biến trên khoảng (0, 2).</li>
                            <li><strong>Cực trị:</strong>
                                <ul className="list-circle list-inside ml-6 text-sm">
                                    <li>Hàm số đạt cực đại tại x=0, y<sub>CĐ</sub> = 2. Điểm cực đại là (0, 2).</li>
                                    <li>Hàm số đạt cực tiểu tại x=2, y<sub>CT</sub> = -2. Điểm cực tiểu là (2, -2).</li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                    
                    <div>
                        <p><strong>3. Giới hạn:</strong></p>
                        <ul className="list-disc list-inside ml-4 mt-2">
                            <li>lim<sub>x→+∞</sub> y = +∞</li>
                            <li>lim<sub>x→-∞</sub> y = -∞</li>
                        </ul>
                    </div>

                    <div>
                        <p><strong>4. Bảng biến thiên:</strong></p>
                        <div className="overflow-x-auto mt-2">
                            <table className="w-full min-w-[400px] text-center border-collapse border border-gray-300">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="border border-gray-300 p-2 w-12">x</th>
                                        <th className="border border-gray-300 p-2">-∞</th>
                                        <th className="border border-gray-300 p-2"></th>
                                        <th className="border border-gray-300 p-2">0</th>
                                        <th className="border border-gray-300 p-2"></th>
                                        <th className="border border-gray-300 p-2">2</th>
                                        <th className="border border-gray-300 p-2"></th>
                                        <th className="border border-gray-300 p-2">+∞</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-gray-300 p-2 font-semibold">y'</td>
                                        <td className="border border-gray-300 p-2"></td>
                                        <td className="border border-gray-300 p-2">+</td>
                                        <td className="border border-gray-300 p-2">0</td>
                                        <td className="border border-gray-300 p-2">-</td>
                                        <td className="border border-gray-300 p-2">0</td>
                                        <td className="border border-gray-300 p-2">+</td>
                                        <td className="border border-gray-300 p-2"></td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 p-2 font-semibold">y</td>
                                        <td className="border border-gray-300 p-2 align-bottom">-∞</td>
                                        <td className="border border-gray-300 p-2 text-2xl font-light align-middle">↗</td>
                                        <td className="border border-gray-300 p-2 font-bold text-blue-600">2</td>
                                        <td className="border border-gray-300 p-2 text-2xl font-light align-middle">↘</td>
                                        <td className="border border-gray-300 p-2 font-bold text-red-600">-2</td>
                                        <td className="border border-gray-300 p-2 text-2xl font-light align-middle">↗</td>
                                        <td className="border border-gray-300 p-2 align-top">+∞</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <p><strong>5. Đồ thị:</strong></p>
                         <p className="text-sm text-gray-600 ml-4 mt-2">Đồ thị cắt trục Oy tại điểm (0, 2) và đi qua các điểm cực trị.</p>
                        <Exercise1Chart />
                    </div>

                </div>
            </details>
           </div>
        </Accordion>

        <Accordion title="Dạng 2: Khảo sát hàm số y = ax⁴ + bx² + c (a ≠ 0)">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li>Đây là hàm số chẵn, đồ thị luôn nhận trục Oy làm trục đối xứng.</li>
                    <li>Đạo hàm y' = 4ax³ + 2bx = 2x(2ax² + b).</li>
                    <li>Số điểm cực trị phụ thuộc vào dấu của a và b (-b/2a).</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Khảo sát và vẽ đồ thị hàm số: <span className="font-mono">f(x) = x⁴ - 2x² + 1</span></p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-6">
                        <div>
                            <p><strong>1. Tập xác định:</strong> D = R.</p>
                        </div>
                        <div>
                            <p><strong>2. Sự biến thiên:</strong></p>
                            <ul className="list-disc list-inside ml-4 space-y-2 mt-2">
                                <li>y' = 4x³ - 4x = 4x(x² - 1).</li>
                                <li>y' = 0 ⇔ x=0, x=1, x=-1.</li>
                                <li><strong>Cực trị:</strong> CĐ(0, 1), CT(±1, 0).</li>
                            </ul>
                        </div>
                         <div>
                            <p><strong>3. Bảng biến thiên:</strong></p>
                            <div className="overflow-x-auto mt-2">
                                <table className="w-full min-w-[500px] text-center border-collapse border border-gray-300">
                                    <thead>
                                       <tr className="bg-gray-100">
                                            <th className="border border-gray-300 p-2">x</th>
                                            <th className="border border-gray-300 p-2">-∞</th>
                                            <th className="border border-gray-300 p-2"></th>
                                            <th className="border border-gray-300 p-2">-1</th>
                                            <th className="border border-gray-300 p-2"></th>
                                            <th className="border border-gray-300 p-2">0</th>
                                            <th className="border border-gray-300 p-2"></th>
                                            <th className="border border-gray-300 p-2">1</th>
                                            <th className="border border-gray-300 p-2"></th>
                                            <th className="border border-gray-300 p-2">+∞</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="border border-gray-300 p-2 font-semibold">y'</td>
                                            <td className="border border-gray-300 p-2"></td>
                                            <td className="border border-gray-300 p-2">-</td>
                                            <td className="border border-gray-300 p-2">0</td>
                                            <td className="border border-gray-300 p-2">+</td>
                                            <td className="border border-gray-300 p-2">0</td>
                                            <td className="border border-gray-300 p-2">-</td>
                                            <td className="border border-gray-300 p-2">0</td>
                                            <td className="border border-gray-300 p-2">+</td>
                                            <td className="border border-gray-300 p-2"></td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-300 p-2 font-semibold">y</td>
                                            <td className="border border-gray-300 p-2 align-top">+∞</td>
                                            <td className="border border-gray-300 p-2 text-2xl font-light">↘</td>
                                            <td className="border border-gray-300 p-2 font-bold text-red-600">0</td>
                                            <td className="border border-gray-300 p-2 text-2xl font-light">↗</td>
                                            <td className="border border-gray-300 p-2 font-bold text-blue-600">1</td>
                                            <td className="border border-gray-300 p-2 text-2xl font-light">↘</td>
                                            <td className="border border-gray-300 p-2 font-bold text-red-600">0</td>
                                            <td className="border border-gray-300 p-2 text-2xl font-light">↗</td>
                                            <td className="border border-gray-300 p-2 align-top">+∞</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div>
                            <p><strong>4. Đồ thị:</strong></p>
                            <p className="text-sm text-gray-600 ml-4 mt-2">Đồ thị nhận trục Oy làm trục đối xứng.</p>
                            <Exercise2Chart />
                        </div>
                    </div>
                </details>
            </div>
        </Accordion>

        <Accordion title="Dạng 3: Khảo sát hàm số y = (ax+b)/(cx+d) (c ≠ 0, ad-bc ≠ 0)">
           <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li>Tập xác định D = R \ {'{-d/c}'}.</li>
                    <li>Đồ thị luôn có tiệm cận đứng x = -d/c.</li>
                    <li>Đồ thị luôn có tiệm cận ngang y = a/c.</li>
                    <li>Đạo hàm y' = (ad-bc)/(cx+d)² luôn mang một dấu (dương hoặc âm). Hàm số không có cực trị.</li>
                    <li>Tâm đối xứng là giao điểm hai tiệm cận I(-d/c, a/c).</li>
                </ul>
            </div>
             <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Khảo sát và vẽ đồ thị hàm số: <span className="font-mono">y = (2x-1)/(x+1)</span></p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-6">
                         <div>
                            <p><strong>1. Tập xác định:</strong> D = R \ {'{-1}'}.</p>
                        </div>
                         <div>
                            <p><strong>2. Sự biến thiên:</strong></p>
                            <ul className="list-disc list-inside ml-4 mt-2">
                                <li>y' = (2*1 - (-1)*1)/(x+1)² = 3/(x+1)² &gt; 0, ∀x ∈ D.</li>
                                <li>Hàm số đồng biến trên các khoảng (-∞, -1) và (-1, +∞).</li>
                                <li>Hàm số không có cực trị.</li>
                            </ul>
                        </div>
                         <div>
                            <p><strong>3. Tiệm cận:</strong></p>
                             <ul className="list-disc list-inside ml-4 mt-2">
                                <li>lim<sub>x→-1⁺</sub> y = -∞, lim<sub>x→-1⁻</sub> y = +∞. Suy ra TCĐ là x = -1.</li>
                                <li>lim<sub>x→±∞</sub> y = 2. Suy ra TCN là y = 2.</li>
                            </ul>
                        </div>
                         <div>
                            <p><strong>4. Bảng biến thiên:</strong></p>
                            <div className="overflow-x-auto mt-2">
                                <table className="w-full min-w-[400px] text-center border-collapse border border-gray-300">
                                   <thead>
                                        <tr className="bg-gray-100">
                                            <th className="border border-gray-300 p-2">x</th>
                                            <th className="border border-gray-300 p-2">-∞</th>
                                            <th className="border border-gray-300 p-2"></th>
                                            <th className="border border-gray-300 p-2">-1</th>
                                            <th className="border border-gray-300 p-2"></th>
                                            <th className="border border-gray-300 p-2">+∞</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="border border-gray-300 p-2 font-semibold">y'</td>
                                            <td className="border border-gray-300 p-2"></td>
                                            <td className="border border-gray-300 p-2">+</td>
                                            <td className="border border-gray-300 p-2 font-mono align-middle">||</td>
                                            <td className="border border-gray-300 p-2">+</td>
                                            <td className="border border-gray-300 p-2"></td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-300 p-2 font-semibold">y</td>
                                            <td className="border border-gray-300 p-2 align-middle text-right w-1/4">2</td>
                                            <td className="border border-gray-300 p-2 text-2xl font-light">↗</td>
                                            <td className="border border-gray-300 p-2 font-mono align-middle">||</td>
                                            <td className="border border-gray-300 p-2 text-2xl font-light">↗</td>
                                            <td className="border border-gray-300 p-2 align-middle text-left w-1/4">2</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                         <div>
                            <p><strong>5. Đồ thị:</strong></p>
                             <p className="text-sm text-gray-600 ml-4 mt-2">Đồ thị cắt trục Ox tại (1/2, 0), cắt Oy tại (0, -1).</p>
                             <Exercise3Chart />
                        </div>
                    </div>
                </details>
            </div>
        </Accordion>
        
         <Accordion title="Dạng 4: Khảo sát hàm số y = (ax²+bx+c)/(mx+n) (a,m ≠ 0)">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li>Dạng này thường có tiệm cận xiên khi bậc tử lớn hơn bậc mẫu 1 đơn vị.</li>
                    <li>Để tìm tiệm cận xiên, thực hiện phép chia đa thức: y = (Ax + B) + (C / (mx+n)). Đường thẳng y = Ax + B là TCX.</li>
                    <li>Luôn có một tiệm cận đứng x = -n/m.</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Khảo sát và vẽ đồ thị hàm số: <span className="font-mono">y = (x² - x - 2) / (x - 1)</span></p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-6">
                        <p><strong>1. Tập xác định:</strong> D = R \ {'{1}'}.</p>
                        <p><strong>2. Tiệm cận:</strong></p>
                         <ul className="list-disc list-inside ml-4 mt-2">
                             <li>TCĐ: x = 1.</li>
                             <li>TCX: Chia tử cho mẫu, ta được y = x - 2/(x-1). Vậy TCX là y = x.</li>
                         </ul>
                         <p><strong>3. Sự biến thiên:</strong></p>
                         <ul className="list-disc list-inside ml-4 mt-2">
                            <li>y' = (x²-2x+3)/(x-1)². Vì tử x²-2x+3 = (x-1)²+2 &gt; 0, nên y' &gt; 0, ∀x ∈ D.</li>
                            <li>Hàm số đồng biến trên (-∞, 1) và (1, +∞). Không có cực trị.</li>
                         </ul>
                         <p><strong>4. Đồ thị:</strong></p>
                         <Exercise4Chart />
                    </div>
                </details>
            </div>
        </Accordion>

         <Accordion title="Dạng 5: Bài toán chứa tham số">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li>Các bài toán thường yêu cầu tìm m để hàm số có n cực trị, đồng biến/nghịch biến trên một khoảng, ...</li>
                    <li>Luôn bắt đầu bằng việc tính đạo hàm y'. Điều kiện của bài toán thường sẽ quy về điều kiện về số nghiệm hoặc dấu của phương trình y'=0.</li>
                    <li>Sử dụng định lý Viète cho phương trình bậc hai là một công cụ rất mạnh.</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Tìm m để hàm số <span className="font-mono">y = x³ - 2x² + mx + 1</span> đạt cực tiểu tại x=1.</p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-4">
                        <p>y' = 3x² - 4x + m.</p>
                        <p>Để hàm số có cực trị, y'=0 phải có 2 nghiệm phân biệt, tức là Δ' = 4 - 3m &gt; 0 ⇔ m &lt; 4/3.</p>
                        <p>Để hàm số đạt cực tiểu tại x=1, thì x=1 phải là nghiệm của y'=0 và y''(1) &gt; 0.</p>
                        <p>y'(1) = 3 - 4 + m = 0 ⇔ m = 1.</p>
                        <p>y'' = 6x - 4. y''(1) = 6 - 4 = 2 &gt; 0 (thỏa mãn).</p>
                        <p>Giá trị m=1 thỏa mãn điều kiện m &lt; 4/3. Vậy m=1 là giá trị cần tìm.</p>
                    </div>
                </details>
            </div>
        </Accordion>

        <Accordion title="Dạng 6: Sự tương giao của hai đồ thị">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li>Số nghiệm của phương trình f(x) = g(x) chính là số giao điểm của hai đồ thị y=f(x) và y=g(x).</li>
                    <li>Phương pháp cô lập m: Biến đổi phương trình về dạng f(x) = m. Số nghiệm của phương trình là số giao điểm của đồ thị y=f(x) và đường thẳng y=m (song song với Ox).</li>
                    <li>Dựa vào bảng biến thiên hoặc đồ thị của f(x) đã khảo sát, cho đường thẳng y=m di chuyển từ -∞ đến +∞ để biện luận số giao điểm.</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Dựa vào đồ thị hàm số <span className="font-mono">y = x³ - 3x² + 2</span> (đã vẽ ở Dạng 1), biện luận theo m số nghiệm của phương trình: <span className="font-mono">x³ - 3x² + 2 = m</span></p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-2">
                        <p>Số nghiệm của phương trình là số giao điểm của đồ thị (C): y = x³ - 3x² + 2 và đường thẳng (d): y = m.</p>
                        <p>Dựa vào đồ thị ở Dạng 1, ta có y<sub>CĐ</sub> = 2 và y<sub>CT</sub> = -2.</p>
                        <ul className="list-disc list-inside ml-4">
                           <li>Nếu m &gt; 2 hoặc m &lt; -2: (d) cắt (C) tại 1 điểm. Phương trình có 1 nghiệm.</li>
                           <li>Nếu m = 2 hoặc m = -2: (d) tiếp xúc với (C) tại 1 điểm và cắt tại 1 điểm khác. Phương trình có 2 nghiệm.</li>
                           <li>Nếu -2 &lt; m &lt; 2: (d) cắt (C) tại 3 điểm phân biệt. Phương trình có 3 nghiệm.</li>
                        </ul>
                    </div>
                </details>
            </div>
        </Accordion>

        <Accordion title="Dạng 7: Viết phương trình tiếp tuyến của đồ thị hàm số">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                 <p className="text-sm">Phương trình tiếp tuyến của đồ thị y=f(x) tại điểm M(x₀, y₀) có dạng: <span className="font-mono">y - y₀ = f'(x₀)(x - x₀)</span>.</p>
                <ul className="list-disc list-inside text-sm">
                    <li>y₀ = f(x₀).</li>
                    <li>f'(x₀) là hệ số góc của tiếp tuyến.</li>
                    <li>Bài toán thường cho x₀, y₀, hoặc hệ số góc k = f'(x₀).</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Viết phương trình tiếp tuyến của đồ thị hàm số <span className="font-mono">y = x³ - 3x² + 2</span> tại điểm có hoành độ x₀ = 1.</p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-3">
                        <p>y' = 3x² - 6x.</p>
                        <p>Với x₀ = 1, ta có:</p>
                        <ul className="list-disc list-inside ml-4">
                            <li>y₀ = 1³ - 3(1)² + 2 = 0. Điểm tiếp xúc là M(1, 0).</li>
                            <li>f'(1) = 3(1)² - 6(1) = -3.</li>
                        </ul>
                        <p>Phương trình tiếp tuyến là: y - 0 = -3(x - 1) ⇔ <span className="font-semibold">y = -3x + 3</span>.</p>
                        <Exercise7Chart />
                    </div>
                </details>
            </div>
        </Accordion>
        
        <Accordion title="Dạng 8: Tìm giá trị lớn nhất, nhỏ nhất (GTLN, GTNN) của hàm số trên một đoạn [a, b]">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li><strong>Bước 1:</strong> Tìm các điểm tới hạn. Tính y', tìm các nghiệm x₁, x₂, ... của phương trình y'=0 thuộc đoạn [a, b].</li>
                    <li><strong>Bước 2:</strong> Tính giá trị. Tính các giá trị f(a), f(b), f(x₁), f(x₂), ...</li>
                    <li><strong>Bước 3:</strong> So sánh. Giá trị lớn nhất trong các giá trị vừa tính là GTLN, giá trị nhỏ nhất là GTNN.</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Tìm GTLN, GTNN của hàm số <span className="font-mono">y = x³ - 3x² + 2</span> trên đoạn [-1, 3].</p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-3">
                        <p>y' = 3x² - 6x. Cho y'=0 ⇔ x=0 hoặc x=2.</p>
                        <p>Cả hai nghiệm x=0 và x=2 đều thuộc đoạn [-1, 3].</p>
                        <p>Ta tính các giá trị:</p>
                        <ul className="list-disc list-inside ml-4 font-mono">
                            <li>f(-1) = (-1)³ - 3(-1)² + 2 = -2</li>
                            <li>f(0) = 2</li>
                            <li>f(2) = 2³ - 3(2)² + 2 = -2</li>
                            <li>f(3) = 3³ - 3(3)² + 2 = 2</li>
                        </ul>
                        <p>So sánh các giá trị, ta có:</p>
                        <p>GTLN của hàm số trên [-1, 3] là <span className="font-bold">2</span>, đạt được tại x=0 và x=3.</p>
                        <p>GTNN của hàm số trên [-1, 3] là <span className="font-bold">-2</span>, đạt được tại x=-1 và x=2.</p>
                    </div>
                </details>
            </div>
        </Accordion>

        <Accordion title="Dạng 9: Tìm m để hàm số đơn điệu trên một khoảng cho trước">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                 <p className="text-sm">Thường sử dụng phương pháp cô lập tham số m.</p>
                <ul className="list-disc list-inside text-sm">
                    <li>Tính y'. Đặt điều kiện cho y' (ví dụ: y' &ge; 0 với hàm đồng biến).</li>
                    <li>Biến đổi bất phương trình để đưa m về một vế: m &ge; g(x) hoặc m &le; g(x).</li>
                    <li>Để bất phương trình đúng với mọi x thuộc khoảng (a, b), ta cần tìm GTLN/GTNN của g(x) trên (a,b).</li>
                     <li>m &ge; g(x) ∀x∈(a,b) ⇔ m &ge; max<sub>(a,b)</sub> g(x).</li>
                     <li>m &le; g(x) ∀x∈(a,b) ⇔ m &le; min<sub>(a,b)</sub> g(x).</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Tìm m để hàm số <span className="font-mono">y = x³/3 - mx² + (m+2)x + 1</span> đồng biến trên [2, +∞).</p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-3">
                        <p>y' = x² - 2mx + m + 2.</p>
                        <p>Để hàm số đồng biến trên [2, +∞), ta cần y' &ge; 0 với mọi x &ge; 2.</p>
                        <p>⇔ x² + 2 &ge; m(2x - 1).</p>
                        <p>Vì x &ge; 2 nên 2x-1 &gt; 0. Ta có thể chia hai vế:</p>
                        <p>m &le; (x² + 2) / (2x - 1).</p>
                        <p>Đặt g(x) = (x² + 2) / (2x - 1). Ta cần tìm giá trị nhỏ nhất của g(x) trên [2, +∞).</p>
                        <p>g'(x) = (2x² - 2x - 4) / (2x - 1)². g'(x) = 0 ⇔ 2(x² - x - 2) = 0 ⇔ x=2 hoặc x=-1 (loại).</p>
                        <p>Bảng biến thiên của g(x) trên [2, +∞) cho thấy g(x) đồng biến. Do đó, min g(x) = g(2) = (2²+2)/(2*2-1) = 2.</p>
                        <p>Vậy, m &le; min g(x) ⇔ <span className="font-bold">m &le; 2</span>.</p>
                    </div>
                </details>
            </div>
        </Accordion>

        <Accordion title="Dạng 10: Bài toán tối ưu hóa thực tế">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài:</h4>
                <ul className="list-disc list-inside text-sm">
                    <li><strong>Bước 1:</strong> Xác định đại lượng cần tối ưu (diện tích, thể tích, chi phí, ...) và đặt nó là một hàm số, ví dụ S(x), V(x).</li>
                    <li><strong>Bước 2:</strong> Tìm miền xác định của biến số dựa trên điều kiện thực tế của bài toán (ví dụ: chiều dài phải dương).</li>
                    <li><strong>Bước 3:</strong> Sử dụng các công cụ khảo sát hàm số (đạo hàm, bảng biến thiên) để tìm GTLN/GTNN của hàm số trên miền xác định đó.</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Một tấm bìa hình vuông cạnh 12 cm. Người ta cắt ở bốn góc bốn hình vuông bằng nhau rồi gập lại để làm một cái hộp không nắp. Cạnh của hình vuông bị cắt phải bằng bao nhiêu để thể tích hộp là lớn nhất?</p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-3">
                        <p>Gọi x là cạnh hình vuông bị cắt (cm). Điều kiện: 0 &lt; x &lt; 6.</p>
                        <p>Đáy hộp là hình vuông có cạnh (12 - 2x). Chiều cao hộp là x.</p>
                        <p>Thể tích hộp: V(x) = x(12 - 2x)² = 4x(6 - x)².</p>
                        <p>V'(x) = 4(6-x)² - 8x(6-x) = 4(6-x)(6-x-2x) = 4(6-x)(6-3x).</p>
                        <p>V'(x) = 0 ⇔ x=6 (loại) hoặc x=2 (nhận).</p>
                        <p>Lập bảng biến thiên cho V(x) trên khoảng (0, 6), ta thấy V(x) đạt giá trị lớn nhất tại x=2.</p>
                        <p>Vậy, để thể tích hộp lớn nhất, cạnh hình vuông bị cắt phải bằng <span className="font-bold">2 cm</span>.</p>
                    </div>
                </details>
            </div>
        </Accordion>

        <Accordion title="Dạng 11: Đồ thị hàm số chứa dấu giá trị tuyệt đối">
          <div className="p-4 bg-blue-50 rounded-lg space-y-3">
            <h4 className="font-semibold">Mẹo làm bài (Suy đồ thị):</h4>
            <ul className="list-disc list-inside text-sm space-y-2">
                <li>
                    <strong>Vẽ đồ thị y = |f(x)| từ y = f(x):</strong>
                    <ul className="list-circle list-inside ml-5">
                        <li>Bước 1: Giữ nguyên phần đồ thị f(x) nằm phía trên trục Ox (nơi f(x) &ge; 0).</li>
                        <li>Bước 2: Lấy đối xứng qua trục Ox đối với phần đồ thị f(x) nằm phía dưới trục Ox.</li>
                        <li>Bước 3: Xóa bỏ phần đồ thị f(x) nằm phía dưới trục Ox.</li>
                    </ul>
                </li>
                <li>
                   <strong>Vẽ đồ thị y = f(|x|) từ y = f(x):</strong>
                   <ul className="list-circle list-inside ml-5">
                       <li>Bước 1: Giữ nguyên phần đồ thị f(x) nằm bên phải trục Oy (nơi x &ge; 0).</li>
                       <li>Bước 2: Xóa bỏ phần đồ thị f(x) nằm bên trái trục Oy.</li>
                       <li>Bước 3: Lấy đối xứng phần đồ thị đã giữ lại ở bước 1 qua trục Oy.</li>
                   </ul>
                </li>
            </ul>
          </div>
           <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
            <h4 className="font-semibold">Bài tập vận dụng:</h4>
            <p>Từ đồ thị hàm số <span className="font-mono">y = x³ - 3x² + 2</span> (Dạng 1), hãy vẽ đồ thị hàm số <span className="font-mono">y = |x³ - 3x² + 2|</span></p>
            <details className="mt-2 text-sm">
                <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-3">
                    <p>Áp dụng quy tắc vẽ đồ thị y = |f(x)|, ta thực hiện:</p>
                    <ul className="list-decimal list-inside ml-4">
                        <li>Giữ nguyên phần đồ thị y = x³ - 3x² + 2 nằm trên trục Ox.</li>
                        <li>Lấy đối xứng phần đồ thị nằm dưới trục Ox qua trục Ox.</li>
                    </ul>
                    <Exercise11Chart />
                </div>
            </details>
           </div>
        </Accordion>
        
        <Accordion title="Dạng 12: Biện luận số nghiệm bằng đồ thị (Hàm hợp, ghép trục)">
            <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-semibold">Mẹo làm bài (Phương pháp ghép trục):</h4>
                <p className="text-sm">Đây là phương pháp mạnh để khảo sát nhanh hàm hợp y = f(u(x)).</p>
                <ul className="list-disc list-inside text-sm">
                    <li><strong>Bước 1:</strong> Lập bảng biến thiên cho hàm u = u(x).</li>
                    <li><strong>Bước 2:</strong> Lập bảng biến thiên cho hàm y = f(u). Trục u sẽ lấy các giá trị đặc biệt từ dòng u trong bảng biến thiên trên. Chiều biến thiên của y theo u được suy ra từ BBT của hàm f(x) gốc.</li>
                    <li><strong>Bước 3:</strong> Dựa vào BBT của f(u(x)) vừa lập, biện luận số nghiệm của phương trình f(u(x)) = m.</li>
                </ul>
            </div>
            <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-3">
                <h4 className="font-semibold">Bài tập vận dụng:</h4>
                <p>Cho hàm số <span className="font-mono">f(x) = x³ - 3x² + 2</span>. Tìm m để phương trình <span className="font-mono">f(cosx) = m</span> có đúng 4 nghiệm trên đoạn [0, 2π].</p>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer font-medium text-green-600 hover:text-green-700">Xem lời giải</summary>
                    <div className="mt-4 p-4 bg-white rounded-md border text-base text-gray-800 space-y-3">
                        <p>Đặt u = cosx. Với x ∈ [0, 2π], ta có u ∈ [-1, 1].</p>
                        <p>Phương trình trở thành f(u) = m, với u ∈ [-1, 1].</p>
                        <p>Khảo sát hàm f(u) = u³ - 3u² + 2 trên đoạn [-1, 1].</p>
                        <p>f'(u) = 3u² - 6u = 3u(u-2). f'(u) = 0 ⇔ u=0 hoặc u=2 (loại).</p>
                        <p>Bảng biến thiên của f(u) trên [-1, 1]:</p>
                         <div className="overflow-x-auto my-2">
                             <table className="min-w-[300px] text-center border-collapse border">
                                 <tbody>
                                     <tr><td className="border p-2 font-semibold">u</td><td className="border p-2">-1</td><td className="border p-2"></td><td className="border p-2">0</td><td className="border p-2"></td><td className="border p-2">1</td></tr>
                                     <tr><td className="border p-2 font-semibold">f(u)</td><td className="border p-2 font-bold text-red-600">-2</td><td className="border p-2 text-2xl">↗</td><td className="border p-2 font-bold text-blue-600">2</td><td className="border p-2 text-2xl">↘</td><td className="border p-2 font-bold">0</td></tr>
                                 </tbody>
                             </table>
                         </div>
                        <p>Biện luận:</p>
                        <ul className="list-disc list-inside ml-4 text-sm">
                            <li>Một nghiệm u ∈ (-1, 1) cho 2 nghiệm x.</li>
                            <li>Một nghiệm u = ±1 cho 1 nghiệm x.</li>
                        </ul>
                        <p>Để có 4 nghiệm x, ta cần phương trình f(u)=m có 2 nghiệm phân biệt u₁, u₂ đều thuộc (-1, 1).</p>
                        <p>Dựa vào BBT của f(u), điều này xảy ra khi <span className="font-bold">0 &lt; m &lt; 2</span>.</p>
                    </div>
                </details>
            </div>
        </Accordion>
      </div>
    </div>
  );
};

export default SectionSurvey;