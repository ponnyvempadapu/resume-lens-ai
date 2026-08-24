import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

export const RadarChartComponent = ({ scores }) => {
  if (!scores) return null;

  const data = [
    { subject: 'ATS Alignment', value: scores.ats_score, fullMark: 100 },
    { subject: 'Technical Skills', value: scores.skills_score, fullMark: 100 },
    { subject: 'Readability', value: scores.readability_score, fullMark: 100 },
    { subject: 'Keyword Signal', value: scores.keyword_score, fullMark: 100 },
    { subject: 'Structure Map', value: scores.structure_score, fullMark: 100 },
    { subject: 'Impact Metrics', value: scores.experience_score, fullMark: 100 },
  ];

  return (
    <div className="w-full h-64 font-sans text-xs">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="#3f3f46" strokeDasharray="3 3" />
          <PolarAngleAxis dataKey="subject" stroke="#a1a1aa" tick={{ fill: '#a1a1aa', fontSize: 11 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#3f3f46" tick={{ fill: '#71717a', fontSize: 10 }} />
          <Radar
            name="Score Index"
            dataKey="value"
            stroke="#f4f4f5"
            fill="#e4e4e7"
            fillOpacity={0.25}
          />
          <Tooltip
            contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', color: '#f4f4f5', borderRadius: '12px' }}
            formatter={(val) => [`${val} / 100`, 'Score']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
