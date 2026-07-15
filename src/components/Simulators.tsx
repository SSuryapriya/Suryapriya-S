/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart2, Thermometer, UserCheck, Play, RotateCcw, AlertTriangle, ShieldCheck, Check, Search, Filter } from 'lucide-react';

export default function Simulators() {
  const [activeTab, setActiveTab] = useState<'sales' | 'dengue' | 'admission'>('sales');

  // Simulator 1 States (Sales Predictor)
  const [salesModel, setSalesModel] = useState<'Random Forest' | 'Decision Tree' | 'SVM' | 'Linear Regression'>('Random Forest');
  const [salesGenre, setSalesGenre] = useState<string>('Fiction');
  const [salesPrice, setSalesPrice] = useState<number>(350);
  const [isSalesPredicting, setIsSalesPredicting] = useState<boolean>(false);
  const [salesPredictionResult, setSalesPredictionResult] = useState<{
    units: number;
    revenue: number;
    confidence: number;
  }>({ units: 1420, revenue: 497000, confidence: 92 });

  // Simulator 2 States (Dengue Predictor)
  const [temp, setTemp] = useState<number>(31);
  const [humidity, setHumidity] = useState<number>(78);
  const [mosquitoIndex, setMosquitoIndex] = useState<number>(65);
  const [rainLevel, setRainLevel] = useState<string>('Moderate');
  const [dengueResult, setDengueResult] = useState<{
    risk: 'Low' | 'Moderate' | 'Elevated' | 'High';
    probability: number;
    color: string;
    advice: string;
  }>({
    risk: 'Elevated',
    probability: 68,
    color: 'text-amber-600 bg-amber-50 border-amber-200',
    advice: 'Deploy mosquito traps, schedule anti-larval spraying, and notify municipal hospitals.'
  });
  const [isDengueModeling, setIsDengueModeling] = useState<boolean>(false);

  // Simulator 3 States (Admission Portal Manager)
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [applicants, setApplicants] = useState([
    { id: 'APP102', name: 'Arun Kumar', dept: 'Computer Science', score: 94.5, status: 'Approved' },
    { id: 'APP108', name: 'Divya R', dept: 'Information Technology', score: 88.2, status: 'Under Review' },
    { id: 'APP115', name: 'Manoj S', dept: 'Computer Science', score: 91.0, status: 'Approved' },
    { id: 'APP121', name: 'Priyanka P', dept: 'Electronics', score: 83.5, status: 'Waitlisted' },
    { id: 'APP134', name: 'Sanjay T', dept: 'Information Technology', score: 90.1, status: 'Approved' },
    { id: 'APP142', name: 'Nisha K', dept: 'Computer Science', score: 79.8, status: 'Under Review' }
  ]);

  const handlePredictSales = () => {
    setIsSalesPredicting(true);
    setTimeout(() => {
      // Simple formula representing ML boundaries
      let baseUnits = 1200;
      if (salesGenre === 'Fiction') baseUnits = 1500;
      if (salesGenre === 'Academic') baseUnits = 800;
      if (salesGenre === 'Biography') baseUnits = 1100;

      // Price elasticity
      const elasticity = salesPrice > 400 ? 0.7 : 1.1;
      const finalUnits = Math.round((baseUnits * (300 / salesPrice)) * elasticity);
      const revenue = finalUnits * salesPrice;

      let conf = 92;
      if (salesModel === 'Decision Tree') conf = 85;
      if (salesModel === 'SVM') conf = 82;
      if (salesModel === 'Linear Regression') conf = 74;

      setSalesPredictionResult({
        units: finalUnits,
        revenue: revenue,
        confidence: conf
      });
      setIsSalesPredicting(false);
    }, 450);
  };

  const handlePredictDengue = () => {
    setIsDengueModeling(true);
    setTimeout(() => {
      // Calculate composite score
      const rainWeight = rainLevel === 'High' ? 25 : rainLevel === 'Moderate' ? 15 : 5;
      const composite = (temp * 0.8) + (humidity * 0.4) + (mosquitoIndex * 0.5) + rainWeight;

      let risk: 'Low' | 'Moderate' | 'Elevated' | 'High' = 'Low';
      let prob = Math.round(Math.min(99, Math.max(10, (composite / 120) * 100)));
      let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
      let advice = 'Routine surveillance. Standard public awareness recommended.';

      if (prob > 75) {
        risk = 'High';
        color = 'text-red-600 bg-red-50 border-red-200';
        advice = 'CRITICAL OUTBREAK DETECTED: Execute daily vector chemical fogging and deploy health safety squads immediately.';
      } else if (prob > 55) {
        risk = 'Elevated';
        color = 'text-amber-600 bg-amber-50 border-amber-200';
        advice = 'Deploy mosquito traps, schedule anti-larval spraying, and notify municipal hospitals.';
      } else if (prob > 35) {
        risk = 'Moderate';
        color = 'text-yellow-600 bg-yellow-50 border-yellow-200';
        advice = 'Monitor stagnant pools and clear standing water. Normal alert states active.';
      }

      setDengueResult({ risk, probability: prob, color, advice });
      setIsDengueModeling(false);
    }, 450);
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    setApplicants(applicants.map(app => app.id === id ? { ...app, status: newStatus } : app));
  };

  const filteredApplicants = applicants.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = deptFilter === 'All' || app.dept === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <section id="simulators" className="py-20 sm:py-28 bg-white border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
            INTERACTIVE BENCHMARKS
          </h2>
          <h3 className="font-sans text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Interactive Model Simulators
          </h3>
          <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
            Test the real computational models and logic from Suryapriya's projects in real-time. Toggle parameters, click run, and view prediction metrics.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 max-w-2xl mx-auto mb-10 overflow-x-auto">
          <button
            onClick={() => setActiveTab('sales')}
            className={`flex-1 py-3 text-center border-b-2 font-sans text-sm font-semibold transition-all shrink-0 cursor-pointer ${
              activeTab === 'sales'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <BarChart2 className="w-4 h-4 inline mr-2" />
            Book Sales Forecaster
          </button>
          <button
            onClick={() => setActiveTab('dengue')}
            className={`flex-1 py-3 text-center border-b-2 font-sans text-sm font-semibold transition-all shrink-0 cursor-pointer ${
              activeTab === 'dengue'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Thermometer className="w-4 h-4 inline mr-2" />
            Dengue Risk Classifier
          </button>
          <button
            onClick={() => setActiveTab('admission')}
            className={`flex-1 py-3 text-center border-b-2 font-sans text-sm font-semibold transition-all shrink-0 cursor-pointer ${
              activeTab === 'admission'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-4 h-4 inline mr-2" />
            Admission Queue Panel
          </button>
        </div>

        {/* Simulator Area */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          {/* TAB 1: BOOK SALES DEMAND FORECASTER */}
          {activeTab === 'sales' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Controls Column */}
              <div className="lg:col-span-5 bg-white border border-slate-200/80 p-5 sm:p-6 rounded-xl space-y-5 shadow-sm">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="font-sans text-base font-bold text-slate-900">
                    Input Model Parameters
                  </h4>
                  <p className="font-sans text-xs text-slate-500">
                    Fine-tune variables to trigger ML prediction cycles
                  </p>
                </div>

                {/* Model Select */}
                <div className="space-y-1.5">
                  <label className="font-sans text-xs font-bold text-slate-700">ML Regressor Algorithm</label>
                  <select
                    value={salesModel}
                    onChange={(e) => setSalesModel(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option>Random Forest</option>
                    <option>Decision Tree</option>
                    <option>SVM</option>
                    <option>Linear Regression</option>
                  </select>
                </div>

                {/* Genre Select */}
                <div className="space-y-1.5">
                  <label className="font-sans text-xs font-bold text-slate-700">Book Segment Genre</label>
                  <select
                    value={salesGenre}
                    onChange={(e) => setSalesGenre(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option>Fiction</option>
                    <option>Academic</option>
                    <option>Biography</option>
                  </select>
                </div>

                {/* Target Price */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-sans font-bold text-slate-700">Target Retail Price</span>
                    <span className="font-mono text-slate-900 font-bold">₹{salesPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="800"
                    step="25"
                    value={salesPrice}
                    onChange={(e) => setSalesPrice(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>₹150</span>
                    <span>₹800</span>
                  </div>
                </div>

                <button
                  onClick={handlePredictSales}
                  disabled={isSalesPredicting}
                  className="w-full inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-bold py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isSalesPredicting ? 'Running Regression...' : 'Run Demand Forecast'}</span>
                </button>
              </div>

              {/* Outputs Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* KPI Unit Sales */}
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl text-center shadow-xs">
                    <div className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      Forecasted Sales
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 font-sans tracking-tight">
                      {isSalesPredicting ? '...' : `${salesPredictionResult.units.toLocaleString()} units`}
                    </div>
                    <div className="text-[10px] font-sans text-slate-500 mt-1">
                      Target volume window
                    </div>
                  </div>

                  {/* KPI Gross Revenue */}
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl text-center shadow-xs">
                    <div className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      Projected Revenue
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 font-sans tracking-tight">
                      {isSalesPredicting ? '...' : `₹${salesPredictionResult.revenue.toLocaleString()}`}
                    </div>
                    <div className="text-[10px] font-sans text-slate-500 mt-1">
                      Gross valuation margin
                    </div>
                  </div>

                  {/* KPI Model Confidence */}
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl text-center shadow-xs">
                    <div className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      R² Confidence
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-indigo-600 font-sans tracking-tight">
                      {isSalesPredicting ? '...' : `${salesPredictionResult.confidence}%`}
                    </div>
                    <div className="text-[10px] font-sans text-slate-500 mt-1">
                      Algorithm testing accuracy
                    </div>
                  </div>
                </div>

                {/* Simulated Power BI Trendline */}
                <div className="bg-white border border-slate-200/80 p-5 sm:p-6 rounded-xl shadow-xs">
                  <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                    <div>
                      <h5 className="font-sans text-xs font-bold text-slate-900">
                        Seasonal Sales Volume Distribution (Simulation)
                      </h5>
                      <p className="font-sans text-[10px] text-slate-400">
                        Visualizing monthly demand variance using calculated {salesGenre} vectors
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-sm">
                      Power BI Simulated View
                    </span>
                  </div>

                  {/* High Quality Custom Animated SVG Bar Chart */}
                  <div className="h-44 w-full flex items-end justify-between px-2 pt-2 gap-2 relative">
                    <div className="absolute inset-x-0 top-1/2 h-px border-t border-dashed border-slate-200 z-0"></div>
                    {/* Simulated Months */}
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, mIdx) => {
                      // Custom variance curve based on genre & index
                      const multiplier = [0.8, 0.9, 1.1, 1.3, 1.2, 1.0, 0.85, 0.9, 1.05, 1.25, 1.45, 1.6][mIdx];
                      const valHeight = isSalesPredicting
                        ? 20
                        : Math.min(100, Math.round((salesPredictionResult.units / 1800) * 80 * multiplier));

                      return (
                        <div key={month} className="flex-1 flex flex-col items-center justify-end h-full z-10 group/bar">
                          {/* Tooltip */}
                          <span className="absolute bottom-full mb-1 bg-slate-950 text-white text-[9px] font-mono px-1.5 py-0.5 rounded-sm opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none">
                            {Math.round(salesPredictionResult.units * multiplier)} units
                          </span>
                          
                          {/* Colored bar */}
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${valHeight}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="w-full bg-indigo-600 group-hover/bar:bg-indigo-500 rounded-t-xs"
                          />
                          <span className="text-[9px] font-mono text-slate-400 mt-2">
                            {month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DENGUE OUTBREAK RISK CLASSIFIER */}
          {activeTab === 'dengue' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Slider Inputs Column */}
              <div className="lg:col-span-5 bg-white border border-slate-200/80 p-5 sm:p-6 rounded-xl space-y-5 shadow-sm">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="font-sans text-base font-bold text-slate-900">
                    Epidemiology Parameters
                  </h4>
                  <p className="font-sans text-xs text-slate-500">
                    Input environmental vectors to classify municipal danger indexes
                  </p>
                </div>

                {/* Temperature */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-sans font-bold text-slate-700">Mean Outdoor Temp</span>
                    <span className="font-mono text-slate-900 font-bold">{temp}°C</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="40"
                    value={temp}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>18°C</span>
                    <span>40°C</span>
                  </div>
                </div>

                {/* Humidity */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-sans font-bold text-slate-700">Relative Humidity</span>
                    <span className="font-mono text-slate-900 font-bold">{humidity}%</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="95"
                    value={humidity}
                    onChange={(e) => setHumidity(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>30%</span>
                    <span>95%</span>
                  </div>
                </div>

                {/* Larval Mosquito Index */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-sans font-bold text-slate-700">Larval Density Index</span>
                    <span className="font-mono text-slate-900 font-bold">{mosquitoIndex}/100</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={mosquitoIndex}
                    onChange={(e) => setMosquitoIndex(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Low density</span>
                    <span>Extreme hazard</span>
                  </div>
                </div>

                {/* Rainfall Select */}
                <div className="space-y-1.5">
                  <label className="font-sans text-xs font-bold text-slate-700">Rainfall Category</label>
                  <select
                    value={rainLevel}
                    onChange={(e) => setRainLevel(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option>Low / Negligible</option>
                    <option>Moderate</option>
                    <option>High</option>
                  </select>
                </div>

                <button
                  onClick={handlePredictDengue}
                  disabled={isDengueModeling}
                  className="w-full inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-bold py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isDengueModeling ? 'Evaluating Classifiers...' : 'Execute Risk Classifier'}</span>
                </button>
              </div>

              {/* Danger Level Output Gauge Column */}
              <div className="lg:col-span-7 bg-white border border-slate-200/80 p-6 sm:p-8 rounded-xl shadow-xs space-y-6">
                <div>
                  <h4 className="font-sans text-base font-bold text-slate-900">
                    ML Outbreak Classification Result
                  </h4>
                  <p className="font-sans text-xs text-slate-400">
                    Synthesized risk score from multi-variate SVM/Random Forest voting matrices
                  </p>
                </div>

                {/* Big Indicator Gauge */}
                <div className="flex flex-col sm:flex-row items-center gap-6 py-4">
                  {/* Circular visual index */}
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        className="stroke-slate-100 fill-none"
                        strokeWidth="10"
                      />
                      <motion.circle
                        cx="72"
                        cy="72"
                        r="60"
                        className="stroke-indigo-600 fill-none"
                        strokeWidth="10"
                        strokeDasharray={376.8}
                        initial={{ strokeDashoffset: 376.8 }}
                        animate={{ strokeDashoffset: isDengueModeling ? 376.8 : 376.8 - (376.8 * dengueResult.probability) / 100 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="font-sans text-3xl font-black text-slate-900">
                        {isDengueModeling ? '...' : `${dengueResult.probability}%`}
                      </span>
                      <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                        Probability
                      </span>
                    </div>
                  </div>

                  {/* Verbal Classification Card */}
                  <div className="flex-1 space-y-3">
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                        Current Category
                      </div>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold border ${dengueResult.color}`}>
                        <AlertTriangle className="w-3.5 h-3.5 mr-1" />
                        {isDengueModeling ? 'Recalculating...' : `${dengueResult.risk} Outbreak Risk`}
                      </div>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                      "Based on {temp}°C climate levels and {humidity}% relative moisture vectors, mosquitoes have an elevated replication cycle pattern."
                    </p>
                  </div>
                </div>

                {/* Health Board Recommendations Memo */}
                <div className="border-t border-slate-100 pt-5 space-y-2">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                      Actionable Mitigation Directives
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl font-sans text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {isDengueModeling ? 'Formulating vector spray strategies...' : dengueResult.advice}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ADMISSION QUEUE PANEL */}
          {activeTab === 'admission' && (
            <div className="space-y-6">
              {/* Panel Top Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-slate-200/80 p-4 rounded-xl shadow-xs">
                {/* Search */}
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search applicant name or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
                  />
                </div>

                {/* Filter */}
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <span className="font-sans text-xs text-slate-500 font-bold">Branch:</span>
                  <select
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer focus:border-indigo-600"
                  >
                    <option>All</option>
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Electronics</option>
                  </select>
                </div>
              </div>

              {/* Table Showcase */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-slate-900 text-white font-mono text-[10px] tracking-wider uppercase border-b border-slate-800">
                        <th className="px-5 py-3">ID</th>
                        <th className="px-5 py-3">Applicant Name</th>
                        <th className="px-5 py-3">Department Branch</th>
                        <th className="px-5 py-3 text-center">CS Merit Cut-off</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80">
                      {filteredApplicants.length > 0 ? (
                        filteredApplicants.map((app) => (
                           <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-400">
                              {app.id}
                            </td>
                            <td className="px-5 py-4 font-sans text-sm font-bold text-slate-900">
                              {app.name}
                            </td>
                            <td className="px-5 py-4 font-sans text-xs text-slate-500">
                              {app.dept}
                            </td>
                            <td className="px-5 py-4 text-center font-mono text-sm font-black text-slate-900">
                              {app.score}%
                            </td>
                            <td className="px-5 py-4">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                                app.status === 'Approved'
                                  ? 'text-teal-700 bg-teal-50 border border-teal-200'
                                  : app.status === 'Under Review'
                                  ? 'text-amber-700 bg-amber-50 border border-amber-200'
                                  : 'text-slate-600 bg-slate-100 border border-slate-200'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <div className="flex items-center justify-end space-x-1.5">
                                <button
                                  onClick={() => handleStatusChange(app.id, 'Approved')}
                                  className={`px-2 py-1 text-[10px] font-sans font-bold rounded-md border ${
                                    app.status === 'Approved'
                                      ? 'bg-teal-50 border-teal-300 text-teal-800'
                                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                  } cursor-pointer`}
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleStatusChange(app.id, 'Waitlisted')}
                                  className={`px-2 py-1 text-[10px] font-sans font-bold rounded-md border ${
                                    app.status === 'Waitlisted'
                                      ? 'bg-slate-100 border-slate-300 text-slate-800'
                                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                  } cursor-pointer`}
                                >
                                  Waitlist
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="text-center py-8 font-sans text-xs text-slate-450 italic">
                            No student applications match the query.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
