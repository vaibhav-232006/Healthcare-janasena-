'use client'

import { useState } from 'react';

export default function Home() {
  // Personal Info states
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [familyHistory, setFamilyHistory] = useState("");

  // Habits states
  const [favc, setFavc] = useState(""); // Frequent high-calorie food
  const [fcvc, setFcvc] = useState(""); // Frequency of vegetable consumption
  const [ncp, setNcp] = useState(""); // Number of main meals
  const [caec, setCaec] = useState(""); // Snacking between meals
  const [ch2o, setCh2o] = useState(""); // Daily water intake
  const [calc, setCalc] = useState(""); // Alcohol consumption
  const [scc, setScc] = useState(""); // Calorie monitoring
  const [faf, setFaf] = useState(""); // Physical activity frequency
  const [tue, setTue] = useState(""); // Screen/tech time
  const [mtrans, setMtrans] = useState(""); // Main transport method

  // Response state
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Prepare the data object to match the backend model
    const formData = {
      gender,
      age: parseInt(age),
      weight: parseFloat(weight),
      height: parseFloat(height),
      familyHistory,
      favc,
      fcvc: parseInt(fcvc),
      ncp: parseInt(ncp),
      caec,
      ch2o: parseInt(ch2o),
      calc,
      scc,
      faf: parseInt(faf),
      tue: parseInt(tue),
      mtrans
    };

    try {
      const res = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setResponse(data);
    } catch (error) {
      console.error('Error:', error);
      setResponse({ error: 'Failed to get prediction' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-8">Obesity Prediction Questionnaire</h1>
        
        {/* Disclaimer at the top of the form */}
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-700">
            <strong>Disclaimer:</strong> This tool provides informational and educational purposes only. 
            The results are not a medical diagnosis. For serious health concerns, please consult with a 
            healthcare professional.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information Section */}
          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Gender</label>
                <select 
                  value={gender} 
                  onChange={(e) => setGender(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Age</label>
                <input 
                  type="number" 
                  value={age} 
                  onChange={(e) => setAge(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={weight} 
                  onChange={(e) => setWeight(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Height (cm)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={height} 
                  onChange={(e) => setHeight(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Family History of Overweight</label>
                <select 
                  value={familyHistory} 
                  onChange={(e) => setFamilyHistory(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Habits Section */}
          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4">Habits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Frequent High-Calorie Food Consumption</label>
                <select 
                  value={favc} 
                  onChange={(e) => setFavc(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Frequency of Vegetable Consumption</label>
                <select 
                  value={fcvc} 
                  onChange={(e) => setFcvc(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Never</option>
                  <option value="2">Sometimes</option>
                  <option value="3">Always</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Number of Main Meals</label>
                <select 
                  value={ncp} 
                  onChange={(e) => setNcp(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">More than 3</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Snacking Between Meals</label>
                <select 
                  value={caec} 
                  onChange={(e) => setCaec(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="no">No</option>
                  <option value="Sometimes">Sometimes</option>
                  <option value="Frequently">Frequently</option>
                  <option value="Always">Always</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Daily Water Intake (liters)</label>
                <select 
                  value={ch2o} 
                  onChange={(e) => setCh2o(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Less than 1L</option>
                  <option value="2">1-2L</option>
                  <option value="3">More than 2L</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Alcohol Consumption</label>
                <select 
                  value={calc} 
                  onChange={(e) => setCalc(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="no">No</option>
                  <option value="Sometimes">Sometimes</option>
                  <option value="Frequently">Frequently</option>
                  <option value="Always">Always</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Calorie Monitoring</label>
                <select 
                  value={scc} 
                  onChange={(e) => setScc(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Physical Activity Frequency (days per week)</label>
                <select 
                  value={faf} 
                  onChange={(e) => setFaf(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="0">0 days</option>
                  <option value="1">1-2 days</option>
                  <option value="2">2-4 days</option>
                  <option value="3">More than 4 days</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Screen/Technology Time (hours per day)</label>
                <select 
                  value={tue} 
                  onChange={(e) => setTue(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="0">0-2 hours</option>
                  <option value="1">3-5 hours</option>
                  <option value="2">More than 5 hours</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Main Transportation Method</label>
                <select 
                  value={mtrans} 
                  onChange={(e) => setMtrans(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select</option>
                  <option value="Automobile">Automobile</option>
                  <option value="Motorbike">Motorbike</option>
                  <option value="Bike">Bike</option>
                  <option value="Public_Transportation">Public Transportation</option>
                  <option value="Walking">Walking</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <button 
              type="submit" 
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Predict Obesity Level'}
            </button>
          </div>
        </form>
        
        {response && (
          <div className="mt-8 p-4 bg-gray-50 rounded-md">
            <h3 className="text-lg font-semibold mb-2">Prediction Result:</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-700">Obesity Level:</h4>
                <p className="text-lg font-semibold text-blue-600">{response.obesity_level}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700">Diet Recommendation:</h4>
                <p className="text-gray-800">{response.diet_recommendation}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700">Recommended Exercises:</h4>
                <ul className="mt-2 space-y-2">
                  {response.exercises.map((exercise: any, index: number) => (
                    <li key={index} className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <a 
                        href={exercise.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline"
                      >
                        {exercise.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-700">
                  <strong>Disclaimer:</strong> These results are for informational purposes only and should not be considered medical advice. 
                  Please consult with a healthcare professional for proper diagnosis and treatment.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
