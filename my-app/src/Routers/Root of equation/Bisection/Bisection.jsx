import React, { useState } from 'react';
import { calculateBisection } from './BisectionAlgorithm';
import { generateGraphData } from '../../../MathFunctions/BuiltGraph';
import Plot from 'react-plotly.js';

const Bisection = () => {
  const [inputValue, setInputValue] = useState({
    fx: '',
    xr: '',
    xl: '',
    er: ''
  });
  const [result, setResult] = useState(null);
  const [graphData, setGraphData] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const { fx, xr, xl, er } = inputValue;

    if (!fx || !xr || !xl || !er) {
      setResult(null);
      setGraphData(null);
      return;
    }

    const result = calculateBisection(fx, parseFloat(xr), parseFloat(xl), parseFloat(er));
    setResult(result);

    const graph = generateGraphData(fx, parseFloat(xr), parseFloat(xl));
    setGraphData(graph);
  };

  return (
    <div className="flex flex-col  min-h-screen bg-gray-100">
      <h1 className="flex justify-center text-black text-5xl text-bold mt-12 underline">
        Bisection
      </h1>
      <div className='flex flex-col items-center justify-center min-h-[70vh]'>
        <div className="w-full max-w-3xl">
          {result && (
            result.error ? (
              <div className="mb-6 text-xl text-black font-semibold text-center">
                Error: {result.error}
              </div>
            ) : (
              <div className="mb-6 text-xl text-black font-semibold text-center">
                X ≈ {result.root}
              </div>
            )
          )}


          <form onSubmit={handleSubmit} 
            className="flex flex-col items-center space-y-4 w-full max-w-3xl lg:space-y-4 lg:space-x-4">
            <div className='flex space-x-4 w-full'>
              <input
                type="text"
                name='fx'
                placeholder="f(x)"
                value={inputValue.fx}
                onChange={handleInputChange}
                className="w-1/2 border border-gray-400 rounded-lg px-4 py-2  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name='er'
                placeholder="er"
                value={inputValue.er}
                onChange={handleInputChange}
                className="w-1/2 border border-gray-400 rounded-lg px-4 py-2  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className='flex space-x-4 w-full'>
              <input
                type="text"
                name='xl'
                placeholder="xl"
                value={inputValue.xl}
                onChange={handleInputChange}
                className="border border-gray-400 rounded-lg px-4 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name='xr'
                placeholder="xr"
                value={inputValue.xr}
                onChange={handleInputChange}
                className="border border-gray-400 rounded-lg px-4 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"> 
                Calculate
              </button>
              <button type="button"
                onClick={() => { setInputValue({ fx: '', xr: '', xl: '' , er: ''}); setResult(null); setGraphData(null); }}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>

      {!result?.error &&graphData && (
           <div className="mb-20 max-w-full mx-auto px-4"style={{ height: '60vh', minHeight: '400px' }}>
            <Plot
              data={[
                {
                  x: graphData.x,
                  y: graphData.y,
                  type: 'scatter',
                  mode: 'lines',
                  marker: { color: 'blue' },
                }
              ]}
              layout={{
                autosize: true,
                xaxis: { title: { text: 'x', font: { color: 'black' } } },
                yaxis: { title: { text: 'f(x)', font: { color: 'black' } } },
                margin: { t: 20, b: 40, l: 50, r: 20 },
              }}
              useResizeHandler={true}
              style={{ width: '100%', height: '100%'}}
            />
          </div>
          )}
    </div>
  );
}

export default Bisection;
