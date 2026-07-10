import React from 'react';

export default function Home() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic will be added later
    console.log('Form submitted');
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Obesity Risk Assessment</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                id="weight"
                name="weight"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter weight in kg"
              />
            </div>
            
            <div>
              <label htmlFor="height" className="block text-sm font-medium mb-2">
                Height (cm)
              </label>
              <input
                type="number"
                id="height"
                name="height"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter height in cm"
              />
            </div>
          </div>

          {/* Habits Section */}
          <div className="border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Habits & Lifestyle</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* FAVC - Frequent high-calorie food */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Do you frequently consume high-calorie foods?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="FAVC" value="yes" className="mr-2" />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="FAVC" value="no" className="mr-2" />
                    No
                  </label>
                </div>
              </div>

              {/* FCVC - Vegetable consumption frequency */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  How often do you eat vegetables?
                </label>
                <select name="FCVC" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option value="">Select frequency</option>
                  <option value="1">Never</option>
                  <option value="2">Sometimes</option>
                  <option value="3">Always</option>
                </select>
              </div>

              {/* NCP - Number of main meals */}
              <div>
                <label htmlFor="NCP" className="block text-sm font-medium mb-2">
                  Number of main meals per day
                </label>
                <input
                  type="number"
                  id="NCP"
                  name="NCP"
                  min="1"
                  max="10"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., 3"
                />
              </div>

              {/* CAEC - Snacking between meals */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  How often do you snack between meals?
                </label>
                <select name="CAEC" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option value="">Select frequency</option>
                  <option value="no">No</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="frequently">Frequently</option>
                  <option value="always">Always</option>
                </select>
              </div>

              {/* CH2O - Daily water intake */}
              <div>
                <label htmlFor="CH2O" className="block text-sm font-medium mb-2">
                  Daily water intake (liters)
                </label>
                <input
                  type="number"
                  id="CH2O"
                  name="CH2O"
                  step="0.1"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., 2.5"
                />
              </div>

              {/* CALC - Alcohol consumption */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Alcohol consumption frequency
                </label>
                <select name="CALC" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option value="">Select frequency</option>
                  <option value="no">No</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="frequently">Frequently</option>
                  <option value="always">Always</option>
                </select>
              </div>

              {/* SCC - Calorie monitoring */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Do you monitor your calorie intake?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="SCC" value="yes" className="mr-2" />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="SCC" value="no" className="mr-2" />
                    No
                  </label>
                </div>
              </div>

              {/* FAF - Physical activity frequency */}
              <div>
                <label htmlFor="FAF" className="block text-sm font-medium mb-2">
                  How many days per week do you do physical activity?
                </label>
                <input
                  type="number"
                  id="FAF"
                  name="FAF"
                  min="0"
                  max="7"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., 3"
                />
              </div>

              {/* TUE - Screen/tech time */}
              <div>
                <label htmlFor="TUE" className="block text-sm font-medium mb-2">
                  Hours per day using technology (TV, computer, phone)
                </label>
                <input
                  type="number"
                  id="TUE"
                  name="TUE"
                  step="0.5"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., 6"
                />
              </div>

              {/* MTRANS - Main transport method */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Main transportation method
                </label>
                <select name="MTRANS" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option value="">Select method</option>
                  <option value="automobile">Automobile</option>
                  <option value="motorbike">Motorbike</option>
                  <option value="bike">Bike</option>
                  <option value="public_transportation">Public Transportation</option>
                  <option value="walking">Walking</option>
                </select>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Gender
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="Gender" value="Male" className="mr-2" />
                    Male
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="Gender" value="Female" className="mr-2" />
                    Female
                  </label>
                </div>
              </div>

              {/* Age */}
              <div>
                <label htmlFor="Age" className="block text-sm font-medium mb-2">
                  Age
                </label>
                <input
                  type="number"
                  id="Age"
                  name="Age"
                  min="1"
                  max="120"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your age"
                />
              </div>

              {/* Family history */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Family history of being overweight?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="family_history" value="yes" className="mr-2" />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="family_history" value="no" className="mr-2" />
                    No
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Bonus: Eating timings (not used for ML model) */}
          <div className="border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Eating Schedule (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">
              This information is used only for diet/exercise recommendations, not for the obesity prediction model.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="breakfast_time" className="block text-sm font-medium mb-2">
                  Usual Breakfast Time
                </label>
                <input
                  type="time"
                  id="breakfast_time"
                  name="breakfast_time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              
              <div>
                <label htmlFor="lunch_time" className="block text-sm font-medium mb-2">
                  Usual Lunch Time
                </label>
                <input
                  type="time"
                  id="lunch_time"
                  name="lunch_time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              
              <div>
                <label htmlFor="dinner_time" className="block text-sm font-medium mb-2">
                  Usual Dinner Time
                </label>
                <input
                  type="time"
                  id="dinner_time"
                  name="dinner_time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Get Risk Assessment
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
