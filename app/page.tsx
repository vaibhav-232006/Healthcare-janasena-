'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Home() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        const prediction = await response.json();
        setResult(prediction);
      } else {
        console.error('Prediction failed');
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Obesity level mapping for the spectrum bar
  const obesityLevels = [
    'Insufficient_Weight',
    'Normal_Weight',
    'Overweight_Level_I',
    'Overweight_Level_II',
    'Obesity_Type_I',
    'Obesity_Type_II',
    'Obesity_Type_III'
  ];

  // Get position percentage for the marker
  const getMarkerPosition = (level) => {
    const index = obesityLevels.indexOf(level);
    return index !== -1 ? (index / (obesityLevels.length - 1)) * 100 : 0;
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: 'var(--ink-teal)' }}>Obesity Prediction Tool</h1>
      
      {!result ? (
        <form onSubmit={handleSubmit(onSubmit)} style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '10px', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
        }}>
          <h2 style={{ color: 'var(--ink-teal)' }}>Personal Information</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Gender</label>
            <select 
              {...register('Gender', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            {errors.Gender && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Age</label>
            <input 
              type="number" 
              {...register('Age', { required: true, min: 1, max: 120 })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            />
            {errors.Age && <span style={{ color: 'var(--soft-coral)' }}>Valid age required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Height (m)</label>
            <input 
              type="number" 
              step="0.01" 
              {...register('Height', { required: true, min: 0.5, max: 3 })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            />
            {errors.Height && <span style={{ color: 'var(--soft-coral)' }}>Valid height required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Weight (kg)</label>
            <input 
              type="number" 
              step="0.1" 
              {...register('Weight', { required: true, min: 1, max: 300 })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            />
            {errors.Weight && <span style={{ color: 'var(--soft-coral)' }}>Valid weight required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Family History of Overweight</label>
            <select 
              {...register('family_history_with_overweight', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.family_history_with_overweight && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <h2 style={{ color: 'var(--ink-teal)', marginTop: '30px' }}>Eating Habits</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Frequent consumption of high caloric food (FAVC)</label>
            <select 
              {...register('FAVC', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.FAVC && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Frequency of consumption of vegetables (FCVC)</label>
            <select 
              {...register('FCVC', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="1">Never</option>
              <option value="2">Sometimes</option>
              <option value="3">Always</option>
            </select>
            {errors.FCVC && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Number of main meals (NCP)</label>
            <select 
              {...register('NCP', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">More than 3</option>
            </select>
            {errors.NCP && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Food between meals (CAEC)</label>
            <select 
              {...register('CAEC', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="no">No</option>
              <option value="Sometimes">Sometimes</option>
              <option value="Frequently">Frequently</option>
              <option value="Always">Always</option>
            </select>
            {errors.CAEC && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Daily water intake (CH2O)</label>
            <select 
              {...register('CH2O', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="1">Less than 1L</option>
              <option value="2">1-2L</option>
              <option value="3">More than 2L</option>
            </select>
            {errors.CH2O && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Consumption of alcohol (CALC)</label>
            <select 
              {...register('CALC', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="no">No</option>
              <option value="Sometimes">Sometimes</option>
              <option value="Frequently">Frequently</option>
              <option value="Always">Always</option>
            </select>
            {errors.CALC && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Monitoring of calorie consumption (SCC)</label>
            <select 
              {...register('SCC', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.SCC && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <h2 style={{ color: 'var(--ink-teal)', marginTop: '30px' }}>Physical Condition</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Physical activity frequency (FAF)</label>
            <select 
              {...register('FAF', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="1">Never</option>
              <option value="2">1-2 days/week</option>
              <option value="3">2-4 days/week</option>
              <option value="4">More than 4 days/week</option>
            </select>
            {errors.FAF && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Time using technology devices (TUE)</label>
            <select 
              {...register('TUE', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="1">0-2 hours</option>
              <option value="2">3-5 hours</option>
              <option value="3">More than 5 hours</option>
            </select>
            {errors.TUE && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Transportation used (MTRANS)</label>
            <select 
              {...register('MTRANS', { required: true })} 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '5px', 
                border: '1px solid #ddd' 
              }}
            >
              <option value="">Select</option>
              <option value="Automobile">Automobile</option>
              <option value="Motorbike">Motorbike</option>
              <option value="Bike">Bike</option>
              <option value="Public_Transportation">Public Transportation</option>
              <option value="Walking">Walking</option>
            </select>
            {errors.MTRANS && <span style={{ color: 'var(--soft-coral)' }}>This field is required</span>}
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              backgroundColor: 'var(--warm-gold)', 
              color: 'white', 
              border: 'none', 
              padding: '12px 24px', 
              borderRadius: '5px', 
              fontSize: '16px', 
              cursor: loading ? 'not-allowed' : 'pointer',
              width: '100%',
              fontWeight: 'bold'
            }}
          >
            {loading ? 'Processing...' : 'Predict Obesity Level'}
          </button>
        </form>
      ) : (
        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '10px', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h2 style={{ color: 'var(--ink-teal)' }}>Your Obesity Prediction Result</h2>
          
          <div style={{ margin: '30px 0' }}>
            <h3 style={{ 
              color: 'var(--ink-teal)', 
              fontFamily: 'Bricolage Grotesque, sans-serif',
              marginBottom: '10px'
            }}>
              Predicted Level: {result.prediction}
            </h3>
            
            <div className="obesity-spectrum-bar">
              <div 
                className="obesity-marker" 
                style={{ left: `${getMarkerPosition(result.prediction)}%` }}
              >
                <div className="obesity-category-label">
                  {result.prediction.replace(/_/g, ' ')}
                </div>
              </div>
            </div>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontSize: '10px', 
              color: 'var(--ink-teal)',
              marginTop: '5px'
            }}>
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
          
          <div className="obesity-disclaimer">
            This prediction is based on your provided information and is for informational purposes only. 
            It is not a medical diagnosis. Please consult with a healthcare professional for personalized advice.
          </div>
          
          <button 
            onClick={() => setResult(null)}
            style={{ 
              backgroundColor: 'var(--sage)', 
              color: 'white', 
              border: 'none', 
              padding: '12px 24px', 
              borderRadius: '5px', 
              fontSize: '16px', 
              cursor: 'pointer',
              marginTop: '30px',
              fontWeight: 'bold'
            }}
          >
            Make Another Prediction
          </button>
        </div>
      )}
    </div>
  );
}
