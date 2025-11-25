import React, { useState, useMemo } from 'react';
import { SectionHeader } from '../ContentDisplay';
import { ChevronDownIcon, ScaleIcon, PuzzleIcon, ChartBarIcon, BeakerIcon } from '../Icons';
import {
  ResponsiveContainer,
  LineChart,
  AreaChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
  Legend,
} from 'recharts';

// Reusable Accordion Component
interface AccordionProps {
  title: string;
  icon: React.FC<{ className?: string }>;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, icon: Icon, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm mb-4">
      <h2 id={`accordion-header-${title}`}>
        <button
          type="button"
          className="flex justify-between items-center w-full p-5 font-medium text-left text-gray-700 hover:bg-gray-50 focus:ring-4 focus:ring-blue-200 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={`accordion-body-${title}`}
        >
          <div className="flex items-center">
            <Icon className="w-6 h-6 mr-3 text-blue-600" />
            <span className="text-lg">{title}</span>
          </div>
          <ChevronDownIcon className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      <div
        id={`accordion-body-${title}`}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[1500px]' : 'max-h-0'
        }`}
        aria-labelledby={`accordion-header-${title}`}
      >
        <div className="p-5 border-t border-gray-200 text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
};


// Interactive Slider
interface InteractiveSliderProps {
    label: string;
    unit: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
}

const InteractiveSlider: React.FC<InteractiveSliderProps> = ({ label, unit, value, onChange, min, max, step }) => (
    <div className="mb-4">
        <label htmlFor={`${label}-slider`} className="block text-sm font-medium text-gray-700 mb-1">
            {label}: <span className="font-bold text-blue-600">{value.toFixed(2)}</span> {unit}
        </label>
        <input
            id={`${label}-slider`}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
    </div>
);


// Economics Application
const EconomicsApp: React.FC = () => {
    const [units, setUnits] = useState(50);
    const costFunc = (x: number) => 500 + 10 * x + 0.05 * x * x;
    const revenueFunc = (x: number) => (40 - 0.1 * x) * x;
    const profitFunc = (x: number) => revenueFunc(x) - costFunc(x);

    const { data, maxProfitPoint } = useMemo(() => {
        const chartData = [];
        for (let x = 0; x <= 200; x += 2) {
            chartData.push({
                units: x,
                profit: profitFunc(x),
            });
        }
        // Derivative of profit P'(x) = -0.3x + 30. P'(x)=0 -> x = 100
        const maxX = 100;
        const maxY = profitFunc(maxX);
        return { data: chartData, maxProfitPoint: { x: maxX, y: maxY } };
    }, []);

    const currentProfit = profitFunc(units);

    return (
        <Accordion title="Tối ưu hóa trong Kinh tế" icon={ScaleIcon}>
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <p className="mb-4">Một công ty sản xuất sản phẩm với hàm chi phí C(x) và hàm doanh thu R(x) (phụ thuộc vào giá bán). Lợi nhuận P(x) = R(x) - C(x). Ta cần tìm số sản phẩm 'x' để lợi nhuận là lớn nhất.</p>
                    <p className="font-mono text-sm bg-gray-100 p-2 rounded mb-4">P(x) = (40x - 0.1x²) - (500 + 10x + 0.05x²)</p>
                    <InteractiveSlider label="Số sản phẩm" unit="sản phẩm" value={units} onChange={setUnits} min={0} max={200} step={1} />
                     <div className="mt-4 text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                        <p>Với <span className="font-bold">{units.toFixed(0)}</span> sản phẩm, lợi nhuận là: <span className="font-bold text-lg text-blue-700">${currentProfit.toFixed(2)}</span></p>
                        <p className="text-sm mt-2">Lợi nhuận tối đa <span className="font-bold text-green-600">${maxProfitPoint.y.toFixed(2)}</span> đạt được khi sản xuất <span className="font-bold text-green-600">{maxProfitPoint.x}</span> sản phẩm.</p>
                    </div>
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="units" domain={[0, 200]} ticks={[0, 50, 100, 150, 200]} label={{ value: 'Số sản phẩm (x)', position: 'insideBottom', offset: -5 }}/>
                            <YAxis width={80} label={{ value: 'Lợi nhuận ($)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                            <Legend verticalAlign="top" />
                            <Area type="monotone" dataKey="profit" stroke="#1d4ed8" fill="#3b82f6" name="Lợi nhuận P(x)" />
                            <ReferenceDot x={maxProfitPoint.x} y={maxProfitPoint.y} r={8} fill="#16a34a" stroke="white" strokeWidth={2} isFront={true} />
                            <ReferenceDot x={units} y={currentProfit} r={6} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Accordion>
    );
};

// Engineering Application
const EngineeringApp: React.FC = () => {
    const [cutSize, setCutSize] = useState(2);
    const volumeFunc = (x: number) => (12 - 2 * x) * (12 - 2 * x) * x;

    const { data, maxVolumePoint } = useMemo(() => {
        const chartData = [];
        for (let i = 0; i < 60; i++) {
            const x = i / 10.0;
            chartData.push({
                cut: x,
                volume: volumeFunc(x),
            });
        }
        // V'(x) = 12x^2 - 96x + 144. V'(x)=0 -> x=2 or x=6 (loại).
        const maxX = 2;
        const maxY = volumeFunc(maxX);
        return { data: chartData, maxVolumePoint: { x: maxX, y: maxY } };
    }, []);

    const currentVolume = volumeFunc(cutSize);

    return (
        <Accordion title="Thiết kế trong Kỹ thuật" icon={PuzzleIcon}>
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                     <p className="mb-4">Từ một tấm bìa hình vuông cạnh 12cm, cắt bốn góc bốn hình vuông cạnh 'x' rồi gập lại để được một hộp không nắp. Tìm 'x' để thể tích hộp là lớn nhất.</p>
                    <p className="font-mono text-sm bg-gray-100 p-2 rounded mb-4">V(x) = x · (12 - 2x)²</p>
                    <InteractiveSlider label="Cạnh hình vuông cắt (x)" unit="cm" value={cutSize} onChange={setCutSize} min={0} max={5.99} step={0.01} />
                     <div className="mt-4 text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                        <p>Với x = <span className="font-bold">{cutSize.toFixed(2)}</span> cm, thể tích là: <span className="font-bold text-lg text-blue-700">{currentVolume.toFixed(2)}</span> cm³</p>
                         <p className="text-sm mt-2">Thể tích tối đa <span className="font-bold text-green-600">{maxVolumePoint.y.toFixed(2)}</span> cm³ đạt được khi x = <span className="font-bold text-green-600">{maxVolumePoint.x}</span> cm.</p>
                    </div>
                </div>
                <div className="h-80">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                             <XAxis type="number" dataKey="cut" domain={[0, 6]} ticks={[0, 1, 2, 3, 4, 5, 6]} label={{ value: 'Cạnh cắt (x)', position: 'insideBottom', offset: -5 }}/>
                             <YAxis width={70} label={{ value: 'Thể tích (cm³)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value: number) => `${value.toFixed(2)} cm³`} />
                            <Legend verticalAlign="top" />
                            <Area type="monotone" dataKey="volume" stroke="#1d4ed8" fill="#3b82f6" name="Thể tích V(x)" />
                            <ReferenceDot x={maxVolumePoint.x} y={maxVolumePoint.y} r={8} fill="#16a34a" stroke="white" strokeWidth={2} isFront={true} />
                             <ReferenceDot x={cutSize} y={currentVolume} r={6} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Accordion>
    );
};

// Physics Application
const PhysicsApp: React.FC = () => {
    const [time, setTime] = useState(1);
    const positionFunc = (t: number) => -5 * t * t + 20 * t + 5;
    const velocityFunc = (t: number) => -10 * t + 20;

    const { data, maxPositionPoint } = useMemo(() => {
        const chartData = [];
        for (let i = 0; i <= 50; i++) {
            const t = i / 10.0;
            chartData.push({
                time: t,
                position: positionFunc(t),
                velocity: velocityFunc(t),
            });
        }
        // s'(t) = v(t) = -10t + 20. v(t)=0 -> t=2
        const maxT = 2;
        const maxY = positionFunc(maxT);
        return { data: chartData, maxPositionPoint: { x: maxT, y: maxY } };
    }, []);

    const currentPosition = positionFunc(time);
    const currentVelocity = velocityFunc(time);
    
    return (
        <Accordion title="Mô tả Chuyển động trong Vật lý" icon={ChartBarIcon}>
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                     <p className="mb-4">Một vật được ném lên cao với phương trình vị trí s(t). Vận tốc v(t) = s'(t). Tìm thời điểm 't' và độ cao lớn nhất vật đạt được.</p>
                    <p className="font-mono text-sm bg-gray-100 p-2 rounded mb-4">s(t) = -5t² + 20t + 5</p>
                    <InteractiveSlider label="Thời gian (t)" unit="giây" value={time} onChange={setTime} min={0} max={5} step={0.1} />
                     <div className="mt-4 text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                        <p>Tại t = <span className="font-bold">{time.toFixed(1)}</span> s, độ cao là: <span className="font-bold text-lg text-blue-700">{currentPosition.toFixed(2)}</span> m</p>
                        <p>Vận tốc: <span className="font-bold">{currentVelocity.toFixed(1)} m/s</span> {currentVelocity > 0 ? '(đang đi lên)' : '(đang đi xuống)'}</p>
                         <p className="text-sm mt-2">Độ cao tối đa <span className="font-bold text-green-600">{maxPositionPoint.y.toFixed(2)}</span> m đạt được tại t = <span className="font-bold text-green-600">{maxPositionPoint.x}</span> s (khi vận tốc bằng 0).</p>
                    </div>
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="time" domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} label={{ value: 'Thời gian (s)', position: 'insideBottom', offset: -5 }}/>
                            <YAxis yAxisId="left" width={60} label={{ value: 'Vị trí (m)', angle: -90, position: 'insideLeft' }}/>
                            <YAxis yAxisId="right" orientation="right" width={60} label={{ value: 'Vận tốc (m/s)', angle: -90, position: 'insideRight' }}/>
                            <Tooltip formatter={(value: number, name: string) => [`${value.toFixed(2)} ${name === 'Vị trí' ? 'm' : 'm/s'}`]} />
                            <Legend verticalAlign="top" />
                            <Line yAxisId="left" type="monotone" dataKey="position" stroke="#1d4ed8" name="Vị trí" />
                             <Line yAxisId="right" type="monotone" dataKey="velocity" stroke="#22c55e" name="Vận tốc" />
                            <ReferenceDot x={maxPositionPoint.x} y={maxPositionPoint.y} r={8} yAxisId="left" fill="#16a34a" stroke="white" strokeWidth={2} isFront={true} />
                            <ReferenceDot x={time} y={currentPosition} yAxisId="left" r={6} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Accordion>
    );
};

// Biology Application
const BiologyApp: React.FC = () => {
    const [time, setTime] = useState(5);
    // Logistic function: P(t) = L / (1 + e^(-k(t-t0)))
    // L=1000, k=1, t0=5
    const populationFunc = (t: number) => 1000 / (1 + Math.exp(-(t - 5)));
    const growthRateFunc = (t: number) => {
        const expTerm = Math.exp(-(t - 5));
        return (1000 * expTerm) / Math.pow(1 + expTerm, 2);
    };

    const { data, inflectionPoint } = useMemo(() => {
        const chartData = [];
        for (let i = 0; i <= 50; i++) {
            const t = i * 0.2;
            chartData.push({
                time: t,
                population: populationFunc(t),
                growthRate: growthRateFunc(t),
            });
        }
        // Inflection point is at t0 = 5
        const inflT = 5;
        const inflY = populationFunc(inflT);
        return { data: chartData, inflectionPoint: { x: inflT, y: inflY } };
    }, []);
    
    const currentPopulation = populationFunc(time);
    const currentGrowthRate = growthRateFunc(time);

    return (
        <Accordion title="Mô hình Tăng trưởng trong Sinh học" icon={BeakerIcon}>
            <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <p className="mb-4">Sự phát triển của một quần thể vi khuẩn được mô tả bằng hàm logistic. Ta muốn tìm thời điểm mà tốc độ tăng trưởng là lớn nhất.</p>
                    <p className="font-mono text-sm bg-gray-100 p-2 rounded mb-4">P(t) = 1000 / (1 + e<sup>-(t-5)</sup>)</p>
                    <InteractiveSlider label="Thời gian (t)" unit="giờ" value={time} onChange={setTime} min={0} max={10} step={0.1} />
                    <div className="mt-4 text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                        <p>Tại t = <span className="font-bold">{time.toFixed(1)}</span> giờ, số lượng là: <span className="font-bold text-lg text-blue-700">{currentPopulation.toFixed(0)}</span></p>
                        <p>Tốc độ tăng trưởng: <span className="font-bold">{currentGrowthRate.toFixed(1)}/giờ</span></p>
                        <p className="text-sm mt-2">Tốc độ tăng trưởng lớn nhất tại <span className="font-bold text-green-600">t={inflectionPoint.x} giờ</span> (điểm uốn của đồ thị).</p>
                    </div>
                </div>
                <div className="h-80">
                     <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                             <XAxis type="number" dataKey="time" domain={[0, 10]} ticks={[0, 2, 4, 5, 6, 8, 10]} label={{ value: 'Thời gian (giờ)', position: 'insideBottom', offset: -5 }}/>
                             <YAxis yAxisId="left" width={60} label={{ value: 'Số lượng', angle: -90, position: 'insideLeft' }}/>
                             <YAxis yAxisId="right" orientation="right" width={70} label={{ value: 'Tốc độ tăng', angle: -90, position: 'insideRight' }}/>
                            <Tooltip formatter={(value: number, name: string) => [`${value.toFixed(2)} ${name === 'Số lượng' ? '' : '/giờ'}`]}/>
                            <Legend verticalAlign="top" />
                            <Line yAxisId="left" type="monotone" dataKey="population" stroke="#1d4ed8" name="Số lượng" />
                            <Line yAxisId="right" type="monotone" dataKey="growthRate" stroke="#22c55e" name="Tốc độ tăng" />
                            <ReferenceDot x={inflectionPoint.x} y={inflectionPoint.y} yAxisId="left" r={8} fill="#16a34a" stroke="white" strokeWidth={2} isFront={true} />
                            <ReferenceDot x={time} y={currentPopulation} yAxisId="left" r={6} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Accordion>
    );
};


const SectionApplications: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Ứng dụng thực tiễn" subtitle="Tương tác với các mô hình để xem khảo sát hàm số giải quyết vấn đề trong thực tế như thế nào." />
      
      <div className="bg-indigo-50 border-l-4 border-indigo-400 p-6 rounded-r-lg mb-12">
        <p className="text-gray-800 leading-relaxed">
          Thay vì chỉ đọc lý thuyết, hãy tự tay khám phá! Mỗi ví dụ dưới đây là một "phòng thí nghiệm" nhỏ, nơi bạn có thể thay đổi các tham số và quan sát ngay lập tức cách hàm số mô tả và tối ưu hóa một vấn đề thực tế.
        </p>
      </div>
      
      <div className="space-y-4">
        <EconomicsApp />
        <EngineeringApp />
        <PhysicsApp />
        <BiologyApp />
      </div>
    </div>
  );
};

export default SectionApplications;