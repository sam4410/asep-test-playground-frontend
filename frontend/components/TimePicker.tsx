import React from "react";

interface TimePickerProps {
  label: string;
  value: string;
  onChange: (time: string) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ label, value, onChange }) => {
  const handleTimeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className="time-picker">
      <label className="block text-text font-semibold">{label}</label>
      <select value={value} onChange={handleTimeChange} className="mt-1 block w-full border border-border rounded-md p-2">
        {Array.from({ length: 24 }, (_, i) => (
          <option key={i} value={`${i.toString().padStart(2, '0')}:00`}>
            {`${i.toString().padStart(2, '0')}:00`}
          </option>
        ))}
        {Array.from({ length: 24 }, (_, i) => (
          <option key={i} value={`${i.toString().padStart(2, '0')}:30`}>
            {`${i.toString().padStart(2, '0')}:30`}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TimePicker;