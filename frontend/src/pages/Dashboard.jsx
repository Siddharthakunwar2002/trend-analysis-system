import { useState } from "react";
import Search from "../components/Search";
import Chart from "../components/Chart";
import { getTrend, getPrediction } from "../services/api";

function Dashboard() {
  const [keyword, setKeyword] = useState("");
  const [trendData, setTrendData] = useState([]);
  const [prediction, setPrediction] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!keyword.trim()) {
      setError("Please enter at least one keyword");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const keywords = keyword.split(",").map(k => k.trim());

      let combinedData = [];

      // ✅ MULTI-KEYWORD TREND
      for (let key of keywords) {
        const res = await getTrend(key);

        const formatted = res.data.map((item) => {
          const foundKey = Object.keys(item).find(
            (k) => k.toLowerCase() === key.toLowerCase()
          );

          return {
            date: new Date(item.date).toLocaleDateString(),
            value: item[foundKey],
            keyword: key
          };
        });

        combinedData.push(...formatted);
      }

      setTrendData(combinedData);

      // ✅ PREDICTION (ONLY FIRST KEYWORD for simplicity)
      const predRes = await getPrediction(keywords[0]);

      const formattedPrediction = (predRes.data.predictions || []).map((item) => ({
        date: `P${item.step}`,
        value: Number(item.value) || 0
      }));

      setPrediction(formattedPrediction);

    } catch (err) {
      console.error(err);
      setError("Failed to fetch data");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1 className="title">📊 Trend Analysis Dashboard</h1>

      <Search
        keyword={keyword}
        setKeyword={setKeyword}
        onSearch={handleSearch}
      />

      {/* ✅ Loading */}
      {loading && <p>⏳ Loading data...</p>}

      {/* ❌ Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          <Chart data={trendData} title="📈 Trend Data" />
          <Chart data={prediction} title="🔮 Prediction Data" />
        </>
      )}
    </div>
  );
}

export default Dashboard;