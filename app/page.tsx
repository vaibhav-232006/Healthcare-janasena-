"use client";

import { useState } from "react";

export default function Home() {
  // Personal Info states
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [familyHistory, setFamilyHistory] = useState("");

  // Habits states
  const [favc, setFavc] = useState(""); // Frequent high-calorie food
  const [fcvc, setFcvc] = useState(""); // Vegetable consumption frequency
  const [ncp, setNcp] = useState(""); // Number of main meals
  const [caec, setCaec] = useState(""); // Snacking between meals
  const [ch2o, setCh2o] = useState(""); // Daily water intake
  const [calc, setCalc] = useState(""); // Alcohol consumption
  const [scc, setScc] = useState(""); // Calorie monitoring
  const [faf, setFaf] = useState(""); // Physical activity frequency
  const [tue, setTue] = useState(""); // Screen/tech time
  const [mtrans, setMtrans] = useState(""); // Main transport method

  // Eating timings
  const [breakfastTime, setBreakfastTime] = useState("");
  const [lunchTime, setLunchTime] = useState("");
  const [dinnerTime, setDinnerTime] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = {
      gender,
      age: parseFloat(age),
      weight: parseFloat(weight),
      height: parseFloat(height),
      familyHistory,
      favc,
      fcvc: parseFloat(fcvc),
      ncp: parseFloat(ncp),
      caec,
      ch2o: parseFloat(ch2o),
      calc,
      scc,
      faf: parseFloat(faf),
      tue: parseFloat(tue),
      mtrans,
      breakfastTime,
      lunchTime,
      dinnerTime
    };

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("Prediction result:", result);
      // In a real app, you would display the result to the user
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Obesity Risk Assessment</h1>
      
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information Section */}
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter your age"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter weight"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Enter height in cm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Family History of Overweight
                </label>
                <select
                  value={familyHistory}
                  onChange={(e) => setFamilyHistory(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Option</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Habits Section */}
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-xl font-semibold mb-4">Habits & Lifestyle</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Frequent Consumption of High Caloric Food (FAVC)
                </label>
                <select
                  value={favc}
                  onChange={(e) => setFavc(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Option</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Frequency of Vegetable Consumption (FCVC)
                </label>
                <select
                  value={fcvc}
                  onChange={(e) => setFcvc(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Frequency</option>
                  <option value="1">Never</option>
                  <option value="2">Sometimes</option>
                  <option value="3">Always</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Main Meals (NCP)
                </label>
                <input
                  type="number"
                  value={ncp}
                  onChange={(e) => setNcp(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Number of meals per day"
                  min="1"
                  max="10"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Snacking Between Meals (CAEC)
                </label>
                <select
                  value={caec}
                  onChange={(e) => setCaec(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Frequency</option>
                  <option value="no">No</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="frequently">Frequently</option>
                  <option value="always">Always</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Daily Water Intake (CH2O) (liters)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={ch2o}
                  onChange={(e) => setCh2o(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Liters per day"
                  min="0"
                  max="5"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Alcohol Consumption (CALC)
                </label>
                <select
                  value={calc}
                  onChange={(e) => setCalc(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Frequency</option>
                  <option value="no">No</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="frequently">Frequently</option>
                  <option value="always">Always</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Calorie Monitoring (SCC)
                </label>
                <select
                  value={scc}
                  onChange={(e) => setScc(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Option</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Physical Activity Frequency (FAF) (days/week)
                </label>
                <input
                  type="number"
                  value={faf}
                  onChange={(e) => setFaf(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Days per week"
                  min="0"
                  max="7"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Screen/Technology Time (TUE) (hours/day)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={tue}
                  onChange={(e) => setTue(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Hours per day"
                  min="0"
                  max="24"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Main Transport Method (MTRANS)
                </label>
                <select
                  value={mtrans}
                  onChange={(e) => setMtrans(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Select Method</option>
                  <option value="automobile">Automobile</option>
                  <option value="motorbike">Motorbike</option>
                  <option value="bike">Bike</option>
                  <option value="public_transportation">Public Transportation</option>
                  <option value="walking">Walking</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Eating Timings Section */}
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-xl font-semibold mb-4">Eating Timings (Optional)</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Usual Breakfast Time
                </label>
                <input
                  type="time"
                  value={breakfastTime}
                  onChange={(e) => setBreakfastTime(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Usual Lunch Time
                </label>
                <input
                  type="time"
                  value={lunchTime}
                  onChange={(e) => setLunchTime(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Usual Dinner Time
                </label>
                <input
                  type="time"
                  value={dinnerTime}
                  onChange={(e) => setDinnerTime(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>
          
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Get Obesity Risk Assessment
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
