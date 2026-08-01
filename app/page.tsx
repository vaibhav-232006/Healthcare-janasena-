'use client';

import { useState, useEffect } from 'react';
import { useForm, type FieldValues } from 'react-hook-form';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

interface Exercise {
  name: string;
  link: string;
}

interface PredictionResult {
  prediction: string;
  diet_recommendation: string;
  exercises: Exercise[];
  patient_concern: string;
}

export default function Home() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // New state for patient concern section — lazy-init from localStorage
  const [patientConcern, setPatientConcern] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('patient_concern') ?? '';
    }
    return '';
  });
  const [suggestedPrompt, setSuggestedPrompt] = useState<string>('');

  // Autosave patient concern to localStorage
  useEffect(() => {
    localStorage.setItem('patient_concern', patientConcern);
  }, [patientConcern]);

  const onSubmit = async (data: FieldValues) => {
    setLoading(true);
    setError('');
    setResult(null);

    // Convert numeric fields to proper types
    const parsedData = {
      gender: data.Gender,
      age: parseFloat(data.Age),
      height: parseFloat(data.Height) / 100, // convert cm to m
      weight: parseFloat(data.Weight),
      familyHistory: data.family_history_with_overweight,
      favc: data.FAVC,
      fcvc: parseFloat(data.FCVC),
      ncp: parseFloat(data.NCP),
      caec: data.CAEC,
      ch2o: parseFloat(data.CH2O),
      calc: data.CALC,
      scc: data.SCC,
      faf: parseFloat(data.FAF),
      tue: parseFloat(data.TUE),
      mtrans: data.MTRANS,
      // Include patient concern
      patient_concern: patientConcern,
    };

    console.log('[Frontend] Submitting form data:', parsedData);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsedData),
      });

      console.log('[Frontend] Response status:', response.status);

      if (!response.ok) {
        // Try to extract the backend error message
        let backendMessage = 'Failed to get prediction';
        try {
          const errorData = await response.json();
          console.error('[Frontend] Backend error response:', errorData);
          if (typeof errorData?.detail === 'string') {
            backendMessage = errorData.detail;
          } else if (Array.isArray(errorData?.detail)) {
            backendMessage = errorData.detail
              .map((d: { msg?: string }) => d.msg ?? String(d))
              .join(', ');
          } else {
            backendMessage =
              errorData?.message ?? errorData?.error ?? backendMessage;
          }
        } catch {
          console.error('[Frontend] Could not parse error response body');
        }
        throw new Error(backendMessage);
      }

      const predictionResult: PredictionResult = await response.json();
      console.log('[Frontend] Received prediction result:', predictionResult);
      setResult(predictionResult);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Error getting prediction. Please try again.';
      setError(errorMessage);
      console.error('[Frontend] Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Generic health levels in order for the spectrum bar
  const healthLevels = [
    { name: 'Very Low Risk', color: '#6B9080' },
    { name: 'Low Risk', color: '#8FB9A8' },
    { name: 'Moderate Risk', color: '#B4D2C5' },
    { name: 'High Risk', color: '#D9E6D3' },
    { name: 'Very High Risk', color: '#F2D4B6' },
    { name: 'Critical Risk', color: '#E8A33D' },
    { name: 'Severe Risk', color: '#F2785C' }
  ];

  // Find index of predicted level
  const getLevelIndex = (level: string) => {
    const levelMap: Record<string, string> = {
      'Insufficient_Weight': 'Very Low Risk',
      'Normal_Weight': 'Low Risk',
      'Overweight_Level_I': 'Moderate Risk',
      'Overweight_Level_II': 'High Risk',
      'Obesity_Type_I': 'Very High Risk',
      'Obesity_Type_II': 'Critical Risk',
      'Obesity_Type_III': 'Severe Risk'
    };

    const displayName = levelMap[level] || level;
    return healthLevels.findIndex(item => item.name === displayName);
  };

  // Suggested prompts for patient concern
  const promptOptions = [
    'General Checkup',
    'Weight Management',
    'Diabetes',
    'Heart Health',
    'Kidney Function',
    'Liver Function',
    'Thyroid',
    'Vitamin Deficiency',
    'Cancer Screening',
    'Mental Health',
    'Pregnancy',
    'Senior Care',
    'Other'
  ];

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#FAF6F0'
    }}>
      <h1 style={{
        color: '#1C3B3A',
        fontFamily: "'Bricolage Grotesque', sans-serif",
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        Your Health Is Mine
      </h1>

      {/* Patient Concern Section */}
      <div style={{
        backgroundColor: 'white',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        marginBottom: '30px'
      }}>
        <h2 style={{
          color: '#1C3B3A',
          fontFamily: "'Bricolage Grotesque', sans-serif",
          marginBottom: '15px',
          fontSize: '18px'
        }}>
          What would you like the AI to focus on?
        </h2>
        <textarea
          {...register('patient_concern', { required: false })}
          value={patientConcern}
          onChange={(e) => setPatientConcern(e.target.value)}
          style={{
            width: '100%',
            minHeight: '120px',
            padding: '10px',
            borderRadius: '5px',
            border: errors.patient_concern ? '1px solid #F2785C' : '1px solid #ddd',
            fontFamily: "'IBM Plex Mono', monospace",
            resize: 'vertical'
          }}
          placeholder="Describe your symptoms, concerns, questions, family history, doctor recommendations, or any additional context."
        />
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '5px'
        }}>
          <span style={{ fontSize: '12px', color: '#666' }}>
            {patientConcern.length}/500
          </span>
          <div>
            <select
              value={suggestedPrompt}
              onChange={(e) => {
                setSuggestedPrompt(e.target.value);
                setPatientConcern(e.target.value);
              }}
              style={{
                marginRight: '10px',
                padding: '5px',
                borderRadius: '5px',
                border: '1px solid #ddd'
              }}
            >
              <option value="">Suggested prompts</option>
              {promptOptions.map((opt, idx) => (
                <option key={idx} value={opt}>{opt}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                const saved = localStorage.getItem('patient_concern');
                if (saved) {
                  setPatientConcern(saved);
                }
              }}
              style={{
                padding: '5px 10px',
                borderRadius: '5px',
                border: 'none',
                backgroundColor: '#E8A33D',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Load Draft
            </button>
          </div>
        </div>
        {errors.patient_concern && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} style={{
        backgroundColor: 'white',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        marginBottom: '30px'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Gender
            </label>
            <select
              {...register('Gender', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.Gender ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            {errors.Gender && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Age
            </label>
            <input
              type="number"
              {...register('Age', { required: true, min: 1, max: 120 })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.Age ? '1px solid #F2785C' : '1px solid #ddd',
                fontFamily: "'IBM Plex Mono', monospace"
              }}
            />
            {errors.Age && <span style={{ color: '#F2785C', fontSize: '14px' }}>Valid age required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Height (cm)
            </label>
            <input
              type="number"
              step="1"
              {...register('Height', { required: true, min: 50, max: 250 })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.Height ? '1px solid #F2785C' : '1px solid #ddd',
                fontFamily: "'IBM Plex Mono', monospace"
              }}
            />
            {errors.Height && <span style={{ color: '#F2785C', fontSize: '14px' }}>Valid height required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              {...register('Weight', { required: true, min: 1, max: 300 })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.Weight ? '1px solid #F2785C' : '1px solid #ddd',
                fontFamily: "'IBM Plex Mono', monospace"
              }}
            />
            {errors.Weight && <span style={{ color: '#F2785C', fontSize: '14px' }}>Valid weight required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Family History
            </label>
            <select
              {...register('family_history_with_overweight', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.family_history_with_overweight ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.family_history_with_overweight && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Frequent High-Calorie Food (FAVC)
            </label>
            <select
              {...register('FAVC', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.FAVC ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.FAVC && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Vegetable Consumption (FCVC)
            </label>
            <select
              {...register('FCVC', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.FCVC ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="1">Never</option>
              <option value="2">Sometimes</option>
              <option value="3">Always</option>
            </select>
            {errors.FCVC && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Number of Main Meals (NCP)
            </label>
            <select
              {...register('NCP', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.NCP ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">More than 3</option>
            </select>
            {errors.NCP && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Snacking Between Meals (CAEC)
            </label>
            <select
              {...register('CAEC', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.CAEC ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="no">No</option>
              <option value="Sometimes">Sometimes</option>
              <option value="Frequently">Frequently</option>
              <option value="Always">Always</option>
            </select>
            {errors.CAEC && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Daily Water Intake (CH2O)
            </label>
            <select
              {...register('CH2O', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.CH2O ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="1">Less than 1L</option>
              <option value="2">1-2L</option>
              <option value="3">More than 2L</option>
            </select>
            {errors.CH2O && <span style={{ color: '#F2785C', fontSize: '14px' }}>Valid water intake required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Alcohol Consumption (CALC)
            </label>
            <select
              {...register('CALC', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.CALC ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="no">No</option>
              <option value="Sometimes">Sometimes</option>
              <option value="Frequently">Frequently</option>
              <option value="Always">Always</option>
            </select>
            {errors.CALC && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Calorie Monitoring (SCC)
            </label>
            <select
              {...register('SCC', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.SCC ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.SCC && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Physical Activity (FAF)
            </label>
            <select
              {...register('FAF', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.FAF ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="1">Never</option>
              <option value="2">1-2 days/week</option>
              <option value="3">2-4 days/week</option>
              <option value="4">4+ days/week</option>
            </select>
            {errors.FAF && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Screen Time (TUE)
            </label>
            <select
              {...register('TUE', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.TUE ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="1">Less than 1hr</option>
              <option value="2">1-2 hrs</option>
              <option value="3">2-4 hrs</option>
              <option value="4">4+ hrs</option>
            </select>
            {errors.TUE && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Transport Method (MTRANS)
            </label>
            <select
              {...register('MTRANS', { required: true })}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: errors.MTRANS ? '1px solid #F2785C' : '1px solid #ddd'
              }}
            >
              <option value="">Select</option>
              <option value="Automobile">Automobile</option>
              <option value="Motorbike">Motorbike</option>
              <option value="Bike">Bike</option>
              <option value="Public_Transportation">Public Transportation</option>
              <option value="Walking">Walking</option>
            </select>
            {errors.MTRANS && <span style={{ color: '#F2785C', fontSize: '14px' }}>This field is required</span>}
          </div>

          {/* Optional Blood Report Upload */}
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Attach Blood Report (optional)
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png"
              capture="environment"
              onChange={handleImageChange}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: '1px solid #ddd'
              }}
            />
            {previewUrl && (
              <div style={{ marginTop: '10px' }}>
                <img src={previewUrl} alt="Preview" style={{ maxWidth: '200px', height: 'auto', borderRadius: '5px' }} />
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            backgroundColor: '#E8A33D',
            color: 'white',
            border: 'none',
            padding: '12px 25px',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '20px',
            width: '100%'
          }}
        >
          {loading ? 'Analyzing...' : 'Get Risk Assessment'}
        </button>
      </form>

      {error && (
        <div style={{
          backgroundColor: '#F2785C',
          color: 'white',
          padding: '15px',
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          textAlign: 'center'
        }}>
          <h2 style={{
            color: '#1C3B3A',
            fontFamily: "'Bricolage Grotesque', sans-serif",
            marginBottom: '20px'
          }}>
            Your Health Is Mine
          </h2>

          {/* Custom spectrum bar */}
          <div style={{ marginBottom: '30px' }}>
            <div style={{
              display: 'flex',
              height: '20px',
              borderRadius: '10px',
              overflow: 'hidden',
              marginBottom: '15px',
              position: 'relative'
            }}>
              {healthLevels.map((level, index) => (
                <div
                  key={index}
                  style={{
                    flex: 1,
                    backgroundColor: level.color,
                    height: '100%',
                    borderRight: index < healthLevels.length - 1 ? '1px solid white' : 'none'
                  }}
                />
              ))}

              {/* Marker for the user's result */}
              {result?.prediction && getLevelIndex(result.prediction) !== -1 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-15px',
                    left: `${(getLevelIndex(result.prediction) + 0.5) * (100 / healthLevels.length)}%`,
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}
                >
                  <div style={{
                    width: '0',
                    height: '0',
                    borderLeft: '8px solid transparent',
                    borderRight: '8px solid transparent',
                    borderBottom: '12px solid #1C3B3A'
                  }}></div>
                  <div style={{
                    marginTop: '5px',
                    fontWeight: '600',
                    color: '#1C3B3A',
                    fontSize: '14px'
                  }}>
                    You
                  </div>
                </div>
              )}
            </div>

            {/* Labels for the spectrum */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: '#1C3B3A'
            }}>
              {healthLevels.map((level, index) => (
                <div
                  key={index}
                  style={{
                    width: `${100 / healthLevels.length}%`,
                    textAlign: 'center',
                    transform: 'translateX(-50%)',
                    marginLeft: `${50 / healthLevels.length}%`,
                    position: 'relative'
                  }}
                >
                  {level.name}
                </div>
              ))}
            </div>
          </div>

          <div style={{
            padding: '20px',
            borderRadius: '8px',
            backgroundColor: result?.prediction === 'Normal_Weight' ? '#6B9080' :
                           result?.prediction === 'Insufficient_Weight' ? '#8FB9A8' :
                           result?.prediction?.includes('Overweight') ? '#E8A33D' :
                           '#F2785C',
            color: 'white',
            marginBottom: '20px'
          }}>
            <h3 style={{
              margin: 0,
              fontFamily: "'Bricolage Grotesque', sans-serif"
            }}>
              {result?.prediction?.replace(/_/g, ' ') ?? 'Unknown'}
            </h3>
          </div>

          {/* Patient Concern Display */}
          {result?.patient_concern && (
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px',
              textAlign: 'left'
            }}>
              <h4 style={{
                margin: '0 0 8px 0',
                color: '#1C3B3A',
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: '16px'
              }}>
                Your Concern
              </h4>
              <p style={{
                margin: 0,
                fontSize: '14px',
                color: '#444',
                whiteSpace: 'pre-wrap'
              }}>
                {result.patient_concern}
              </p>
            </div>
          )}

          {/* Diet Recommendation */}
          {result?.diet_recommendation && (
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px',
              textAlign: 'left'
            }}>
              <h4 style={{
                margin: '0 0 8px 0',
                color: '#1C3B3A',
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: '16px'
              }}>
                Diet Recommendation
              </h4>
              <p style={{
                margin: 0,
                fontSize: '14px',
                color: '#444'
              }}>
                {result.diet_recommendation}
              </p>
            </div>
          )}

          {/* Exercise Recommendations */}
          {result?.exercises && result.exercises.length > 0 && (
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px',
              textAlign: 'left'
            }}>
              <h4 style={{
                margin: '0 0 12px 0',
                color: '#1C3B3A',
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: '16px'
              }}>
                Recommended Exercises
              </h4>
              {result.exercises.map((exercise, idx) => (
                <div key={idx} style={{ marginBottom: '8px' }}>
                  <a
                    href={exercise.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#E8A33D',
                      fontSize: '14px',
                      textDecoration: 'none'
                    }}
                  >
                    {exercise.name}
                  </a>
                </div>
              ))}
            </div>
          )}

          <p style={{
            fontSize: '14px',
            color: '#666',
            fontStyle: 'italic',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Note: This assessment is based on machine learning analysis of eating habits and physical condition.
            It is for informational purposes only and not a medical diagnosis. Please consult with a healthcare
            professional for personalized advice.
          </p>
        </div>
      )}

      {/* Display attached image with results if any */}
      {result && previewUrl && (
        <div style={{
          marginTop: '20px',
          textAlign: 'center',
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '10px',
          boxShadow: '0 4x 12px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ marginBottom: '10px' }}>Attached Blood Report</h3>
          <img src={previewUrl} alt="Blood Report" style={{ maxWidth: '400px', height: 'auto', borderRadius: '5px' }} />
        </div>
      )}

      {/* About Us Section */}
      <section id="about-us" className="about-us">
        <h2>About Us</h2>
        <div className="cards">
          <div className="card">
            <span role="img" aria-label="AI">🤖</span>
            <h3>AI-powered medical report analysis</h3>
          </div>
          <div className="card">
            <span role="img" aria-label="Personalized">🧑‍⚕️</span>
            <h3>Personalized health insights</h3>
          </div>
          <div className="card">
            <span role="img" aria-label="Secure">🔒</span>
            <h3>Secure and private data handling</h3>
          </div>
          <div className="card">
            <span role="img" aria-label="Easy">📄</span>
            <h3>Easy-to-understand health reports</h3>
          </div>
          <div className="card">
            <span role="img" aria-label="Help">🩺</span>
            <h3>Help patients better understand their medical reports</h3>
          </div>
        </div>
      </section>
    </div>
  );
}
