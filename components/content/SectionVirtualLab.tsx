import React, { useState, useMemo } from 'react';
import { SectionHeader } from '../ContentDisplay';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer, Dot } from 'recharts';

interface ParamSliderProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
}

const ParamSlider: React.FC<ParamSliderProps> = ({ label, value, onChange, min, max, step }) => (
    <div className="mb-4">
        <label htmlFor={`${label}-slider`} className="block text-sm font-medium text-gray-700 mb-1">
            {label} = {value.toFixed(2)}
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

const QuadraticLab: React.FC = () => {
    const [params, setParams] = useState({ a: 1, b: -2, c: -3 });

    const handleParamChange = (param: 'a' | 'b' | 'c', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, vertex, axisOfSymmetry } = useMemo(() => {
        const { a, b, c } = params;
        const func = (x: number) => a * x ** 2 + b * x + c;

        const chartData = [];
        for (let x = -10; x <= 10; x += 0.2) {
            chartData.push({ x: parseFloat(x.toFixed(2)), y: func(x) });
        }

        let vert = null;
        let axis = null;
        if (a !== 0) {
            const vx = -b / (2 * a);
            const vy = func(vx);
            vert = { x: vx, y: vy };
            axis = vx;
        }

        return { data: chartData, vertex: vert, axisOfSymmetry: axis };
    }, [params]);

    const CustomDot: React.FC<any> = (props) => {
        const { cx, cy, payload } = props;
        if (vertex && Math.abs(payload.x - vertex.x) < 0.1) {
            return <Dot cx={cx} cy={cy} r={6} fill="#dc2626" stroke="white" strokeWidth={2} />;
        }
        return null;
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = ax² + bx + c</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b" value={params.b} onChange={v => handleParamChange('b', v)} min={-10} max={10} step={0.1} />
                <ParamSlider label="c" value={params.c} onChange={v => handleParamChange('c', v)} min={-10} max={10} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Hệ số 'a' ảnh hưởng đến độ rộng và hướng của parabol như thế nào?</li>
                        <li>Trục đối xứng (x = -b/2a) thay đổi ra sao khi 'a' và 'b' thay đổi?</li>
                        <li>Đỉnh của parabol (chấm đỏ) luôn nằm trên trục đối xứng.</li>
                        <li>Hệ số 'c' là gì của đồ thị?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]}/>
                        <YAxis type="number" domain={[-15, 15]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        {axisOfSymmetry !== null && <ReferenceLine x={axisOfSymmetry} stroke="green" strokeDasharray="5 5" label={{ value: `x=${axisOfSymmetry.toFixed(1)}`, position: 'insideTopRight', fill: 'green' }} />}
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const CubicLab: React.FC = () => {
    const [params, setParams] = useState({ a: 1, b: -3, c: 0, d: 2 });

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, extrema } = useMemo(() => {
        const { a, b, c, d } = params;
        const func = (x: number) => a * x ** 3 + b * x ** 2 + c * x + d;
        const derivative = (x: number) => 3 * a * x ** 2 + 2 * b * x + c;

        const chartData = [];
        for (let x = -5; x <= 5; x += 0.1) {
            chartData.push({
                x: parseFloat(x.toFixed(2)),
                y: func(x),
                "y'": derivative(x),
            });
        }

        const extremaPoints: { x: number, y: number }[] = [];
        if (a !== 0) {
            const delta = (2 * b) ** 2 - 4 * (3 * a) * c;
            if (delta >= 0) {
                const x1 = (-2 * b + Math.sqrt(delta)) / (6 * a);
                const x2 = (-2 * b - Math.sqrt(delta)) / (6 * a);
                if (x1 >= -5 && x1 <= 5) {
                    extremaPoints.push({ x: x1, y: func(x1) });
                }
                if (delta > 0 && x2 >= -5 && x2 <= 5) {
                    extremaPoints.push({ x: x2, y: func(x2) });
                }
            }
        }

        return { data: chartData, extrema: extremaPoints };
    }, [params]);

    const CustomDot: React.FC<any> = (props) => {
        const { cx, cy, payload } = props;
        const isExtrema = extrema.some(p => Math.abs(p.x - payload.x) < 0.05);
        if (isExtrema) {
            return <Dot cx={cx} cy={cy} r={6} fill="#dc2626" stroke="white" strokeWidth={2} />;
        }
        return null;
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = ax³ + bx² + cx + d</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b" value={params.b} onChange={v => handleParamChange('b', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="c" value={params.c} onChange={v => handleParamChange('c', v)} min={-10} max={10} step={0.1} />
                <ParamSlider label="d" value={params.d} onChange={v => handleParamChange('d', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Các điểm cực trị của hàm số (chấm đỏ) xuất hiện ở đâu so với đồ thị đạo hàm y' (đường nét đứt)?</li>
                        <li>Khi nào hàm số có 2 cực trị? Khi nào không có? (Gợi ý: xem delta của y')</li>
                        <li>Hệ số 'a' ảnh hưởng đến hình dạng chung của đồ thị như thế nào?</li>
                        <li>Hệ số 'd' làm gì với đồ thị?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-5, 5]} ticks={[-5, -2.5, 0, 2.5, 5]}/>
                        <YAxis type="number" domain={[-15, 15]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                        <Line type="monotone" dataKey="y'" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" dot={false} name="f'(x) - Đạo hàm" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const RationalLab: React.FC = () => {
    const [params, setParams] = useState({ a: 2, b: 1, c: 1, d: -1 });

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { dataBranch1, dataBranch2, verticalAsymptote, horizontalAsymptote } = useMemo(() => {
        const { a, b, c, d } = params;
        const xMin = -10, xMax = 10;
        const data1 = [], data2 = [];
        let vAsymptote = null, hAsymptote = null;

        if (c !== 0) {
            vAsymptote = -d / c;
            hAsymptote = a / c;
            const func = (x: number) => (a * x + b) / (c * x + d);
            
            for (let x = xMin; x <= xMax; x += 0.1) {
                if (Math.abs(x - vAsymptote) < 0.1) continue;
                const point = { x: parseFloat(x.toFixed(2)), y: func(x) };
                if (x < vAsymptote) {
                    data1.push(point);
                } else {
                    data2.push(point);
                }
            }
        } else if (d !== 0) { // c = 0, becomes a line y = (a/d)x + (b/d)
            const func = (x: number) => (a * x + b) / d;
            for (let x = xMin; x <= xMax; x += 0.1) {
                 data1.push({ x: parseFloat(x.toFixed(2)), y: func(x) });
            }
        }
        
        return { dataBranch1: data1, dataBranch2: data2, verticalAsymptote: vAsymptote, horizontalAsymptote: hAsymptote };
    }, [params]);

    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = (ax + b) / (cx + d)</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b" value={params.b} onChange={v => handleParamChange('b', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="c" value={params.c} onChange={v => handleParamChange('c', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="d" value={params.d} onChange={v => handleParamChange('d', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Tiệm cận ngang (y = a/c) thay đổi thế nào khi bạn điều chỉnh 'a' và 'c'?</li>
                        <li>Tiệm cận đứng (x = -d/c) thay đổi thế nào khi bạn điều chỉnh 'c' và 'd'?</li>
                        <li>Điều gì xảy ra với đồ thị khi ad - bc = 0?</li>
                        <li>Khi c = 0, đồ thị biến thành dạng gì?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart margin={{ top: 15, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]} allowDataOverflow={true} />
                        <YAxis type="number" domain={[-10, 10]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend wrapperStyle={{ top: -5 }} />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1} />
                        {verticalAsymptote !== null && <ReferenceLine x={verticalAsymptote} stroke="red" strokeDasharray="5 5" label={{ value: `x=${verticalAsymptote.toFixed(1)}`, position: 'insideTopLeft', fill: 'red' }} />}
                        {horizontalAsymptote !== null && <ReferenceLine y={horizontalAsymptote} stroke="green" strokeDasharray="5 5" label={{ value: `y=${horizontalAsymptote.toFixed(1)}`, position: 'insideTopRight', fill: 'green' }} />}
                        
                        <Line data={dataBranch1} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="f(x)" />
                        <Line data={dataBranch2} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const BiquadraticLab: React.FC = () => {
    const [params, setParams] = useState({ a: 1, b: -4, c: 2 });

    const handleParamChange = (param: 'a' | 'b' | 'c', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, extrema } = useMemo(() => {
        const { a, b, c } = params;
        const func = (x: number) => a * x ** 4 + b * x ** 2 + c;
        const derivative = (x: number) => 4 * a * x ** 3 + 2 * b * x;

        const chartData = [];
        for (let x = -4; x <= 4; x += 0.05) {
            chartData.push({
                x: parseFloat(x.toFixed(2)),
                y: func(x),
                "y'": derivative(x),
            });
        }

        const extremaPoints: { x: number, y: number }[] = [];
        if (a !== 0) {
            extremaPoints.push({ x: 0, y: func(0) });
            const x_sq = -b / (2 * a);
            if (x_sq > 0) {
                const x_val = Math.sqrt(x_sq);
                extremaPoints.push({ x: x_val, y: func(x_val) });
                extremaPoints.push({ x: -x_val, y: func(-x_val) });
            }
        } else if (b !== 0) {
            extremaPoints.push({ x: 0, y: func(0) });
        }

        return { data: chartData, extrema: extremaPoints };
    }, [params]);

    const CustomDot: React.FC<any> = (props) => {
        const { cx, cy, payload } = props;
        const isExtrema = extrema.some(p => Math.abs(p.x - payload.x) < 0.03);
        if (isExtrema) {
            return <Dot cx={cx} cy={cy} r={6} fill="#dc2626" stroke="white" strokeWidth={2} />;
        }
        return null;
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = ax⁴ + bx² + c</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-2} max={2} step={0.1} />
                <ParamSlider label="b" value={params.b} onChange={v => handleParamChange('b', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="c" value={params.c} onChange={v => handleParamChange('c', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Khi nào hàm số có 3 điểm cực trị? Khi nào chỉ có 1? (Gợi ý: xem dấu của a và b)</li>
                        <li>Đồ thị luôn đối xứng qua trục Oy. Tại sao?</li>
                        <li>Hệ số 'c' có vai trò gì đối với đồ thị?</li>
                        <li>Điều gì xảy ra khi a=0?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-4, 4]} ticks={[-4, -2, 0, 2, 4]}/>
                        <YAxis type="number" domain={[-10, 10]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                        <Line type="monotone" dataKey="y'" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" dot={false} name="f'(x) - Đạo hàm" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const SlantAsymptoteLab: React.FC = () => {
    const [params, setParams] = useState({ a: 1, b: 0, c: -4, d: -2 });

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { dataBranch1, dataBranch2, verticalAsymptote, extrema } = useMemo(() => {
        const { a, b, c, d } = params;
        if (d === 0) return { dataBranch1: [], dataBranch2: [], verticalAsymptote: null, extrema: [] }; // Prevent division by zero if x+d is in denominator

        const xMin = -10, xMax = 10;
        const data1 = [], data2 = [];
        
        const vAsymptote = -d;
        const func = (x: number) => (a * x ** 2 + b * x + c) / (x + d);
        const slantFunc = (x: number) => a * x + (b - a * d);

        for (let x = xMin; x <= xMax; x += 0.1) {
            const currentX = parseFloat(x.toFixed(2));
            if (Math.abs(currentX - vAsymptote) < 0.1) continue;
            
            const point = { x: currentX, y: func(currentX), slant: slantFunc(currentX) };
            if (currentX < vAsymptote) {
                data1.push(point);
            } else {
                data2.push(point);
            }
        }

        const extremaPoints: { x: number, y: number }[] = [];
        if (a !== 0) {
            const derivA = a;
            const derivB = 2 * a * d;
            const derivC = b * d - c;
            const delta = derivB ** 2 - 4 * derivA * derivC;

            if (delta >= 0) {
                const x1 = (-derivB + Math.sqrt(delta)) / (2 * derivA);
                const x2 = (-derivB - Math.sqrt(delta)) / (2 * derivA);
                if (Math.abs(x1 - vAsymptote) > 1e-6) extremaPoints.push({ x: x1, y: func(x1) });
                if (delta > 0 && Math.abs(x2 - vAsymptote) > 1e-6) extremaPoints.push({ x: x2, y: func(x2) });
            }
        }
        
        return { dataBranch1: data1, dataBranch2: data2, verticalAsymptote: vAsymptote, extrema: extremaPoints };
    }, [params]);

    const CustomDot: React.FC<any> = (props) => {
        const { cx, cy, payload } = props;
        const isExtrema = extrema.some(p => Math.abs(p.x - payload.x) < 0.05);
        if (isExtrema) {
            return <Dot cx={cx} cy={cy} r={6} fill="#dc2626" stroke="white" strokeWidth={2} />;
        }
        return null;
    };

    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = (ax² + bx + c) / (x + d)</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-3} max={3} step={0.1} />
                <ParamSlider label="b" value={params.b} onChange={v => handleParamChange('b', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="c" value={params.c} onChange={v => handleParamChange('c', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="d" value={params.d} onChange={v => handleParamChange('d', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Tiệm cận xiên (đường nét đứt màu cam) có phương trình là gì? Nó phụ thuộc vào những hệ số nào?</li>
                        <li>Khi nào thì hàm số có hai điểm cực trị?</li>
                        <li>Thay đổi 'd' ảnh hưởng đến tiệm cận đứng như thế nào?</li>
                        <li>Điều gì xảy ra khi a=0? Đồ thị biến thành dạng quen thuộc nào?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart margin={{ top: 15, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]} allowDataOverflow={true} />
                        <YAxis type="number" domain={[-20, 20]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend wrapperStyle={{ top: -5 }} />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1} />
                        {verticalAsymptote !== null && <ReferenceLine x={verticalAsymptote} stroke="red" strokeDasharray="5 5" label={{ value: `x=${verticalAsymptote.toFixed(1)}`, position: 'insideTopLeft', fill: 'red' }} />}
                        
                        <Line data={[...dataBranch1, ...dataBranch2]} type="monotone" dataKey="slant" stroke="#f97316" strokeDasharray="5 5" dot={false} name="Tiệm cận xiên" />
                        <Line data={dataBranch1} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                        <Line data={dataBranch2} type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const AbsoluteValueLab: React.FC = () => {
    const [params, setParams] = useState({ a: 2, h: 1, k: -3 });

    const handleParamChange = (param: 'a' | 'h' | 'k', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, vertex } = useMemo(() => {
        const { a, h, k } = params;
        const func = (x: number) => a * Math.abs(x - h) + k;
        const chartData = [];
        const xMin = h - 10, xMax = h + 10;
        for (let x = xMin; x <= xMax; x += 0.2) {
             chartData.push({ x: parseFloat(x.toFixed(2)), y: func(x) });
        }
        const vert = { x: h, y: k };
        
        return { data: chartData, vertex: vert };
    }, [params]);

    const CustomDot: React.FC<any> = (props) => {
        const { cx, cy, payload } = props;
        if (vertex && Math.abs(payload.x - vertex.x) < 0.1) {
            return <Dot cx={cx} cy={cy} r={6} fill="#dc2626" stroke="white" strokeWidth={2} />;
        }
        return null;
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = a|x - h| + k</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="h" value={params.h} onChange={v => handleParamChange('h', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="k" value={params.k} onChange={v => handleParamChange('k', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Đỉnh của đồ thị (chấm đỏ) luôn có tọa độ (h, k).</li>
                        <li>Hệ số 'a' điều khiển độ dốc và hướng của hình chữ 'V'.</li>
                        <li>Đồ thị đối xứng qua đường thẳng x=h.</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={['dataMin - 1', 'dataMax + 1']} allowDataOverflow={true} />
                        <YAxis type="number" domain={['dataMin - 1', 'dataMax + 1']} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};


const SquareRootLab: React.FC = () => {
    const [params, setParams] = useState({ a: 2, b: 1, c: -1, d: -2 });

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        if (param === 'b' && Math.abs(value) < 0.1) {
            value = value >= 0 ? 0.1 : -0.1;
        }
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, startingPoint } = useMemo(() => {
        const { a, b, c, d } = params;
        if (b === 0) return { data: [], startingPoint: null };

        const chartData = [];
        const xMin = -10, xMax = 10;
        const startX = -c / b;
        const startPoint = { x: startX, y: d };

        const func = (x: number) => a * Math.sqrt(b * x + c) + d;

        if (b > 0) {
            for (let x = startX; x <= xMax; x += 0.1) {
                if (x < xMin) continue;
                if (chartData.length < 200) { 
                    chartData.push({ x: parseFloat(x.toFixed(2)), y: func(x) });
                }
            }
        } else { // b < 0
            for (let x = startX; x >= xMin; x -= 0.1) {
                if (x > xMax) continue;
                 if (chartData.length < 200) {
                    chartData.push({ x: parseFloat(x.toFixed(2)), y: func(x) });
                 }
            }
            chartData.sort((p1, p2) => p1.x - p2.x);
        }

        return { data: chartData, startingPoint: startPoint };
    }, [params]);

    const CustomDot: React.FC<any> = (props) => {
        const { cx, cy, payload } = props;
        if (startingPoint && Math.abs(payload.x - startingPoint.x) < 0.05) {
            return <Dot cx={cx} cy={cy} r={6} fill="#16a34a" stroke="white" strokeWidth={2} />;
        }
        return null;
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = a√<span style={{textDecoration: 'overline'}}>&nbsp;bx+c&nbsp;</span> + d</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b" value={params.b} onChange={v => handleParamChange('b', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="c" value={params.c} onChange={v => handleParamChange('c', v)} min={-10} max={10} step={0.1} />
                <ParamSlider label="d" value={params.d} onChange={v => handleParamChange('d', v)} min={-10} max={10} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Tập xác định của hàm số (bx+c ≥ 0) thay đổi như thế nào khi thay đổi 'b' và 'c'?</li>
                        <li>Điểm bắt đầu của đồ thị (chấm xanh) có tọa độ là gì?</li>
                        <li>Hệ số 'a' và 'b' ảnh hưởng đến hướng của đồ thị như thế nào?</li>
                        <li>Hệ số 'd' có vai trò gì?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]}/>
                        <YAxis type="number" domain={[-10, 10]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={<CustomDot />} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const TrigonometricLab: React.FC = () => {
    const [params, setParams] = useState({ a: 2, b: 1, c: 0, d: 1 });

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data } = useMemo(() => {
        const { a, b, c, d } = params;
        if (b === 0 || a === 0) return { data: [] };

        const chartData = [];
        const xMin = -2 * Math.PI, xMax = 2 * Math.PI;

        const func = (x: number) => a * Math.sin(b * (x - c)) + d;

        for (let x = xMin; x <= xMax; x += 0.05) {
            chartData.push({ 
                x: parseFloat(x.toFixed(3)), 
                y: func(x),
                midline: d,
                upper: d + Math.abs(a),
                lower: d - Math.abs(a),
            });
        }
        
        return { data: chartData };
    }, [params]);

    const piTicks = [-2*Math.PI, -1.5*Math.PI, -Math.PI, -0.5*Math.PI, 0, 0.5*Math.PI, Math.PI, 1.5*Math.PI, 2*Math.PI];
    const formatXAxis = (tickItem: number) => {
        if (tickItem === 0) return '0';
        const multiple = tickItem / Math.PI;
        if (Math.abs(multiple - Math.round(multiple)) < 1e-9) {
             if (multiple === 1) return 'π';
             if (multiple === -1) return '-π';
             return `${multiple}π`;
        }
        return tickItem.toFixed(1);
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = a · sin(b(x - c)) + d</p>
                <ParamSlider label="a (Biên độ)" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b (Tần số)" value={params.b} onChange={v => handleParamChange('b', v)} min={0.1} max={5} step={0.1} />
                <ParamSlider label="c (Pha)" value={params.c} onChange={v => handleParamChange('c', v)} min={-Math.PI} max={Math.PI} step={0.1} />
                <ParamSlider label="d (Dịch dọc)" value={params.d} onChange={v => handleParamChange('d', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Biên độ 'a' ảnh hưởng đến "độ cao" của sóng như thế nào? Điều gì xảy ra khi a âm?</li>
                        <li>Tần số 'b' làm cho sóng "dày" hay "thưa" hơn?</li>
                        <li>Pha 'c' dịch chuyển đồ thị theo chiều ngang ra sao?</li>
                        <li>Hệ số 'd' nâng lên hoặc hạ xuống toàn bộ đồ thị như thế nào?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-2*Math.PI, 2*Math.PI]} ticks={piTicks} tickFormatter={formatXAxis} />
                        <YAxis type="number" domain={[-10, 10]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1.5} />
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="f(x)" />
                        <Line type="monotone" dataKey="midline" stroke="#f97316" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Đường giữa y=d" />
                        <Line type="monotone" dataKey="upper" stroke="#16a34a" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Biên trên/dưới" />
                         <Line type="monotone" dataKey="lower" stroke="#16a34a" strokeWidth={1} strokeDasharray="3 3" dot={false} hide={true} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const ExponentialLab: React.FC = () => {
    const [params, setParams] = useState({ a: 1, b: 2, c: 0, d: 0 });

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        if (param === 'b' && value < 0.1) {
            value = 0.1;
        }
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, horizontalAsymptote } = useMemo(() => {
        const { a, b, c, d } = params;
        if (b <= 0) return { data: [], horizontalAsymptote: null };

        const chartData = [];
        const xMin = -10, xMax = 10;
        
        const func = (x: number) => a * Math.pow(b, x - c) + d;

        for (let x = xMin; x <= xMax; x += 0.2) {
            const y_val = func(x);
            if (isFinite(y_val)) {
                chartData.push({ x: parseFloat(x.toFixed(2)), y: y_val });
            }
        }
        
        return { data: chartData, horizontalAsymptote: d };
    }, [params]);
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = a · b<sup>x-c</sup> + d</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b (Cơ số)" value={params.b} onChange={v => handleParamChange('b', v)} min={0.1} max={5} step={0.1} />
                <ParamSlider label="c (Dịch ngang)" value={params.c} onChange={v => handleParamChange('c', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="d (Dịch dọc)" value={params.d} onChange={v => handleParamChange('d', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Khi cơ số `b &gt; 1`, đồ thị thể hiện sự tăng trưởng. Khi `0 &lt; b &lt; 1`, đồ thị thể hiện sự suy giảm.</li>
                        <li>Hệ số `a` làm gì khi nó là số âm?</li>
                        <li>Đường tiệm cận ngang (nét đứt màu xanh lá) luôn là `y = d`.</li>
                        <li>Hệ số `c` dịch chuyển đồ thị theo chiều ngang như thế nào?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 15, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]}/>
                        <YAxis type="number" domain={[-10, 10]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend wrapperStyle={{ top: -5 }} />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1} />
                        {horizontalAsymptote !== null && <ReferenceLine y={horizontalAsymptote} stroke="green" strokeDasharray="5 5" label={{ value: `y=${horizontalAsymptote.toFixed(1)}`, position: 'insideTopRight', fill: 'green' }} />}
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const LogarithmicLab: React.FC = () => {
    const [params, setParams] = useState({ a: 1, b: 2.718, c: 0, d: 0 }); // Default base e

    const handleParamChange = (param: 'a' | 'b' | 'c' | 'd', value: number) => {
        if (param === 'b') {
            if (value < 0.1) value = 0.1;
            if (Math.abs(value - 1) < 0.05) value = value > 1 ? 1.1 : 0.9;
        }
        setParams(prev => ({ ...prev, [param]: value }));
    };

    const { data, verticalAsymptote } = useMemo(() => {
        const { a, b, c, d } = params;
        if (b <= 0 || b === 1) return { data: [], verticalAsymptote: null };

        const chartData = [];
        const xMax = 10;
        const vAsymptote = c;
        
        const func = (x: number) => a * (Math.log(x - c) / Math.log(b)) + d;

        // Start plotting just after the asymptote
        for (let x = vAsymptote + 0.01; x <= xMax; x += 0.1) {
            const y_val = func(x);
            if (isFinite(y_val)) {
                chartData.push({ x: parseFloat(x.toFixed(2)), y: y_val });
            }
        }
        
        return { data: chartData, verticalAsymptote: vAsymptote };
    }, [params]);
    
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Bảng điều khiển</h3>
                <p className="text-gray-600 mb-6 font-mono text-center text-lg p-2 bg-gray-50 rounded-md border">y = a · log<sub>b</sub>(x - c) + d</p>
                <ParamSlider label="a" value={params.a} onChange={v => handleParamChange('a', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="b (Cơ số)" value={params.b} onChange={v => handleParamChange('b', v)} min={0.2} max={10} step={0.1} />
                <ParamSlider label="c (Dịch ngang)" value={params.c} onChange={v => handleParamChange('c', v)} min={-5} max={5} step={0.1} />
                <ParamSlider label="d (Dịch dọc)" value={params.d} onChange={v => handleParamChange('d', v)} min={-5} max={5} step={0.1} />
                <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
                    <h4 className="font-semibold text-gray-700 mb-2">Quan sát:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Khi cơ số `b &gt; 1`, đồ thị đồng biến. Khi `0 &lt; b &lt; 1`, đồ thị nghịch biến.</li>
                        <li>Đường tiệm cận đứng (nét đứt màu đỏ) luôn là `x = c`.</li>
                        <li>Đồ thị luôn đi qua điểm `(c+1, d)`. Tại sao?</li>
                        <li>Hệ số `a` ảnh hưởng đến độ dốc và chiều của đồ thị như thế nào?</li>
                    </ul>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <ResponsiveContainer width="100%" height={500}>
                    <LineChart data={data} margin={{ top: 15, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]}/>
                        <YAxis type="number" domain={[-10, 10]} allowDataOverflow={true} />
                        <Tooltip formatter={(value: number) => value.toFixed(2)} />
                        <Legend wrapperStyle={{ top: -5 }} />
                        <ReferenceLine y={0} stroke="#a1a1aa" strokeWidth={1} />
                        <ReferenceLine x={0} stroke="#a1a1aa" strokeWidth={1} />
                        {verticalAsymptote !== null && <ReferenceLine x={verticalAsymptote} stroke="red" strokeDasharray="5 5" label={{ value: `x=${verticalAsymptote.toFixed(1)}`, position: 'insideTopLeft', fill: 'red' }} />}
                        <Line type="monotone" dataKey="y" stroke="#1d4ed8" strokeWidth={2.5} dot={false} name="f(x)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const SectionVirtualLab: React.FC = () => {
    type LabType = 'quadratic' | 'cubic' | 'biquadratic' | 'rational' | 'slant' | 'absolute' | 'squareroot' | 'trigonometric' | 'exponential' | 'logarithmic';
    const [activeLab, setActiveLab] = useState<LabType>('quadratic');

    const TabButton: React.FC<{lab: LabType, children: React.ReactNode}> = ({ lab, children }) => (
        <button
            onClick={() => setActiveLab(lab)}
            className={`px-3 py-2 md:px-4 text-sm font-medium rounded-md transition-colors ${
                activeLab === lab
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
        >
            {children}
        </button>
    );

    return (
        <div>
            <SectionHeader title="Mô phỏng" subtitle="Thay đổi các hệ số để xem đồ thị và các thuộc tính của nó biến đổi như thế nào." />
            
            <div className="bg-white p-4 md:p-6 rounded-xl shadow-lg border border-gray-200 mb-8">
                <div className="flex justify-center flex-wrap gap-3 md:gap-4">
                    <TabButton lab="quadratic">Hàm bậc hai</TabButton>
                    <TabButton lab="cubic">Hàm số bậc ba</TabButton>
                    <TabButton lab="biquadratic">Hàm trùng phương</TabButton>
                    <TabButton lab="rational">Hàm phân thức bậc 1</TabButton>
                    <TabButton lab="slant">Hàm phân thức bậc 2/1</TabButton>
                    <TabButton lab="absolute">Hàm giá trị tuyệt đối</TabButton>
                    <TabButton lab="squareroot">Hàm chứa căn</TabButton>
                    <TabButton lab="trigonometric">Hàm lượng giác</TabButton>
                    <TabButton lab="exponential">Hàm số mũ</TabButton>
                    <TabButton lab="logarithmic">Hàm Logarit</TabButton>
                </div>
            </div>

            {activeLab === 'quadratic' && <QuadraticLab />}
            {activeLab === 'cubic' && <CubicLab />}
            {activeLab === 'biquadratic' && <BiquadraticLab />}
            {activeLab === 'rational' && <RationalLab />}
            {activeLab === 'slant' && <SlantAsymptoteLab />}
            {activeLab === 'absolute' && <AbsoluteValueLab />}
            {activeLab === 'squareroot' && <SquareRootLab />}
            {activeLab === 'trigonometric' && <TrigonometricLab />}
            {activeLab === 'exponential' && <ExponentialLab />}
            {activeLab === 'logarithmic' && <LogarithmicLab />}
        </div>
    );
};

export default SectionVirtualLab;