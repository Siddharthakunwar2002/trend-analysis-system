import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

function Chart({ data, title }) {
  const keywords = [...new Set(data.map(d => d.keyword))];

  return (
    <div className="card">
      <h3>{title}</h3>

      <LineChart width={800} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />

        {keywords.map((key, index) => (
          <Line
            key={index}
            type="monotone"
            dataKey="value"
            data={data.filter(d => d.keyword === key)}
            name={key}
          />
        ))}
      </LineChart>
    </div>
  );
}

export default Chart;